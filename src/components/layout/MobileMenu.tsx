import { X } from 'lucide-react';
import type { MobileMenuProps } from '../../types';

export const MobileMenu = ({ isOpen, onClose, setActiveModule, navItems }: MobileMenuProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/60 z-50 backdrop-blur-sm" onClick={onClose}>
            <div className="absolute right-0 top-0 h-full w-4/5 bg-white shadow-2xl p-6" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between mb-8">
                    <h2 className="font-bold text-xl">Menu</h2>
                    <button onClick={onClose}><X className="w-6 h-6 text-slate-400" /></button>
                </div>
                <div className="space-y-2">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => { setActiveModule(item.id); onClose(); }}
                            className="w-full flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl text-slate-700 font-medium"
                        >
                            <item.icon className="w-5 h-5" /> {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
