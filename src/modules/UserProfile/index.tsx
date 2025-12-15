import {
    Settings,
    Send,
    Phone,
    CheckCircle,
    GraduationCap,
    RefreshCw,
    Clock,
    Star,
    QrCode,
    Shield
} from 'lucide-react';
import { Card, Button, Avatar } from '../../components/ui';

export const UserProfile = () => {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative rounded-3xl overflow-hidden bg-white shadow-sm border border-slate-200">
                <div className="h-40 bg-gradient-to-r from-slate-900 to-blue-900 w-full relative">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="absolute bottom-4 right-6 flex gap-3">
                        <Button variant="secondary" className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40 backdrop-blur-sm" icon={Settings}>Configurações</Button>
                    </div>
                </div>
                <div className="px-8 pb-8 flex flex-col md:flex-row items-end md:items-center gap-6 -mt-12">
                    <div className="relative group">
                        <Avatar size="xl" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300" className="border-4 border-white shadow-xl" />
                        <div className="absolute bottom-0 right-0 bg-emerald-500 w-6 h-6 rounded-full border-4 border-white"></div>
                    </div>
                    <div className="flex-1 pt-2 md:pt-12">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-800">Dr. Roberto Almeida</h2>
                                <p className="text-slate-500 font-medium">Diretor Clínico • CRM/SP 123.456</p>
                            </div>
                            <div className="mt-4 md:mt-0 flex gap-4 text-sm">
                                <div className="text-center px-4 py-2 bg-slate-50 rounded-lg border border-slate-100">
                                    <p className="text-xs text-slate-400 font-bold uppercase">Matrícula</p>
                                    <p className="font-mono font-bold text-slate-700">8842-91</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white border-none shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                            <QrCode className="w-32 h-32" />
                        </div>
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-8">
                                <Shield className="w-8 h-8 text-blue-400" />
                                <span className="bg-white/10 backdrop-blur text-xs font-bold px-2 py-1 rounded">ID DIGITAL</span>
                            </div>
                            <div className="space-y-1 mb-8">
                                <p className="text-blue-200 text-xs uppercase tracking-widest">Unidade Alocada</p>
                                <h3 className="text-xl font-bold">Hospital Geral</h3>
                            </div>
                            <Button variant="primary" className="w-full bg-blue-500 hover:bg-blue-400 border-none text-white shadow-none">
                                <QrCode className="w-4 h-4 mr-2" />
                                Gerar Token de Acesso
                            </Button>
                        </div>
                    </Card>

                    <div className="grid grid-cols-2 gap-4">
                        <Card className="flex flex-col items-center justify-center p-4 text-center hover:border-blue-200 group">
                            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <Clock className="w-5 h-5" />
                            </div>
                            <h4 className="text-2xl font-bold text-slate-800">+14h</h4>
                            <p className="text-xs text-slate-500 font-medium">Banco de Horas</p>
                        </Card>
                        <Card className="flex flex-col items-center justify-center p-4 text-center hover:border-yellow-200 group">
                            <div className="w-10 h-10 rounded-full bg-yellow-50 text-yellow-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <Star className="w-5 h-5" />
                            </div>
                            <h4 className="text-2xl font-bold text-slate-800">4.9</h4>
                            <p className="text-xs text-slate-500 font-medium">Score Médio</p>
                        </Card>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <Card title="Informações Pessoais">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-xs text-slate-400 font-bold uppercase mb-2">E-mail Corporativo</p>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm"><Send className="w-4 h-4" /></div>
                                    roberto.almeida@saude.gov.br
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-xs text-slate-400 font-bold uppercase mb-2">Celular</p>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm"><Phone className="w-4 h-4" /></div>
                                    (11) 99999-8888
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card noPadding>
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-800">Histórico Recente</h3>
                            <Button variant="ghost" className="text-xs h-8">Ver tudo</Button>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {[
                                { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50', title: 'Check-in Realizado', desc: 'Hospital Geral - Entrada Principal', time: 'Hoje, 07:00' },
                                { icon: GraduationCap, color: 'text-purple-500', bg: 'bg-purple-50', title: 'Curso Concluído', desc: 'Protocolo de Sepse 2025', time: 'Ontem, 18:30' },
                                { icon: RefreshCw, color: 'text-blue-500', bg: 'bg-blue-50', title: 'Plantão Trocado', desc: 'Você cobriu o plantão de Dr. Silva', time: '12/12/2025' },
                            ].map((item, i) => (
                                <div key={i} className="p-4 px-6 flex items-center gap-4 hover:bg-slate-50/50 transition-colors cursor-default">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.bg} ${item.color}`}>
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                                        <p className="text-xs text-slate-500">{item.desc}</p>
                                    </div>
                                    <span className="text-xs text-slate-400 font-medium">{item.time}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
