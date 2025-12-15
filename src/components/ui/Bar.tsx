import type { BarProps } from '../../types';

export const Bar = ({ height, color, label, value }: BarProps) => (
    <div className="flex-1 flex flex-col justify-end items-center h-full group gap-2 relative min-w-[30px]">
        <div className={`w-full ${color} rounded-t-lg transition-all duration-500 relative hover:brightness-90 cursor-pointer`} style={{ height }}>
            {/* Tooltip */}
            <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1.5 px-3 rounded shadow-lg transition-opacity whitespace-nowrap z-10 pointer-events-none after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-slate-800">
                {value} Ocorrências
            </div>
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate w-full text-center">{label}</span>
    </div>
);
