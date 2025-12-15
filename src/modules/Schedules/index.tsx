import {
    Calendar,
    Download,
    Filter,
    CheckCircle,
    MoreVertical
} from 'lucide-react';
import { Card, Button, Avatar, StatusBadge } from '../../components/ui';

export const Schedules = () => {
    const employees = [
        { name: 'Dra. Ana Silva', role: 'Médico Plantonista', unit: 'UBS Centro', shift: '07:00 - 19:00', status: 'presente', checkin: '06:55', avatar: 'AS' },
        { name: 'Enf. João Santos', role: 'Enfermeiro Chefe', unit: 'UBS Centro', shift: '07:00 - 19:00', status: 'presente', checkin: '07:02', avatar: 'JS' },
        { name: 'Téc. Maria Oliveira', role: 'Téc. Enfermagem', unit: 'UBS Centro', shift: '07:00 - 19:00', status: 'atraso', checkin: '--:--', avatar: 'MO' },
        { name: 'Dr. Pedro Costa', role: 'Médico Plantonista', unit: 'UPA Zona Sul', shift: '07:00 - 19:00', status: 'ausente', checkin: '--:--', avatar: 'PC' },
        { name: 'Ricardo Lima', role: 'Recepcionista', unit: 'UBS Centro', shift: '08:00 - 17:00', status: 'presente', checkin: '07:50', avatar: 'RL' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Controle de Escalas</h2>
                    <p className="text-slate-500 text-sm mt-1">Monitoramento em tempo real da alocação de servidores nas unidades.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" icon={Calendar}>Ver Calendário</Button>
                    <Button variant="primary" icon={Download}>Exportar Relatório</Button>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Presentes', value: '42/48', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Atrasos', value: '03', color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Ausentes', value: '03', color: 'text-rose-600', bg: 'bg-rose-50' },
                    { label: 'Cobertura', value: '88%', color: 'text-blue-600', bg: 'bg-blue-50' }
                ].map((kpi, i) => (
                    <Card key={i} className="flex flex-col items-center justify-center p-4 text-center border-none shadow-sm hover:shadow-md transition bg-white">
                        <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${kpi.color}`}>{kpi.label}</p>
                        <div className={`text-2xl font-bold rounded-lg px-4 py-1 ${kpi.bg} ${kpi.color}`}>{kpi.value}</div>
                    </Card>
                ))}
            </div>

            <Card title="Escala do Dia" action={<Button variant="ghost" icon={Filter} className="h-8 text-xs">Filtrar</Button>} noPadding>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="p-4 pl-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Servidor</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Cargo / Unidade</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Horário Previsto</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Check-in Real</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right pr-6">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {employees.map((emp, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="p-4 pl-6">
                                        <div className="flex items-center gap-3">
                                            <Avatar fallback={emp.avatar} size="md" className={emp.status === 'ausente' ? 'bg-rose-100 text-rose-600' : 'bg-blue-100 text-blue-600'} />
                                            <div>
                                                <p className="font-bold text-slate-800 text-sm">{emp.name}</p>
                                                <p className="text-xs text-slate-400 font-mono mt-0.5">ID: {202400 + i}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <p className="text-sm font-medium text-slate-700">{emp.role}</p>
                                        <p className="text-xs text-slate-500">{emp.unit}</p>
                                    </td>
                                    <td className="p-4 text-sm text-slate-600 font-mono bg-slate-50 w-fit rounded px-2 py-1 border border-slate-100">{emp.shift}</td>
                                    <td className="p-4 text-sm font-mono">
                                        {emp.checkin !== '--:--' ? (
                                            <span className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> {emp.checkin}</span>
                                        ) : (
                                            <span className="text-slate-300">--:--</span>
                                        )}
                                    </td>
                                    <td className="p-4"><StatusBadge status={emp.status} /></td>
                                    <td className="p-4 text-right pr-6">
                                        <button className="h-8 w-8 p-0 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 opacity-0 group-hover:opacity-100 transition-all">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
