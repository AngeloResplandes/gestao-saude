import {
    Clock,
    AlertTriangle
} from 'lucide-react';
import { Card, Button, StatusBadge } from '../../components/ui';

export const Learning = () => {
    const courses = [
        {
            id: 1,
            category: 'Enfermagem',
            title: 'Higienização e Assepsia: Novos Protocolos 2025',
            progress: 100,
            status: 'Concluido',
            duration: '5 min',
            image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 2,
            category: 'Atendimento',
            title: 'Humanização no Acolhimento de Pacientes',
            progress: 30,
            status: 'Andamento',
            duration: '15 min',
            image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 3,
            category: 'Segurança',
            title: 'LGPD na Saúde: Protegendo Dados Sensíveis',
            progress: 0,
            status: 'Nao_iniciado',
            duration: '10 min',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 4,
            category: 'Equipamentos',
            title: 'Operação do Novo Monitor Multiparamétrico',
            progress: 0,
            status: 'Nao_iniciado',
            duration: '8 min',
            image: 'https://capivari.sp.gov.br/portal/wp-content/uploads/2022/10/NOVO-MONITOR-SANTA-CASA-1536x1152.jpeg'
        }
    ];

    return (
        <div className="space-y-8 animate-in fade-in">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Universidade Corporativa</h2>
                    <p className="text-slate-500 text-sm">Desenvolvimento contínuo e validação de protocolos.</p>
                </div>
                <div className="flex gap-6 bg-white px-6 py-2 rounded-full border border-slate-200 shadow-sm">
                    <div className="text-right">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pontos</p>
                        <p className="text-sm font-bold text-amber-600">1.250 XP</p>
                    </div>
                    <div className="text-right border-l border-slate-100 pl-6">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ranking</p>
                        <p className="text-sm font-bold text-blue-600">#42 Geral</p>
                    </div>
                </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 p-1 rounded-2xl flex items-center justify-between gap-4 pr-6">
                <div className="flex items-center gap-4">
                    <div className="bg-amber-100 p-4 rounded-xl m-1">
                        <AlertTriangle className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800">Treinamento Pendente</h3>
                        <p className="text-sm text-slate-600">O curso <span className="font-semibold text-slate-900">LGPD na Saúde</span> expira em 3 dias.</p>
                    </div>
                </div>
                <Button className="bg-amber-500 hover:bg-amber-600 border-none text-white shadow-amber-500/20 shadow-lg">
                    Iniciar Agora
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {courses.map((course) => (
                    <Card key={course.id} noPadding className="group cursor-pointer hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 transition-all duration-300">
                        <div className="h-48 relative overflow-hidden">
                            <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60"></div>
                            <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full flex items-center gap-1 font-bold border border-white/20">
                                <Clock className="w-3 h-3" /> {course.duration}
                            </div>
                            <div className="absolute bottom-3 left-3">
                                <span className="text-[10px] font-bold text-white bg-blue-600 px-2 py-0.5 rounded shadow-sm mb-1 inline-block">{course.category}</span>
                            </div>
                        </div>
                        <div className="p-5">
                            <h4 className="font-bold text-slate-800 text-sm mb-4 line-clamp-2 h-10 leading-snug">{course.title}</h4>

                            <div className="flex justify-between items-center mb-2">
                                <StatusBadge status={course.status} />
                                <span className="text-xs font-bold text-slate-400">{course.progress}%</span>
                            </div>

                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div className={`h-full transition-all duration-1000 ease-out ${course.progress === 100 ? 'bg-emerald-500' : 'bg-blue-600'}`} style={{ width: `${course.progress}%` }}></div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
