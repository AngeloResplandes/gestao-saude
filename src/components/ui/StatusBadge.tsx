import { CheckCircle, Clock, AlertTriangle, Wrench, Activity, Award } from 'lucide-react';
import type { StatusBadgeProps } from '../../types';

export const StatusBadge = ({ status }: StatusBadgeProps) => {
    const configs: Record<string, { color: string; label: string; icon?: React.ComponentType<{ className?: string }> }> = {
        presente: { color: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Presente", icon: CheckCircle },
        disponivel: { color: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Disponível", icon: CheckCircle },
        ausente: { color: "bg-rose-50 text-rose-700 border-rose-200", label: "Ausente", icon: AlertTriangle },
        atraso: { color: "bg-amber-50 text-amber-700 border-amber-200", label: "Atraso", icon: Clock },
        pendente: { color: "bg-amber-50 text-amber-700 border-amber-200", label: "Pendente", icon: Clock },
        critico: { color: "bg-rose-50 text-rose-700 border-rose-200", label: "Crítico", icon: AlertTriangle },
        manutencao: { color: "bg-orange-50 text-orange-700 border-orange-200", label: "Manutenção", icon: Wrench },
        resolvido: { color: "bg-blue-50 text-blue-700 border-blue-200", label: "Resolvido", icon: CheckCircle },
        aberto: { color: "bg-slate-100 text-slate-700 border-slate-200", label: "Aberto", icon: AlertTriangle },
        analise: { color: "bg-indigo-50 text-indigo-700 border-indigo-200", label: "Em Análise", icon: Activity },
        concluido: { color: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Concluído", icon: Award },
        nao_iniciado: { color: "bg-slate-100 text-slate-500 border-slate-200", label: "Não Iniciado" },
        andamento: { color: "bg-blue-50 text-blue-700 border-blue-200", label: "Em Andamento" },
    };

    const config = configs[status.toLowerCase()] || { color: "bg-slate-100 text-slate-600 border-slate-200", label: status };
    const Icon = config.icon;

    return (
        <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide border flex items-center gap-1.5 w-fit ${config.color}`}>
            {Icon && <Icon className="w-3 h-3" />}
            {config.label}
        </span>
    );
};
