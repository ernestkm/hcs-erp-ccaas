import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LucideIcon } from 'lucide-react';
import { cn } from "@/lib/utils";

export type StatCardColor = 'orange' | 'teal' | 'emerald' | 'rose' | 'blue' | 'purple' | 'amber' | 'green' | 'red';

export interface StatCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: LucideIcon;
    color?: StatCardColor;
    cardClass?: string;
    iconBgClass?: string;
    textColor?: string;
    titleColor?: string;
    subtitleColor?: string;
    onClick?: () => void;
    className?: string;
}

const colorPresets = {
    orange: {
        cardClass: 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200',
        textColor: 'text-orange-700'
    },
    teal: {
        cardClass: 'bg-gradient-to-r from-teal-50 to-teal-100 border-teal-200',
        textColor: 'text-teal-700'
    },
    emerald: {
        cardClass: 'bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-200',
        textColor: 'text-emerald-700'
    },
    rose: {
        cardClass: 'bg-gradient-to-r from-rose-50 to-rose-100 border-rose-200',
        textColor: 'text-rose-700'
    },
    green: {
        cardClass: 'bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-200',
        textColor: 'text-emerald-700'
    },
    blue: {
        cardClass: 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200',
        textColor: 'text-blue-600'
    },
    purple: {
        cardClass: 'bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200',
        textColor: 'text-purple-700'
    },
    amber: {
        cardClass: 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200',
        textColor: 'text-amber-700'
    },
    red: {
        cardClass: 'bg-gradient-to-r from-rose-50 to-rose-100 border-rose-200',
        textColor: 'text-rose-700'
    }
};

export default function StatCard({
    title,
    value,
    subtitle,
    icon: Icon,
    color,
    cardClass,
    textColor,
    onClick,
    className
}: StatCardProps) {
    const preset = color ? colorPresets[color] : undefined;
    const finalCardClass = cardClass || preset?.cardClass || 'bg-card border-border/80';
    const finalTextColor = textColor || preset?.textColor || 'text-foreground';

    return (
        <Card
            onClick={onClick}
            className={cn(
                finalCardClass,
                onClick && "cursor-pointer hover:shadow-md transition-shadow",
                className
            )}
        >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className={cn("text-sm font-medium", finalTextColor)}>{title}</CardTitle>
                {Icon && <Icon className={cn("h-8 w-8 opacity-80", finalTextColor)} />}
            </CardHeader>
            <CardContent>
                <div className={cn("text-2xl font-bold", finalTextColor)}>{value}</div>
                {subtitle && (
                    <p className={cn("text-xs opacity-80 mt-1", finalTextColor)}>{subtitle}</p>
                )}
            </CardContent>
        </Card>
    );
}
