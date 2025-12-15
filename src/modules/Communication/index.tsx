import {
    Search,
    Plus,
    CheckCircle,
    Phone,
    MoreVertical,
    Send,
    Paperclip
} from 'lucide-react';
import { Button, Avatar } from '../../components/ui';

export const Communication = () => {
    return (
        <div className="h-[calc(100vh-140px)] flex bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in">
            {/* Sidebar Chat */}
            <div className="w-80 border-r border-slate-100 flex flex-col bg-slate-50/50">
                <div className="p-4 border-b border-slate-100 bg-white">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input type="text" placeholder="Buscar conversas..." className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 focus:bg-white transition-all" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {[
                        { name: 'Equipe UBS Centro', msg: 'Ana: Precisamos confirmar a escala...', time: '08:30', unread: 3, active: true },
                        { name: 'Coordenação Geral', msg: 'Documento de protocolo em anexo', time: 'Ontem', unread: 0, active: false },
                        { name: 'Dr. Roberto (Diretor)', msg: 'Aprovado. Pode prosseguir.', time: '12/12', unread: 0, active: false },
                        { name: 'Suporte TI', msg: 'Chamado #9921 finalizado', time: '10/12', unread: 0, active: false },
                    ].map((chat, i) => (
                        <div key={i} className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-white transition-all ${chat.active ? 'bg-white border-l-4 border-l-blue-600 shadow-[0_2px_8px_rgba(0,0,0,0.05)] z-10' : 'border-l-4 border-l-transparent text-slate-500'}`}>
                            <div className="flex justify-between items-start mb-1">
                                <h4 className={`font-bold text-sm ${chat.active ? 'text-slate-800' : 'text-slate-700'}`}>{chat.name}</h4>
                                <span className="text-[10px] font-medium opacity-60">{chat.time}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <p className="text-xs truncate max-w-[180px] opacity-80">{chat.msg}</p>
                                {chat.unread > 0 && <span className="bg-blue-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full shadow-sm shadow-blue-500/30">{chat.unread}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-[#F8FAFC]">
                <div className="p-4 bg-white border-b border-slate-100 flex justify-between items-center shadow-sm z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">EC</div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-sm">Equipe UBS Centro</h3>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                                <p className="text-xs text-slate-500 font-medium">8 online agora</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="h-9 w-9 p-0 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"><Phone className="w-4 h-4" /></button>
                        <button className="h-9 w-9 p-0 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                </div>

                <div className="flex-1 p-6 overflow-y-auto space-y-6">
                    <div className="flex justify-center"><span className="text-[10px] font-bold text-slate-400 bg-slate-200/50 px-3 py-1 rounded-full uppercase tracking-wider">Hoje</span></div>

                    {/* Message Incoming */}
                    <div className="flex items-end gap-3 max-w-[80%]">
                        <Avatar fallback="MA" size="sm" className="bg-purple-100 text-purple-600 mb-4 shadow-none border-none" />
                        <div className="space-y-1">
                            <span className="text-xs text-slate-400 font-medium ml-1">Maria Almeida, 08:30</span>
                            <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-slate-100 text-slate-700 text-sm leading-relaxed">
                                <p>Bom dia, equipe! Alguém sabe onde está o registro físico do ponto? Precisamos conferir as horas do mês passado para o fechamento.</p>
                            </div>
                        </div>
                    </div>

                    {/* Message Outgoing */}
                    <div className="flex items-end gap-3 max-w-[80%] ml-auto flex-row-reverse">
                        <Avatar fallback="VC" size="sm" className="bg-blue-100 text-blue-600 mb-4 shadow-none border-none" />
                        <div className="space-y-1 text-right">
                            <span className="text-xs text-slate-400 font-medium mr-1">Você, 08:32</span>
                            <div className="bg-blue-600 p-4 rounded-2xl rounded-br-none shadow-md shadow-blue-600/10 text-white text-sm leading-relaxed text-left">
                                <p>Olá Maria! Lembre-se que migramos tudo para o sistema digital. O livro físico foi arquivado na secretaria.</p>
                            </div>
                            <div className="flex items-center justify-end gap-1 text-[10px] text-blue-600 font-bold">
                                <span>Lido</span> <CheckCircle className="w-3 h-3" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-white border-t border-slate-100">
                    <div className="flex items-end gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 transition-all">
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-xl transition-colors"><Plus className="w-5 h-5" /></button>
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-xl transition-colors"><Paperclip className="w-5 h-5" /></button>
                        <textarea placeholder="Digite sua mensagem..." className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-slate-800 placeholder-slate-400 resize-none py-2.5 max-h-32" rows={1} />
                        <Button variant="primary" className="rounded-xl h-10 w-10 p-0 shadow-none"><Send className="w-5 h-5 ml-0.5" /></Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
