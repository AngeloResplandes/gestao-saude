import { CheckCircle, Settings } from 'lucide-react';
import { Avatar } from '../ui';
import type { SidebarProps } from '../../types';

export const Sidebar = ({ activeModule, setActiveModule, navItems }: SidebarProps) => {
    return (
        <aside className="hidden md:flex flex-col w-[260px] bg-white border-r border-slate-200 z-30">
            <div className="p-6 flex items-center gap-3">
                <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-600/20">
                    <CheckCircle className="text-white w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-tight">
                        Gestão<span className="text-blue-600"> & Saúde</span>
                    </h1>
                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Enterprise</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                <p className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 mt-0">Menu Principal</p>
                {navItems.slice(0, 4).map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveModule(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium group relative
                  ${activeModule === item.id
                                ? 'bg-blue-50 text-blue-700'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                    >
                        {activeModule === item.id && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full"></div>}
                        <item.icon className={`w-5 h-5 transition-colors ${activeModule === item.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                        {item.label}
                    </button>
                ))}

                <p className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 mt-2">Gestão</p>
                {navItems.slice(4).map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveModule(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium group relative
                  ${activeModule === item.id
                                ? 'bg-blue-50 text-blue-700'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                    >
                        {activeModule === item.id && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full"></div>}
                        <item.icon className={`w-5 h-5 transition-colors ${activeModule === item.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="p-2 border-t border-slate-100">
                <button
                    onClick={() => setActiveModule('profile')}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl border border-transparent hover:border-slate-200 hover:bg-white hover:shadow-sm transition-all text-left group ${activeModule === 'profile' ? 'bg-white border-slate-200 shadow-sm' : ''}`}
                >
                    <Avatar size="md" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100" />
                    <div className="overflow-hidden">
                        <p className="text-sm font-bold text-slate-800 truncate">Dr. Roberto</p>
                        <p className="text-xs text-slate-500 truncate group-hover:text-blue-600 transition-colors">Ver Perfil</p>
                    </div>
                    <Settings className="w-4 h-4 text-slate-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
            </div>
        </aside>
    );
};
