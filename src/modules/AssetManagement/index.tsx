import {
    QrCode,
    Filter,
    CheckCircle,
    AlertTriangle,
    Wrench,
    MapPin,
    Activity,
    MoreVertical
} from 'lucide-react';
import { Card, Button, StatusBadge } from '../../components/ui';

export const AssetManagement = () => {
    return (
        <div className="space-y-8 animate-in fade-in">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Gestão de Ativos</h2>
                    <p className="text-slate-500 text-sm mt-1">Controle de equipamentos médicos e prediais.</p>
                </div>
                <Button variant="primary" className="bg-slate-800 hover:bg-slate-900 shadow-slate-800/20" icon={QrCode}>Escanear QR Code</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center gap-4 border-l-4 border-l-emerald-500">
                    <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><CheckCircle className="w-6 h-6" /></div>
                    <div><h3 className="text-2xl font-bold text-slate-800">142</h3><p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Operacionais</p></div>
                </Card>
                <Card className="flex items-center gap-4 border-l-4 border-l-rose-500">
                    <div className="p-3 bg-rose-50 rounded-xl text-rose-600"><AlertTriangle className="w-6 h-6" /></div>
                    <div><h3 className="text-2xl font-bold text-slate-800">05</h3><p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Críticos (Parados)</p></div>
                </Card>
                <Card className="flex items-center gap-4 border-l-4 border-l-orange-500">
                    <div className="p-3 bg-orange-50 rounded-xl text-orange-600"><Wrench className="w-6 h-6" /></div>
                    <div><h3 className="text-2xl font-bold text-slate-800">08</h3><p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Em Manutenção</p></div>
                </Card>
            </div>

            <Card title="Inventário de Equipamentos" action={<Button variant="ghost" icon={Filter} className="h-8 text-xs">Filtros Avançados</Button>} noPadding>
                <div className="divide-y divide-slate-100">
                    {[
                        { id: 'AX-992', name: 'Monitor Multiparamétrico Philips', local: 'Box Emergência 02', status: 'critico', last: 'Há 2 dias', image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=100&h=100' },
                        { id: 'AX-104', name: 'Ar Condicionado Split 12000btu', local: 'Recepção Principal', status: 'manutencao', last: 'Hoje, 09:00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuGAjfwlPvNKHRA0dwLeqHOkHPz6RMZpkfAw&s' },
                        { id: 'AX-331', name: 'Desfibrilador Externo DEA', local: 'Sala Vermelha', status: 'disponivel', last: 'Ontem, 14:00', image: 'https://22brasil.net/wp-content/uploads/2025/04/dea-desfibrilador-externo-automatico-desfibrilador-externo-automatico-valor-dea-para-treinamento-como-usar-o-dea-uso-do-dea-dea-de-treinamento-2.jpg' },
                    ].map((asset, i) => (
                        <div key={i} className="p-4 flex flex-col md:flex-row items-center gap-4 hover:bg-slate-50 transition-colors">
                            <div className="w-16 h-16 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0">
                                <img src={asset.image} alt={asset.name} className="w-full h-full object-cover mix-blend-multiply" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h4 className="font-bold text-slate-800 text-sm">{asset.name}</h4>
                                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 mt-1">
                                    <span className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 border border-slate-200">{asset.id}</span>
                                    <span className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {asset.local}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <StatusBadge status={asset.status} />
                                <span className="text-[10px] text-slate-400 font-medium">Visto: {asset.last}</span>
                            </div>
                            <div className="flex gap-2">
                                <button className="h-9 w-9 p-0 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-slate-50 transition-colors"><Activity className="w-4 h-4" /></button>
                                <button className="h-9 w-9 p-0 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors"><MoreVertical className="w-4 h-4" /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};
