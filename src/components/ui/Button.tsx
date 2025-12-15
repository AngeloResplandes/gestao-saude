import type { ButtonProps } from '../../types';

export const Button = ({ children, variant = "primary", className = "", icon: Icon, ...props }: ButtonProps) => {
    const baseStyle = "px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none [&>svg]:shrink-0";
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20 border border-transparent",
        secondary: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900",
        danger: "bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300",
        success: "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100",
        ghost: "text-slate-500 hover:bg-slate-100 hover:text-slate-800 border border-transparent",
    };

    return (
        <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
            {Icon && <Icon className="w-4 h-4" />}
            {children}
        </button>
    );
};
