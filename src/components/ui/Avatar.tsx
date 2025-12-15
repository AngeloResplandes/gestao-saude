import type { AvatarProps } from '../../types';

export const Avatar = ({ src, fallback, size = "md", className = "", status }: AvatarProps) => {
    const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-base", xl: "w-24 h-24 text-xl" };
    const statusColors = { online: "bg-emerald-500", busy: "bg-rose-500", away: "bg-amber-500", offline: "bg-slate-300" };

    return (
        <div className="relative inline-block">
            <div className={`${sizes[size]} rounded-full border-2 border-white shadow-sm overflow-hidden bg-slate-100 flex items-center justify-center text-slate-500 font-bold ${className}`}>
                {src ? (
                    <img src={src} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                    <span>{fallback}</span>
                )}
            </div>
            {status && (
                <span className={`absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white ${statusColors[status as keyof typeof statusColors] || 'bg-slate-300'}`} />
            )}
        </div>
    );
};
