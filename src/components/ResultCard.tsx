import { Banknote, TrendingDown, Coins, PiggyBank } from 'lucide-react';
import { useLoanStore } from '@/store/loanStore';
import { formatCurrency } from '@/utils/loanCalculator';
import NumberFlow from './NumberFlow';

export default function ResultCard() {
  const { result, params } = useLoanStore();

  const items = [
    {
      label: '贷款本金',
      value: result.loanPrincipal,
      icon: Banknote,
      accent: 'text-sky-400',
      bg: 'from-sky-500/10 to-sky-500/5',
      border: 'border-sky-500/20',
    },
    {
      label: params.repaymentMethod === 'equal-payment' ? '每月月供' : '首月月供',
      value: result.monthlyPayment,
      icon: PiggyBank,
      accent: 'text-amber-400',
      bg: 'from-amber-500/10 to-amber-500/5',
      border: 'border-amber-500/20',
      highlight: true,
    },
    {
      label: '利息总额',
      value: result.totalInterest,
      icon: TrendingDown,
      accent: 'text-rose-400',
      bg: 'from-rose-500/10 to-rose-500/5',
      border: 'border-rose-500/20',
    },
    {
      label: '还款总额',
      value: result.totalPayment,
      icon: Coins,
      accent: 'text-emerald-400',
      bg: 'from-emerald-500/10 to-emerald-500/5',
      border: 'border-emerald-500/20',
    },
  ];

  return (
    <div className="space-y-4">
      {params.repaymentMethod === 'equal-principal' && result.lastMonthlyPayment > 0 && (
        <div className="bg-gradient-to-r from-violet-500/10 to-violet-500/5 border border-violet-500/20 rounded-xl p-4 flex items-center justify-between">
          <span className="text-sm text-slate-300">末月月供</span>
          <span className="text-xl font-bold text-violet-400">
            <NumberFlow value={result.lastMonthlyPayment} format={formatCurrency} />
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.label}
            className={`bg-gradient-to-br ${item.bg} border ${item.border} rounded-2xl p-5 transition-transform hover:scale-[1.02]`}
          >
            <div className="flex items-center gap-2 mb-3">
              <item.icon className={`w-4 h-4 ${item.accent}`} />
              <span className="text-sm text-slate-400">{item.label}</span>
            </div>
            <div className={`font-bold tracking-tight ${item.highlight ? 'text-3xl ' + item.accent : 'text-2xl text-white'}`}>
              <NumberFlow value={item.value} format={formatCurrency} />
            </div>
          </div>
        ))}
      </div>

      {result.loanPrincipal > 0 && (
        <div className="mt-6 bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5">
          <div className="text-sm text-slate-400 mb-4">还款构成</div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-300">贷款本金</span>
                <span className="text-sky-400 font-medium">{formatCurrency(result.loanPrincipal)}</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-sky-500 rounded-full transition-all duration-700"
                  style={{ width: `${(result.loanPrincipal / result.totalPayment) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-300">利息总额</span>
                <span className="text-rose-400 font-medium">{formatCurrency(result.totalInterest)}</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-400 to-rose-500 rounded-full transition-all duration-700"
                  style={{ width: `${(result.totalInterest / result.totalPayment) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between items-center">
            <span className="text-slate-300">利息占比</span>
            <span className="text-lg font-bold text-amber-400">
              {result.totalPayment > 0 ? ((result.totalInterest / result.totalPayment) * 100).toFixed(1) : 0}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
