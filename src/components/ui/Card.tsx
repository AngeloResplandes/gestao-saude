import type { CardProps } from '../../types';

export const Card = ({ children, className = "", noPadding = false, title, subtitle, action }: CardProps) => (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-300 flex flex-col ${className}`}>
        {(title || action) && (
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white rounded-t-2xl">
                <div>
                    {title && <h3 className="font-bold text-lg text-slate-800 leading-tight">{title}</h3>}
                    {subtitle && <p className="text-xs text-slate-400 mt-1 font-medium">{subtitle}</p>}
                </div>
                {action && <div>{action}</div>}
            </div>
        )}
        <div className={`flex-1 ${noPadding ? "" : "p-6"}`}>
            {children}
        </div>
    </div>
);
