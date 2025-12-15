import { useState } from 'react';
import {
    BookOpen,
    Plus,
    Clock,
    User,
    MapPin,
    ChevronRight,
    X,
    Filter
} from 'lucide-react';
import { Card, Button, StatusBadge } from '../../components/ui';

export const Occurrences = () => {
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="space-y-8 animate-in fade-in">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Livro de Ocorrências</h2>
                    <p className="text-slate-500 text-sm mt-1">Registre incidentes operacionais para análise e resolução.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" icon={Filter}>Filtros</Button>
                    <Button variant="primary" icon={Plus} onClick={() => setShowForm(!showForm)}>Nova Ocorrência</Button>
                </div>
            </div>

            {showForm && (
                <Card className="animate-in slide-in-from-top-4 border-blue-200 bg-blue-50/30">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                            <div className="p-1.5 bg-blue-100 rounded text-blue-600"><BookOpen className="w-4 h-4" /></div>
                            Registrar Novo Incidente
                        </h3>
                        <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo de Ocorrência</label>
                            <select className="w-full border border-slate-200 rounded-xl p-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
                                <option>Selecione...</option>
                                <option>Infraestrutura / Predial</option>
                                <option>Falta de Insumos</option>
                                <option>Administrativo</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Prioridade</label>
                            <select className="w-full border border-slate-200 rounded-xl p-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
                                <option>Baixa</option>
                                <option>Média</option>
                                <option>Alta</option>
                                <option>Crítica</option>
                            </select>
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Descrição Detalhada</label>
                            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm h-24 resize-none" placeholder="Descreva o que aconteceu..."></textarea>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 border-t border-blue-100 pt-4">
                        <Button variant="ghost" onClick={() => setShowForm(false)}>Cancelar</Button>
                        <Button variant="primary">Salvar Registro</Button>
                    </div>
                </Card>
            )}

            <div className="grid grid-cols-1 gap-4">
                {[
                    { id: 1042, type: 'Infraestrutura', title: 'Ar condicionado Sala 3 quebrado', local: 'UBS Centro', date: 'Hoje, 09:00', status: 'aberto', priority: 'Alta', user: 'Ana Silva' },
                    { id: 1041, type: 'Insumos', title: 'Falta de Luvas Tam M', local: 'Hospital Geral', date: 'Ontem, 14:00', status: 'analise', priority: 'Média', user: 'João Souza' },
                    { id: 1039, type: 'Administrativo', title: 'Sistema de Ponto offline', local: 'UPA Zona Sul', date: '12/12/2025', status: 'resolvido', priority: 'Crítica', user: 'TI Suporte' },
                ].map((inc, i) => (
                    <Card key={i} noPadding className="group hover:border-blue-300 transition-colors cursor-pointer">
                        <div className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                            <div className={`w-2 h-2 rounded-full mt-2 md:mt-0 ${inc.priority === 'Alta' || inc.priority === 'Crítica' ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]' : 'bg-amber-400'}`}></div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{inc.type}</span>
                                    <span className="text-xs text-slate-400 font-mono">#{inc.id}</span>
                                </div>
                                <h4 className="font-bold text-lg text-slate-800 group-hover:text-blue-700 transition-colors">{inc.title}</h4>
                                <div className="flex flex-wrap gap-4 mt-2 text-xs font-medium text-slate-500">
                                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-slate-400" /> {inc.local}</span>
                                    <span className="flex items-center gap-1"><User className="w-3 h-3 text-slate-400" /> {inc.user}</span>
                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-slate-400" /> {inc.date}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                                <StatusBadge status={inc.status} />
                                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500" />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
