// Shared TypeScript types for GSC Pro

import type React from 'react';

// UI Component Props
export interface CardProps {
    children: React.ReactNode;
    className?: string;
    noPadding?: boolean;
    title?: string;
    subtitle?: string;
    action?: React.ReactNode;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "danger" | "success" | "ghost";
    className?: string;
    icon?: React.ComponentType<{ className?: string }>;
}

export interface AvatarProps {
    src?: string;
    fallback?: string;
    size?: "sm" | "md" | "lg" | "xl";
    className?: string;
    status?: string;
}

export interface BarProps {
    height: string;
    color: string;
    label: string;
    value: number;
}

export interface StatusBadgeProps {
    status: string;
}

// Navigation
export interface NavItem {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}

// Layout Props
export interface SidebarProps {
    activeModule: string;
    setActiveModule: (module: string) => void;
    navItems: NavItem[];
}

export interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    activeModule: string;
    setActiveModule: (module: string) => void;
    navItems: NavItem[];
}
