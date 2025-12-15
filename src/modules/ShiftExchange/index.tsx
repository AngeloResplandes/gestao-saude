import {
    Plus,
    Clock,
    RefreshCw,
    Star
} from 'lucide-react';
import { Card, Button, Avatar } from '../../components/ui';

export const ShiftExchange = () => {
    return (
        <div className="space-y-8 animate-in fade-in">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Bolsão de Plantões</h2>
                    <p className="text-slate-500 text-sm mt-1">Gerencie trocas de turno e cubra faltas com agilidade.</p>
                </div>
                <Button variant="primary" icon={Plus}>Oferecer Plantão</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="font-bold text-lg text-slate-700 flex items-center gap-2">
                        <RefreshCw className="w-5 h-5 text-emerald-500" /> Oportunidades Disponíveis
                    </h3>
                    {[
                        { date: '15 DEZ', day: 'Domingo', shift: 'Noturno (19h-07h)', local: 'UPA Zona Sul', role: 'Téc. Enfermagem', requester: 'Ana Souza', bonus: null },
                        { date: '16 DEZ', day: 'Segunda', shift: 'Diurno (07h-19h)', local: 'UBS Centro', role: 'Enfermeiro Pleno', requester: 'Carlos Lima', bonus: '+1 Folga Extra' },
                    ].map((opp, i) => (
                        <Card key={i} className="group hover:border-emerald-200 hover:shadow-emerald-100/50 transition-all cursor-pointer">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="flex items-start gap-4">
                                    <div className="bg-slate-100 rounded-xl p-3 text-center min-w-[80px] border border-slate-200 group-hover:bg-emerald-50 group-hover:border-emerald-200 transition-colors">
                                        <p className="text-xs font-bold text-slate-500 uppercase group-hover:text-emerald-600">{opp.day}</p>
                                        <p className="text-xl font-bold text-slate-800 group-hover:text-emerald-700">{opp.date.split(' ')[0]}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-slate-800">{opp.shift}</h4>
                                        <p className="text-sm text-slate-500 font-medium mb-1">{opp.local} • {opp.role}</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <Avatar size="sm" fallback={opp.requester.substring(0, 2)} className="w-6 h-6 text-[10px]" />
                                            <span className="text-xs text-slate-400">Solicitado por <span className="text-slate-600 font-semibold">{opp.requester}</span></span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                                    {opp.bonus && (
                                        <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                                            <Star className="w-3 h-3 fill-emerald-700" /> {opp.bonus}
                                        </span>
                                    )}
                                    <Button variant="secondary" className="w-full md:w-auto text-emerald-600 border-emerald-200 hover:bg-emerald-50">
                                        Pegar Plantão
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="space-y-6">
                    <Card title="Meu Banco de Horas">
                        <div className="text-center py-6">
                            <div className="inline-flex items-center justify-center p-4 bg-blue-50 rounded-full text-blue-600 mb-4">
                                <Clock className="w-8 h-8" />
                            </div>
                            <h3 className="text-3xl font-bold text-slate-800">+14:00h</h3>
                            <p className="text-sm text-slate-500">Saldo Positivo</p>
                        </div>
                        <div className="space-y-3 mt-4 pt-4 border-t border-slate-100">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Créditos Mês</span>
                                <span className="font-bold text-emerald-600">+24h</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Débitos Mês</span>
                                <span className="font-bold text-rose-600">-10h</span>
                            </div>
                        </div>
                        <Button variant="primary" className="w-full mt-6">Solicitar Compensação</Button>
                    </Card>

                    <Card title="Minhas Solicitações">
                        <div className="text-center py-8 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                            <p className="text-slate-400 text-sm font-medium">Você não tem trocas pendentes no momento.</p>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
