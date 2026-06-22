import { useState } from 'react';
import { ChevronDown, ChevronUp, Table2 } from 'lucide-react';
import { useLoanStore } from '@/store/loanStore';
import { formatCurrency } from '@/utils/loanCalculator';

export default function PaymentTable() {
  const { result } = useLoanStore();
  const [expanded, setExpanded] = useState(false);
  const displayedSchedule = expanded ? result.schedule : result.schedule.slice(0, 6);

  if (result.schedule.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Table2 className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">还款计划表</h3>
          <span className="text-xs text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded-full">
            共 {result.schedule.length} 期
          </span>
        </div>
        {result.schedule.length > 6 && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-sm text-amber-400 hover:text-amber-300 transition-colors"
          >
            {expanded ? (
              <>
                收起 <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                查看全部 <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </div>

      <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800/60 sticky top-0">
              <tr className="text-slate-400">
                <th className="text-left font-medium px-5 py-3.5">期数</th>
                <th className="text-right font-medium px-5 py-3.5">月供 (元)</th>
                <th className="text-right font-medium px-5 py-3.5">本金 (元)</th>
                <th className="text-right font-medium px-5 py-3.5">利息 (元)</th>
                <th className="text-right font-medium px-5 py-3.5">剩余本金 (元)</th>
              </tr>
            </thead>
            <tbody>
              {displayedSchedule.map((row, idx) => (
                <tr
                  key={row.month}
                  className={`border-t border-slate-700/30 transition-colors hover:bg-slate-700/20 ${
                    idx % 2 === 0 ? 'bg-slate-800/10' : ''
                  }`}
                >
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-700/50 text-slate-300 text-xs font-medium">
                      {row.month}
                    </span>
                  </td>
                  <td className="text-right px-5 py-3.5 text-amber-400 font-medium">
                    {formatCurrency(row.payment)}
                  </td>
                  <td className="text-right px-5 py-3.5 text-sky-400">
                    {formatCurrency(row.principal)}
                  </td>
                  <td className="text-right px-5 py-3.5 text-rose-400">
                    {formatCurrency(row.interest)}
                  </td>
                  <td className="text-right px-5 py-3.5 text-slate-300">
                    {formatCurrency(row.remainingPrincipal)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-800/60 border-t border-slate-700 sticky bottom-0">
              <tr className="text-slate-300 font-medium">
                <td className="px-5 py-3.5">合计</td>
                <td className="text-right px-5 py-3.5 text-amber-400 font-bold">
                  {formatCurrency(result.totalPayment)}
                </td>
                <td className="text-right px-5 py-3.5 text-sky-400">
                  {formatCurrency(result.loanPrincipal)}
                </td>
                <td className="text-right px-5 py-3.5 text-rose-400">
                  {formatCurrency(result.totalInterest)}
                </td>
                <td className="text-right px-5 py-3.5 text-slate-500">-</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
