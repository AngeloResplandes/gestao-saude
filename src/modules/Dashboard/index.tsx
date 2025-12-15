import {
    Users,
    Download,
    Filter,
    Wrench,
    Shield,
    TrendingUp,
    AlertOctagon,
    AlertTriangle,
    MessageSquare,
    Check,
    X
} from 'lucide-react';
import { Card, Button, Avatar, Bar } from '../../components/ui';

export const Dashboard = () => {
    return (
        <div className="space-y-6 animate-in fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 pb-2 border-b border-slate-200/60">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Visão Geral</h2>
                    <p className="text-slate-500 text-sm mt-1">Bem-vindo, Dr. Roberto. Resumo operacional de hoje, {new Date().toLocaleDateString('pt-BR')}.</p>
                </div>
                <div className="flex gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-600 shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Sistema Operacional
                    </span>
                    <Button variant="secondary" icon={Download} className="h-9 text-xs">Relatório Diário</Button>
                </div>
            </div>

            {/* KPI CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { title: "Absenteísmo", value: "4.2%", trend: "-2.1% vs média", trendColor: "text-emerald-600", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
                    { title: "Equipamentos Parados", value: "05", trend: "+2 críticos hoje", trendColor: "text-rose-600", icon: Wrench, color: "text-rose-600", bg: "bg-rose-50" },
                    { title: "Trocas Pendentes", value: "12", trend: "Aguardando aprovação", trendColor: "text-amber-600", icon: Wrench, color: "text-amber-600", bg: "bg-amber-50" },
                    { title: "Conformidade", value: "87%", trend: "Meta anual: 95%", trendColor: "text-blue-600", icon: Shield, color: "text-purple-600", bg: "bg-purple-50" }
                ].map((kpi, i) => (
                    <Card key={i} className="group hover:-translate-y-1 hover:shadow-md border-slate-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{kpi.title}</p>
                                <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{kpi.value}</h3>
                                <p className={`text-xs font-bold mt-2 ${kpi.trendColor} flex items-center gap-1`}>
                                    {kpi.trend.includes('+') || kpi.trend.includes('-') ? (
                                        <TrendingUp className={`w-3 h-3 ${kpi.trend.includes('-') ? 'rotate-180' : ''}`} />
                                    ) : null}
                                    {kpi.trend}
                                </p>
                            </div>
                            <div className={`p-3 rounded-xl ${kpi.bg} ${kpi.color} group-hover:scale-110 transition-transform`}>
                                <kpi.icon className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* 1. GRÁFICO DE OCORRÊNCIAS */}
                <Card className="xl:col-span-2 flex flex-col" title="Volume de Ocorrências" subtitle="Distribuição por setor nos últimos 7 dias" action={<Button variant="ghost" icon={Filter} className="h-8 text-xs">Filtrar</Button>}>
                    <div className="h-64 flex items-end justify-between gap-4 md:gap-6 px-4 pb-2 pt-6 w-full">
                        <Bar height="35%" value={14} color="bg-indigo-200" label="Recepção" />
                        <Bar height="65%" value={28} color="bg-indigo-300" label="Triagem" />
                        <Bar height="85%" value={42} color="bg-blue-500" label="Emergência" />
                        <Bar height="30%" value={12} color="bg-indigo-200" label="UTI" />
                        <Bar height="55%" value={24} color="bg-indigo-300" label="Pediatria" />
                        <Bar height="45%" value={18} color="bg-indigo-200" label="Farmácia" />
                        <Bar height="20%" value={8} color="bg-indigo-100" label="Admin" />
                    </div>
                </Card>

                {/* 2. PLANTÃO EM TEMPO REAL */}
                <Card title="Plantão Agora" subtitle="UBS Centro • Turno Diurno" noPadding className="flex flex-col h-full">
                    <div className="flex-1 overflow-y-auto max-h-[300px] p-2">
                        {[
                            { name: 'Dr. Silva', role: 'Médico', status: 'online', avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100' },
                            { name: 'Enf. João', role: 'Coordenação', status: 'busy', avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=100' },
                            { name: 'Téc. Ana', role: 'Triagem', status: 'online', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
                            { name: 'Dr. Pedro', role: 'Pediatra', status: 'away', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' },
                            { name: 'Rec. Julia', role: 'Recepção', status: 'online', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' },
                        ].map((user, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group">
                                <Avatar src={user.avatar} size="md" status={user.status} />
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-slate-800">{user.name}</h4>
                                    <p className="text-xs text-slate-500">{user.role}</p>
                                </div>
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="h-8 w-8 p-0 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"><MessageSquare className="w-4 h-4 text-blue-500" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 border-t border-slate-100">
                        <Button variant="secondary" className="w-full text-xs">Ver Escala Completa</Button>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 3. ALERTAS OPERACIONAIS */}
                <Card title="Alertas Críticos" subtitle="Requerem ação imediata" noPadding>
                    <div className="divide-y divide-slate-100">
                        {[
                            { title: 'Monitor Cardíaco Box 04', type: 'Manutenção', time: '10 min atrás', priority: 'high', icon: AlertOctagon },
                            { title: 'Falta de Dipirona Injetável', type: 'Insumos', time: '45 min atrás', priority: 'medium', icon: AlertTriangle },
                            { title: 'Ar Condicionado UTI-02', type: 'Infra', time: '2h atrás', priority: 'medium', icon: Wrench },
                        ].map((alert, i) => (
                            <div key={i} className="p-4 flex items-center gap-4 hover:bg-rose-50/30 transition-colors">
                                <div className={`p-2 rounded-lg ${alert.priority === 'high' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                                    <alert.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-slate-800">{alert.title}</h4>
                                    <p className="text-xs text-slate-500">{alert.type} • {alert.time}</p>
                                </div>
                                <Button variant="secondary" className="text-xs h-8">Resolver</Button>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* 4. APROVAÇÕES PENDENTES */}
                <Card title="Solicitações Pendentes" subtitle="RH e Escalas" noPadding>
                    <div className="divide-y divide-slate-100">
                        {[
                            { type: 'Troca de Plantão', desc: 'Enf. Maria ➔ Téc. João', time: 'Há 15 min', avatar: 'MJ' },
                            { type: 'Abono de Falta', desc: 'Dr. Roberto (Motivo Médico)', time: 'Há 2h', avatar: 'DR' }
                        ].map((item, i) => (
                            <div key={i} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                                <Avatar fallback={item.avatar} size="sm" className="bg-blue-100 text-blue-700" />
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-slate-800">{item.type}</h4>
                                    <p className="text-xs text-slate-500">{item.desc}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-1.5 rounded-md bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition"><Check className="w-4 h-4" /></button>
                                    <button className="p-1.5 rounded-md bg-rose-50 text-rose-600 hover:bg-rose-100 transition"><X className="w-4 h-4" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
                        <p className="text-xs text-center text-slate-400">Todas as outras solicitações foram processadas.</p>
                    </div>
                </Card>
            </div>
        </div>
    );
};
