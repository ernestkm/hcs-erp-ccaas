import { useState, useRef, useMemo } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { useDeleteHandler } from '@/hooks/useDeleteHandler';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmationDialog } from '@/components/ui/confirmation-dialog';
import {
    Plus, Edit as EditIcon, Trash2, Eye, Video as VideoIcon, Play,
    ExternalLink, Calendar as CalendarIcon, Clock, CheckCircle,
    XCircle, ChevronLeft, ChevronRight, MoreVertical, X
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import BadgeUI from '@/components/badge-ui';
import Create from './Create';
import EditZoomMeeting from './Edit';
import Show from './Show';
import { ZoomMeeting, ZoomMeetingsIndexProps, ZoomMeetingModalState } from './types';
import { getImagePath, formatTime } from '@/utils/helpers';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

export default function Index() {
    const { t } = useTranslation();
    const { zoommeetings, auth, users, adminAllSetting, companyAllSetting } = usePage<any>().props;
    const isSuperAdmin = auth?.user?.roles?.includes('superadmin');
    const globalSettings = isSuperAdmin ? adminAllSetting : (companyAllSetting || adminAllSetting);
    const isRTL = globalSettings?.layoutDirection === 'rtl';

    const [modalState, setModalState] = useState<ZoomMeetingModalState>({
        isOpen: false,
        mode: '',
        data: null
    });
    const [showModal, setShowModal] = useState<{ isOpen: boolean; data: ZoomMeeting | null }>({
        isOpen: false,
        data: null
    });

    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [calendarView, setCalendarView] = useState<'dayGridMonth' | 'timeGridWeek' | 'timeGridDay'>('dayGridMonth');
    const [calendarTitle, setCalendarTitle] = useState('');
    const [currentViewStart, setCurrentViewStart] = useState<Date | null>(null);
    const calendarRef = useRef<FullCalendar>(null);

    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const urlMonth = params ? params.get('month') : null;
    const initialDateStr = urlMonth ? `${urlMonth}-01` : undefined;

    const { deleteState, openDeleteDialog, closeDeleteDialog, confirmDelete } = useDeleteHandler({
        routeName: 'zoommeeting.zoom-meetings.destroy',
        defaultMessage: t('Are you sure you want to delete this zoommeeting?')
    });

    const updateStatus = (meetingId: number, newStatus: string) => {
        router.patch(route('zoommeeting.zoom-meetings.update-status', meetingId), {
            status: newStatus
        }, {
            preserveScroll: true,
            onSuccess: () => {
                // Status updated successfully
            }
        });
    };

    const openModal = (mode: 'add' | 'edit', data: ZoomMeeting | null = null) => {
        setModalState({ isOpen: true, mode, data });
    };

    const closeModal = () => {
        setModalState({ isOpen: false, mode: '', data: null });
    };

    const meetings = zoommeetings?.data || [];

    const pageProps = usePage().props;



    // Stats calculations from current page data (filtered by currently viewed month)
    const stats = useMemo(() => {
        const viewStart = currentViewStart || new Date();
        const viewYear = viewStart.getFullYear();
        const viewMonth = viewStart.getMonth();

        const currentMonthMeetings = meetings.filter(m => {
            if (!m.start_time) return false;
            const mDate = new Date(m.start_time);
            return mDate.getFullYear() === viewYear && mDate.getMonth() === viewMonth;
        });

        return {
            upcoming: currentMonthMeetings.filter(m => m.status === 'Scheduled').length,
            live: currentMonthMeetings.filter(m => m.status === 'Started').length,
            completed: currentMonthMeetings.filter(m => m.status === 'Ended').length,
            cancelled: currentMonthMeetings.filter(m => m.status === 'Cancelled').length
        };
    }, [meetings, currentViewStart]);

    // Format meetings into FullCalendar event items
    const calendarEvents = useMemo(() => {
        return meetings.map(meeting => {
            const start = new Date(meeting.start_time);
            const end = new Date(start.getTime() + (meeting.duration || 0) * 60 * 1000);

            return {
                id: meeting.id.toString(),
                title: meeting.title,
                start: meeting.start_time,
                end: end.toISOString(),
                extendedProps: meeting
            };
        });
    }, [meetings]);

    const scrollTime = useMemo(() => {
        const currentHour = new Date().getHours();
        const startHour = currentHour > 2 ? currentHour - 2 : 0;
        return `${String(startHour).padStart(2, '0')}:00:00`;
    }, []);

    const isSameDay = (d1: Date, d2Str: string) => {
        if (!d2Str) return false;
        const d2 = new Date(d2Str);
        return d1.getFullYear() === d2.getFullYear() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getDate() === d2.getDate();
    };

    // Filtered list of meetings on the selected day, sorted chronologically
    const selectedDayMeetings = useMemo(() => {
        return meetings
            .filter(meeting => isSameDay(selectedDate, meeting.start_time))
            .sort((a, b) => {
                const timeA = a.start_time ? new Date(a.start_time).getTime() : 0;
                const timeB = b.start_time ? new Date(b.start_time).getTime() : 0;
                return timeA - timeB;
            });
    }, [meetings, selectedDate]);

    const formatSelectedDate = (date: Date) => {
        return date.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const getMeetingTimeRange = (meeting: ZoomMeeting) => {
        if (!meeting.start_time) return '';
        const start = new Date(meeting.start_time);
        const end = new Date(start.getTime() + (meeting.duration || 0) * 60 * 1000);
        return `${formatTime(start.toTimeString().split(' ')[0], pageProps)} - ${formatTime(end.toTimeString().split(' ')[0], pageProps)}`;
    };

    // Calendar Navigation Functions
    const handlePrev = () => {
        calendarRef.current?.getApi().prev();
    };

    const handleNext = () => {
        calendarRef.current?.getApi().next();
    };

    const handleToday = () => {
        calendarRef.current?.getApi().today();
        setSelectedDate(new Date());
    };

    const handleViewChange = (view: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay') => {
        setCalendarView(view);
        calendarRef.current?.getApi().changeView(view);
    };

    const handleMonthChange = (date: Date) => {
        if (typeof window === 'undefined') return;
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const formattedMonth = `${year}-${month}`;

        const params = new URLSearchParams(window.location.search);
        const currentMonthInUrl = params.get('month');
        const today = new Date();
        const currentSystemMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

        if (!currentMonthInUrl && formattedMonth === currentSystemMonth) {
            return;
        }

        if (currentMonthInUrl !== formattedMonth) {
            router.get(route('zoommeeting.zoom-meetings.index'), {
                month: formattedMonth
            }, {
                preserveState: true,
                preserveScroll: true,
                replace: true
            });
        }
    };

    const handleEventClick = (info: any) => {
        const meeting = info.event.extendedProps;
        if (meeting.start_time) {
            setSelectedDate(new Date(meeting.start_time));
        }
    };

    const handleDateClick = (info: any) => {
        setSelectedDate(new Date(info.dateStr));
    };

    // Custom Event content renderer for FullCalendar
    const renderEventContent = (eventInfo: any) => {
        const status = eventInfo.event.extendedProps.status;
        const startTimeStr = eventInfo.event.extendedProps.start_time;
        const timeFormatted = startTimeStr ? formatTime(new Date(startTimeStr).toTimeString().split(' ')[0], pageProps) : '';

        const colors = {
            Scheduled: { bg: 'bg-amber-50/80 hover:bg-amber-100/50 dark:bg-amber-950/10 dark:hover:bg-amber-900/20', text: 'text-amber-800 dark:text-amber-300', dot: 'bg-amber-500' },
            Started: { bg: 'bg-emerald-50/80 hover:bg-emerald-100/50 dark:bg-emerald-950/10 dark:hover:bg-emerald-900/20', text: 'text-emerald-800 dark:text-emerald-300', dot: 'bg-emerald-500' },
            Ended: { bg: 'bg-purple-50/80 hover:bg-purple-100/50 dark:bg-purple-950/10 dark:hover:bg-purple-900/20', text: 'text-purple-800 dark:text-purple-300', dot: 'bg-purple-500' },
            Cancelled: { bg: 'bg-rose-50/80 hover:bg-rose-100/50 dark:bg-rose-950/10 dark:hover:bg-rose-900/20', text: 'text-rose-800 dark:text-rose-300', dot: 'bg-rose-500' }
        };

        const style = colors[status as keyof typeof colors] || colors.Scheduled;
        const isMonthView = eventInfo.view.type === 'dayGridMonth';

        if (isMonthView) {
            return (
                <div className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded border border-border/50 ${style.bg} ${style.text} w-full overflow-hidden shadow-sm hover:scale-[1.01] transition-transform duration-200`}>
                    <span className="font-semibold text-[11px] shrink-0 opacity-80">{timeFormatted}</span>
                    <span className="truncate text-[11.5px] font-normal leading-tight">{eventInfo.event.title}</span>
                </div>
            );
        }

        return (
            <div className={`flex flex-col gap-0.5 px-2 py-1 rounded border border-border ${style.bg} ${style.text} w-full overflow-hidden shadow-sm hover:scale-[1.02] transition-transform duration-200`}>
                <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-medium text-[11.5px] shrink-0 opacity-80">{timeFormatted}</span>
                </div>
                <div className="truncate font-normal text-[12.5px] leading-tight">
                    {eventInfo.event.title}
                </div>
            </div>
        );
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Zoom Meetings') }
            ]}
            pageTitle={t('Zoom Meetings')}
            pageDescription={t('Schedule, manage, and track your Zoom virtual meetings and calendar events.')}
            pageActions={
                auth.user?.permissions?.includes('create-zoom-meetings') && (
                    <TooltipProvider>
                        <Tooltip delayDuration={0}>
                            <TooltipTrigger asChild>
                                <Button size="sm" onClick={() => openModal('add')}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{t('Create')}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                )
            }
        >
            <Head title={t('Zoom Meetings')} />

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-6">
                {/* Scheduled Card */}
                <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4 sm:p-6 flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-[#1e40af]">{t('Scheduled')}</p>
                            <h3 className="text-3xl font-bold tracking-tight text-[#1e40af]">{stats.upcoming}</h3>
                            <p className="text-xs text-[#1e40af] opacity-80 mt-1">{t('Meetings')}</p>
                        </div>
                        <CalendarIcon className="h-8 w-8 text-[#1e40af] opacity-80" />
                    </CardContent>
                </Card>

                {/* Started Card */}
                <Card className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4 sm:p-6 flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-emerald-700">{t('Started')}</p>
                            <h3 className="text-3xl font-bold tracking-tight text-emerald-700">{stats.live}</h3>
                            <p className="text-xs text-emerald-700 opacity-80 mt-1">{t('Meetings')}</p>
                        </div>
                        <VideoIcon className="h-8 w-8 text-emerald-700 opacity-80" />
                    </CardContent>
                </Card>

                {/* Ended Card */}
                <Card className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4 sm:p-6 flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-purple-700">{t('Ended')}</p>
                            <h3 className="text-3xl font-bold tracking-tight text-purple-700">{stats.completed}</h3>
                            <p className="text-xs text-purple-700 opacity-80 mt-1">{t('Meetings')}</p>
                        </div>
                        <CheckCircle className="h-8 w-8 text-purple-700 opacity-80" />
                    </CardContent>
                </Card>

                {/* Cancelled Card */}
                <Card className="relative overflow-hidden bg-gradient-to-br from-red-50 to-red-100 border-red-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4 sm:p-6 flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-red-700">{t('Cancelled')}</p>
                            <h3 className="text-3xl font-bold tracking-tight text-red-700">{stats.cancelled}</h3>
                            <p className="text-xs text-red-700 opacity-80 mt-1">{t('Meetings')}</p>
                        </div>
                        <XCircle className="h-8 w-8 text-red-700 opacity-80" />
                    </CardContent>
                </Card>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Side: Calendar (75%) */}
                <Card className="flex-1 p-3 sm:p-6 shadow-sm min-w-0 bg-card text-card-foreground lg:h-[780px] flex flex-col">
                    {/* Custom Calendar Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">

                        {/* Navigation controls */}
                        <div className="flex flex-wrap items-center gap-3 md:justify-end">
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={handlePrev}
                                className="h-8 w-8"
                            >
                                <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                            </Button>

                            <h2 className="text-lg font-bold min-w-[140px] text-center">
                                {calendarTitle}
                            </h2>

                            <Button
                                variant="outline"
                                size="icon"
                                onClick={handleNext}
                                className="h-8 w-8"
                            >
                                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                            </Button>

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleToday}
                                className="h-8 px-3 text-xs"
                            >
                                {t('Today')}
                            </Button>
                        </div>
                        
                        {/* Views Selector */}
                        <div className="flex items-center bg-muted p-1 rounded-lg w-fit">
                            <Button
                                variant={calendarView === 'dayGridMonth' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => handleViewChange('dayGridMonth')}
                                className="h-8 text-xs font-medium px-3 py-1.5"
                            >
                                {t('Month')}
                            </Button>
                            <Button
                                variant={calendarView === 'timeGridWeek' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => handleViewChange('timeGridWeek')}
                                className="h-8 text-xs font-medium px-3 py-1.5"
                            >
                                {t('Week')}
                            </Button>
                            <Button
                                variant={calendarView === 'timeGridDay' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => handleViewChange('timeGridDay')}
                                className="h-8 text-xs font-medium px-3 py-1.5"
                            >
                                {t('Day')}
                            </Button>
                        </div>

                    </div>

                        {/* Status Legend */}
                        <div className="flex items-center mb-4 gap-4 flex-wrap md:justify-self-end text-xs font-medium text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                                <span>{t('Scheduled')}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                                <span>{t('Started')}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                                <span>{t('Ended')}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                                <span>{t('Cancelled')}</span>
                            </div>
                        </div>
                    {/* Calendar grid */}
                    <div className="fullcalendar-container">
                        <style>{`
                            .fullcalendar-container {
                            width: 100%;
                            }
                            
                            .fullcalendar-container .fc {
                            --fc-today-bg-color: hsl(var(--primary) / 0.15) !important;
                            --fc-border-color: hsl(var(--border)) !important;
                            --fc-neutral-bg-color: hsl(var(--muted) / 0.4) !important;
                            --fc-page-bg-color: hsl(var(--card)) !important;
                            font-family: inherit;
                            border: 1px solid hsl(var(--border));
                            border-radius: 0.5rem;
                            background: hsl(var(--card)) !important;
                            color: hsl(var(--card-foreground));
                            width: 100%;
                            min-width: 300px;
                            }
                            
                            .fullcalendar-container .fc-toolbar {
                            margin-bottom: 0;
                            padding: 1rem;
                            border-bottom: 1px solid hsl(var(--border));
                            flex-wrap: wrap;
                            gap: 0.5rem;
                            }
                            
                            @media (max-width: 768px) {
                            .fullcalendar-container .fc-toolbar {
                                padding: 0.5rem;
                                flex-direction: column;
                                align-items: center;
                                gap: 0.5rem;
                            }
                            
                            .fullcalendar-container .fc-toolbar-chunk {
                                display: flex;
                                justify-content: center;
                                flex-wrap: wrap;
                                gap: 0.25rem;
                            }
                            
                            .fullcalendar-container .fc-button {
                                padding: 0.25rem 0.5rem;
                                font-size: 0.75rem;
                                border-radius: 0.375rem;
                            }
                            
                            .fullcalendar-container .fc-toolbar-title {
                                font-size: 0.95rem;
                                text-align: center;
                            }
                            
                            .fullcalendar-container .fc-view-harness {
                                padding: 0.25rem;
                            }
                            
                            .fullcalendar-container .fc-daygrid-day-number {
                                padding: 0.125rem 0.25rem;
                                font-size: 0.7rem;
                            }
                            
                            .fullcalendar-container .fc-event {
                                padding: 0.125rem 0.25rem;
                                font-size: 0.65rem;
                                margin: 0.0625rem 0;
                                min-height: 1.25rem;
                            }
                            
                            .fullcalendar-container .fc-event-title {
                                font-size: 0.65rem;
                            }
                            
                            .fullcalendar-container .fc-col-header-cell {
                                padding: 0.375rem 0.125rem;
                                font-size: 0.7rem;
                            }
                            }
                            
                            .fullcalendar-container .fc-toolbar-title {
                            font-size: 1.25rem;
                            font-weight: 600;
                            color: hsl(var(--foreground));
                            }
                            
                            .fullcalendar-container .fc-button {
                            background: hsl(var(--primary));
                            border: 1px solid hsl(var(--primary));
                            color: hsl(var(--primary-foreground));
                            padding: 0.5rem 0.75rem;
                            border-radius: 0.5rem;
                            font-size: 0.875rem;
                            font-weight: 500;
                            text-transform: capitalize;
                            box-shadow: none !important;
                            transition: all 0.2s ease;
                            }
                            
                            .fullcalendar-container .fc-button:hover {
                            background: hsl(var(--primary) / 0.9) !important;
                            border-color: hsl(var(--primary) / 0.9) !important;
                            color: hsl(var(--primary-foreground)) !important;
                            }
                            
                            .fullcalendar-container .fc-button-active {
                            background: hsl(var(--primary)) !important;
                            border-color: hsl(var(--primary)) !important;
                            color: hsl(var(--primary-foreground)) !important;
                            }

                            .fullcalendar-container .fc-button:not(.fc-button-active):not(:hover) {
                            background: hsl(var(--muted)) !important;
                            border-color: hsl(var(--border)) !important;
                            color: hsl(var(--muted-foreground)) !important;
                            }

                            .fullcalendar-container .fc-button:disabled {
                            opacity: 0.6 !important;
                            background: hsl(var(--muted)) !important;
                            border-color: hsl(var(--border)) !important;
                            color: hsl(var(--muted-foreground)) !important;
                            cursor: not-allowed;
                            }
                            
                            .fullcalendar-container .fc-view-harness {
                            padding: 1rem;
                            overflow: visible !important;
                            }

                            .fullcalendar-container .fc-theme-standard td,
                            .fullcalendar-container .fc-theme-standard th,
                            .fullcalendar-container .fc-scrollgrid {
                            border-color: hsl(var(--border)) !important;
                            }
                            
                            .fullcalendar-container .fc-daygrid-day {
                            cursor: pointer;
                            border: 1px solid hsl(var(--border));
                            transition: all 0.2s ease;
                            overflow: visible !important;
                            background: hsl(var(--card));
                            }
                            
                            .fullcalendar-container .fc-daygrid-day:hover {
                            background: hsl(var(--accent) / 0.5) !important;
                            }
                            
                            .fullcalendar-container .fc-day-other {
                            background: hsl(var(--muted) / 0.2) !important;
                            }

                            .fullcalendar-container .fc-daygrid-day-number {
                            color: hsl(var(--foreground));
                            font-weight: 600;
                            padding: 0.5rem;
                            font-size: 0.875rem;
                            }

                            .fullcalendar-container .fc-day-other .fc-daygrid-day-number {
                            color: hsl(var(--muted-foreground) / 0.6);
                            }
                            
                            .fullcalendar-container .fc-event,
                            .fullcalendar-container .fc-daygrid-event,
                            .fullcalendar-container .fc-timegrid-event,
                            .fullcalendar-container .fc-h-event,
                            .fullcalendar-container .fc-v-event {
                            background: transparent !important;
                            border: none !important;
                            box-shadow: none !important;
                            padding: 0 !important;
                            margin: 1px 0 !important;
                            cursor: pointer;
                            }
                            
                            .fullcalendar-container .fc-event:hover {
                            opacity: 0.95;
                            }
                            
                            .fullcalendar-container .fc-daygrid-event {
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            width: 100%;
                            }
                            
                            .fullcalendar-container .fc-event-title {
                            font-weight: 600;
                            font-size: 0.8rem;
                            line-height: 1.3;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            width: 100%;
                            color: white !important;
                            }
                            
                            .fullcalendar-container .fc-event-main {
                            width: 100%;
                            display: flex;
                            align-items: center;
                            }
                            
                            .fullcalendar-container .fc-event-main-frame {
                            width: 100%;
                            display: flex;
                            align-items: center;
                            }
                            
                            .fullcalendar-container .fc-day-today,
                            .fullcalendar-container .fc-daygrid-day.fc-day-today,
                            .fullcalendar-container .fc-timegrid-col.fc-day-today,
                            .fullcalendar-container td.fc-day-today {
                            background: hsl(var(--primary) / 0.1) !important;
                            }

                            .fullcalendar-container .fc-daygrid-day.fc-day-today .fc-daygrid-day-number {
                            color: hsl(var(--primary)) !important;
                            font-weight: 700 !important;
                            }
                            
                            .fullcalendar-container .fc-col-header-cell,
                            .fullcalendar-container th.fc-col-header-cell,
                            .fullcalendar-container .fc-theme-standard th {
                            background: hsl(var(--muted) / 0.5) !important;
                            border: 1px solid hsl(var(--border)) !important;
                            color: hsl(var(--foreground)) !important;
                            padding: 0.5rem;
                            font-size: 0.875rem;
                            }

                            .fullcalendar-container .fc-col-header-cell-cushion,
                            .fullcalendar-container th.fc-col-header-cell a {
                            color: hsl(var(--foreground)) !important;
                            text-decoration: none !important;
                            font-weight: 600 !important;
                            display: inline-block;
                            padding: 0.25rem 0.5rem;
                            }

                            .fullcalendar-container .fc-col-header-cell.fc-day-today,
                            .fullcalendar-container th.fc-col-header-cell.fc-day-today,
                            .fullcalendar-container .fc-theme-standard th.fc-day-today,
                            .fullcalendar-container .fc-scrollgrid-sync-table th.fc-day-today {
                            background: hsl(var(--primary)) !important;
                            color: hsl(var(--primary-foreground)) !important;
                            }

                            .fullcalendar-container .fc-col-header-cell.fc-day-today *,
                            .fullcalendar-container th.fc-col-header-cell.fc-day-today *,
                            .fullcalendar-container .fc-col-header-cell.fc-day-today .fc-col-header-cell-cushion,
                            .fullcalendar-container th.fc-col-header-cell.fc-day-today .fc-col-header-cell-cushion,
                            .fullcalendar-container .fc-scrollgrid-sync-table th.fc-day-today a {
                            color: hsl(var(--primary-foreground)) !important;
                            font-weight: 700 !important;
                            }

                            .fullcalendar-container .fc-timegrid-col.fc-day-today {
                            background: hsl(var(--primary) / 0.05) !important;
                            }

                            .fullcalendar-container .fc-timegrid-slot,
                            .fullcalendar-container .fc-timegrid-cols table,
                            .fullcalendar-container .fc-timegrid-col,
                            .fullcalendar-container .fc-timegrid-axis {
                            border-color: hsl(var(--border)) !important;
                            }

                            .fullcalendar-container .fc-timegrid-slot-label-cushion,
                            .fullcalendar-container .fc-timegrid-axis-cushion,
                            .fullcalendar-container .fc-timegrid-allday-label {
                            color: hsl(var(--muted-foreground)) !important;
                            font-size: 0.75rem;
                            font-weight: 600;
                            }
                            
                            .fullcalendar-container .fc-popover {
                            z-index: 9999 !important;
                            max-height: 400px;
                            background: hsl(var(--card)) !important;
                            border: 1px solid hsl(var(--border)) !important;
                            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
                            border-radius: 0.5rem;
                            }

                            .fullcalendar-container .fc-popover-header {
                            background: hsl(var(--muted) / 0.5) !important;
                            color: hsl(var(--foreground)) !important;
                            padding: 0.5rem 0.75rem;
                            border-bottom: 1px solid hsl(var(--border)) !important;
                            }

                            .fullcalendar-container .fc-popover-title {
                            color: hsl(var(--foreground)) !important;
                            font-weight: 600;
                            }

                            .fullcalendar-container .fc-popover-close {
                            color: hsl(var(--muted-foreground)) !important;
                            }
                            
                            .fullcalendar-container .fc-more-popover {
                            z-index: 9999 !important;
                            max-height: 400px;
                            }
                            
                            .fullcalendar-container .fc-popover-body {
                            max-height: 350px;
                            overflow-y: auto;
                            overflow-x: hidden;
                            background: hsl(var(--card)) !important;
                            }

                            .fullcalendar-container .fc-timegrid-slot-label,
                            .fullcalendar-container .fc-timegrid-axis-cushion {
                            color: hsl(var(--muted-foreground));
                            font-size: 0.75rem;
                            }
                            
                            .fullcalendar-container .fc-timegrid-slot {
                            border-bottom-color: hsl(var(--border) / 0.5) !important;
                            }
                            
                            .fullcalendar-container .fc-daygrid-event-harness {
                            margin-bottom: 2px;
                            }
                            
                            .fullcalendar-container .fc-daygrid-body,
                            .fullcalendar-container .fc-scrollgrid,
                            .fullcalendar-container .fc-scrollgrid-section,
                            .fullcalendar-container .fc-scroller {
                            overflow: visible !important;
                            }
                            
                            .fullcalendar-container .fc-popover-body::-webkit-scrollbar {
                            width: 6px;
                            }
                            
                            .fullcalendar-container .fc-popover-body::-webkit-scrollbar-track {
                            background: hsl(var(--muted));
                            border-radius: 3px;
                            }
                            
                            .fullcalendar-container .fc-popover-body::-webkit-scrollbar-thumb {
                            background: hsl(var(--muted-foreground) / 0.5);
                            border-radius: 3px;
                            }
                            
                            .fullcalendar-container .fc-popover-body::-webkit-scrollbar-thumb:hover {
                            background: hsl(var(--muted-foreground));
                            }
                        `}</style>
                        <FullCalendar
                            ref={calendarRef}
                            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                            direction={isRTL ? 'rtl' : 'ltr'}
                            initialView="dayGridMonth"
                            initialDate={initialDateStr}
                            headerToolbar={false}
                            events={calendarEvents}
                            height={calendarView === 'dayGridMonth' ? 'auto' : 650}
                            nowIndicator={true}
                            scrollTime={scrollTime}
                            slotLabelContent={(args) => {
                                const date = args.date;
                                const hour = date.getHours();
                                const minutes = date.getMinutes();
                                const is12Hour = globalSettings?.timeFormat === 'g:i A';

                                if (is12Hour) {
                                    const ampm = hour >= 12 ? 'PM' : 'AM';
                                    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
                                    const displayMinutes = minutes > 0 ? `:${String(minutes).padStart(2, '0')}` : '';
                                    return `${displayHour}${displayMinutes} ${ampm}`;
                                } else {
                                    const displayHour = String(hour).padStart(2, '0');
                                    const displayMinutes = String(minutes).padStart(2, '0');
                                    return `${displayHour}:${displayMinutes}`;
                                }
                            }}
                            eventContent={renderEventContent}
                            eventClick={handleEventClick}
                            dateClick={handleDateClick}
                            dayCellClassNames={(arg) => {
                                const isSelected = arg.date.getFullYear() === selectedDate.getFullYear() &&
                                    arg.date.getMonth() === selectedDate.getMonth() &&
                                    arg.date.getDate() === selectedDate.getDate();
                                return isSelected ? 'selected-day-cell' : '';
                            }}
                            datesSet={(info) => {
                                setCalendarTitle(info.view.title);
                                setCurrentViewStart(info.view.currentStart);
                                handleMonthChange(info.view.currentStart);
                            }}
                            dayMaxEvents={2}
                            moreLinkText={t('more')}
                            allDayText={t('All day')}
                            eventMaxStack={3}
                            eventDisplay="block"
                        />
                    </div>
                </Card>

                {/* Right Side: Selected Day Meetings (25%) */}
                <Card className="w-full lg:w-[380px] p-3 sm:p-6 shadow-sm flex flex-col bg-card text-card-foreground lg:h-[780px]">
                    <div className="flex items-center justify-between border-b pb-4 mb-4">
                        <div className="flex items-center gap-2">
                            <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                            <h3 className="font-bold text-sm">
                                {formatSelectedDate(selectedDate)}
                            </h3>
                        </div>
                    </div>

                    {/* Scrollable meetings list */}
                    <div className="flex-1 overflow-y-auto space-y-4 pe-1">
                        {selectedDayMeetings.length > 0 ? (
                            selectedDayMeetings.map((meeting) => (
                                <div
                                    key={meeting.id}
                                    className="p-4 rounded-xl border border-border bg-card/50 hover:shadow-sm hover:border-muted-foreground/30 transition-all space-y-3"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                                            <Clock className="h-3.5 w-3.5" />
                                            {getMeetingTimeRange(meeting)}
                                        </span>
                                        {(() => {
                                            const statusMap = {
                                                Scheduled: {
                                                    label: t('Scheduled'),
                                                    color: 'bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-950/20 dark:text-amber-300 dark:ring-amber-500/20'
                                                },
                                                Started: {
                                                    label: t('Started'),
                                                    color: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/20 dark:text-emerald-300 dark:ring-emerald-500/20'
                                                },
                                                Ended: {
                                                    label: t('Ended'),
                                                    color: 'bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-950/20 dark:text-purple-300 dark:ring-purple-500/20'
                                                },
                                                Cancelled: {
                                                    label: t('Cancelled'),
                                                    color: 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/20 dark:text-rose-300 dark:ring-rose-500/20'
                                                }
                                            };
                                            const s = statusMap[meeting.status as keyof typeof statusMap] || {
                                                label: meeting.status,
                                                color: 'bg-gray-50 text-gray-700 ring-gray-600/20'
                                            };
                                            return (
                                                <BadgeUI className={s.color}>
                                                    {s.label}
                                                </BadgeUI>
                                            );
                                        })()}
                                    </div>

                                    <div className="space-y-1">
                                        <h4 className="font-bold text-sm tracking-tight">{meeting.title}</h4>
                                        <p className="text-xs text-muted-foreground line-clamp-2">{meeting.description || '-'}</p>
                                    </div>

                                    {/* Host & Participants */}
                                    <div className="flex items-center justify-between border-t pt-3 mt-1">
                                        <div className="flex items-center gap-1.5 min-w-0">
                                            <img
                                                src={getImagePath(meeting.host?.avatar || '')}
                                                alt={meeting.host?.name || 'Host'}
                                                className="w-7 h-7 rounded-full object-cover border border-border"
                                            />
                                            <span className="text-[13px] font-medium text-muted-foreground truncate max-w-[120px]">
                                                {meeting.host?.name || '-'}
                                            </span>
                                        </div>

                                        {/* Participants list */}
                                        {(() => {
                                            let pList = [];
                                            if (typeof meeting.participants === 'string') {
                                                try { pList = JSON.parse(meeting.participants); } catch { pList = [meeting.participants]; }
                                            } else if (Array.isArray(meeting.participants)) {
                                                pList = meeting.participants;
                                            }
                                            if (pList.length === 0) return null;
                                            const modelData = users || [];
                                            return (
                                                <div className="flex items-center -space-x-1.5 rtl:space-x-reverse">
                                                    <TooltipProvider>
                                                        {pList.slice(0, 3).map((pId: any, idx: number) => {
                                                            const uItem = modelData.find((m: any) => m.id.toString() === pId?.toString());
                                                            const name = uItem?.name || pId;
                                                            return (
                                                                <Tooltip key={idx} delayDuration={0}>
                                                                    <TooltipTrigger asChild>
                                                                        <img
                                                                            src={getImagePath(uItem?.avatar || '')}
                                                                            alt={name}
                                                                            className="w-6 h-6 rounded-full object-cover border border-card hover:scale-110 hover:z-10 transition-transform cursor-pointer"
                                                                        />
                                                                    </TooltipTrigger>
                                                                    <TooltipContent>
                                                                        <p className="text-xs">{name}</p>
                                                                    </TooltipContent>
                                                                </Tooltip>
                                                            );
                                                        })}
                                                    </TooltipProvider>
                                                    {pList.length > 3 && (
                                                        <div className="w-6 h-6 rounded-full bg-muted border border-card flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                                                            +{pList.length - 3}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })()}
                                    </div>

                                    {/* Action Buttons in card */}
                                    <div className="flex items-center gap-2 pt-2 border-t mt-2 justify-between">
                                        <div className="flex items-center gap-1.5">
                                            {meeting.meeting_id && ['Scheduled', 'Started'].includes(meeting.status) && (
                                                <>
                                                    {auth.user?.permissions?.includes('join-zoom-meetings') && (
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => window.open(meeting.join_url || `https://zoom.us/j/${meeting.meeting_id}`, '_blank')}
                                                            className="h-8 w-8 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/20 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/30"
                                                            title={t('Join')}
                                                        >
                                                            <ExternalLink className="h-4 w-4" />
                                                        </Button>
                                                    )}
                                                    {auth.user?.permissions?.includes('start-zoom-meetings') && (meeting.host_id === auth.user?.id || auth.user?.type === 'company') && (
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => window.open(meeting.start_url || `https://zoom.us/s/${meeting.meeting_id}`, '_blank')}
                                                            className="h-8 w-8 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/30"
                                                            title={t('Start')}
                                                        >
                                                            <Play className="h-4 w-4 fill-current" />
                                                        </Button>
                                                    )}
                                                </>
                                            )}
                                        </div>

                                        {/* Dropdown Menu for Edit/Delete/Change Status */}
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-52">
                                                {auth.user?.permissions?.includes('view-zoom-meetings') && (
                                                    <DropdownMenuItem onClick={() => setShowModal({ isOpen: true, data: meeting })}>
                                                        <Eye className="h-4 w-4 me-2" />
                                                        {t('View')}
                                                    </DropdownMenuItem>
                                                )}
                                                {auth.user?.permissions?.includes('edit-zoom-meetings') && meeting.status === 'Scheduled' && (
                                                    <DropdownMenuItem onClick={() => openModal('edit', meeting)}>
                                                        <EditIcon className="h-4 w-4 me-2" />
                                                        {t('Edit')}
                                                    </DropdownMenuItem>
                                                )}
                                                {auth.user?.permissions?.includes('update-zoom-meeting-status') && (
                                                    <>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground px-2 py-1 font-semibold flex items-center gap-1.5">
                                                            <Clock className="h-3.5 w-3.5" />
                                                            {t('Change Status')}
                                                        </DropdownMenuLabel>
                                                        {[
                                                            { id: 'Scheduled', label: t('Scheduled'), color: 'bg-amber-500' },
                                                            { id: 'Started', label: t('Started'), color: 'bg-emerald-500' },
                                                            { id: 'Ended', label: t('Ended'), color: 'bg-purple-500' },
                                                            { id: 'Cancelled', label: t('Cancelled'), color: 'bg-rose-500' },
                                                        ].map((st) => (
                                                            <DropdownMenuItem
                                                                key={st.id}
                                                                onClick={() => updateStatus(meeting.id, st.id)}
                                                                className={`ps-4 text-xs font-medium ${meeting.status === st.id ? 'font-bold bg-muted/60' : ''}`}
                                                            >
                                                                <span className={`w-2 h-2 rounded-full me-2 shrink-0 ${st.color}`} />
                                                                <span className="flex-1">{st.label}</span>
                                                                {meeting.status === st.id && (
                                                                    <CheckCircle className="h-3.5 w-3.5 ms-auto text-primary" />
                                                                )}
                                                            </DropdownMenuItem>
                                                        ))}
                                                        <DropdownMenuSeparator />
                                                    </>
                                                )}
                                                {auth.user?.permissions?.includes('delete-zoom-meetings') && (
                                                    <DropdownMenuItem
                                                        className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                                                        onClick={() => openDeleteDialog(meeting.id)}
                                                    >
                                                        <Trash2 className="h-4 w-4 me-2" />
                                                        {t('Delete')}
                                                    </DropdownMenuItem>
                                                )}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground border border-dashed rounded-xl p-4">
                                <VideoIcon className="h-8 w-8 mb-2 opacity-40" />
                                <p className="text-xs font-semibold">{t('No meetings scheduled')}</p>
                                <p className="text-[11px] mt-0.5">{t('Try selecting another date.')}</p>
                            </div>
                        )}
                    </div>

                </Card>
            </div>

            <Dialog open={modalState.isOpen} onOpenChange={closeModal}>
                {modalState.mode === 'add' && (
                    <Create onSuccess={closeModal} />
                )}
                {modalState.mode === 'edit' && modalState.data && (
                    <EditZoomMeeting
                        zoommeeting={modalState.data}
                        onSuccess={closeModal}
                    />
                )}
            </Dialog>

            <ConfirmationDialog
                open={deleteState.isOpen}
                onOpenChange={closeDeleteDialog}
                title={t('Delete ZoomMeeting')}
                message={deleteState.message}
                confirmText={t('Delete')}
                onConfirm={confirmDelete}
                variant="destructive"
            />

            {showModal.data && (
                <Show
                    isOpen={showModal.isOpen}
                    onClose={() => setShowModal({ isOpen: false, data: null })}
                    zoommeeting={showModal.data}
                    users={users}
                />
            )}


        </AuthenticatedLayout>
    );
}