"use client"

import * as React from "react"
import {
  Command,
  Frame, Home,
  LifeBuoy,
  Send,
  SquareTerminal,
  Search,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarInput,
} from "@/components/ui/sidebar"
import {Link, usePage} from "@inertiajs/react";
import {PageProps} from "@/types";
import { allMenuItems } from "@/utils/menu";
import { useTranslation } from 'react-i18next';
import { useBrand } from "@/contexts/brand-context";



export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const { auth } = usePage<PageProps>().props;
    const { t } = useTranslation();
    const { settings, getCompleteSidebarProps } = useBrand();
    const [searchQuery, setSearchQuery] = React.useState("");

    const sidebarProps = getCompleteSidebarProps();

    return (
    <Sidebar
      variant={settings.sidebarVariant as any}
      side={settings.layoutDirection === 'rtl' ? 'right' : 'left'}
      collapsible="icon"
      className={sidebarProps.className}
      style={sidebarProps.style}
      data-sidebar-style={settings.sidebarStyle}
      {...props}
    >
      <SidebarHeader className="ltr:group-data-[collapsible=icon]:pl-2 rtl:group-data-[collapsible=icon]:pr-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="hover:!bg-transparent active:!bg-transparent !transition-none hover:!translate-x-0">
              <Link href={route('dashboard')} aria-label={settings.titleText || 'HCS ERP'} className="flex items-center !py-4 h-auto justify-center">
                {/* Logo for expanded sidebar */}
                <div className="group-data-[collapsible=icon]:hidden flex items-center">
                  {(() => {
                    const isDark = settings.themeMode === 'dark';
                    const currentLogo = isDark ? settings.logo_light : settings.logo_dark;
                    const { getPreviewUrl } = useBrand();
                    const displayUrl = currentLogo ? getPreviewUrl(currentLogo) : '';

                    return displayUrl ? (
                      <img
                        src={displayUrl}
                        alt="Logo"
                        className="w-auto max-w-[180px] transition-all duration-200"
                      />
                    ) : (
                      <div className="font-display flex h-12 items-center text-lg font-semibold tracking-tight text-inherit">
                        {settings.titleText || 'HCS ERP'}
                      </div>
                    );
                  })()}
                </div>

                {/* Icon for collapsed sidebar */}
                <div className="h-8 w-8 hidden group-data-[collapsible=icon]:block">
                  {(() => {
                    const { getPreviewUrl } = useBrand();
                    const displayFavicon = settings.favicon ? getPreviewUrl(settings.favicon) : '';

                    return displayFavicon ? (
                      <img
                        src={displayFavicon}
                        alt="Icon"
                        className="h-8 w-8 transition-all duration-200"
                      />
                    ) : (
                      <div className="h-8 w-8 bg-primary text-white rounded flex items-center justify-center font-bold shadow-sm">
                        H
                      </div>
                    );
                  })()}
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="px-2 group-data-[collapsible=icon]:px-2">
          <div className="relative" role="search">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground group-data-[collapsible=icon]:hidden" aria-hidden="true" />
            <SidebarInput
              type="search"
              aria-label={t('Search menu...')}
              placeholder={t('Search menu...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 border-sidebar-border bg-background/70 pl-8 text-[13px] group-data-[collapsible=icon]:hidden focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25"
            />
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={allMenuItems()} searchQuery={searchQuery} />
      </SidebarContent>
    </Sidebar>
  )
}
