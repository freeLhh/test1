import { Car, Wallet, Calendar, Percent, ArrowRightLeft } from 'lucide-react';
import { useLoanStore } from '@/store/loanStore';

const termOptions = [
  { label: '12 期 (1年)', value: 12 },
  { label: '24 期 (2年)', value: 24 },
  { label: '36 期 (3年)', value: 36 },
  { label: '48 期 (4年)', value: 48 },
  { label: '60 期 (5年)', value: 60 },
  { label: '72 期 (6年)', value: 72 },
];

export default function LoanForm() {
  const {
    params,
    setCarPrice,
    setDownPayment,
    setDownPaymentPercent,
    setLoanTermMonths,
    setAnnualRate,
    setRepaymentMethod,
  } = useLoanStore();

  const downPaymentPercent = params.carPrice > 0
    ? Math.round((params.downPayment / params.carPrice) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
          <Car className="w-4 h-4 text-amber-400" />
          车辆总价 (元)
        </label>
        <input
          type="number"
          value={params.carPrice}
          onChange={(e) => setCarPrice(Number(e.target.value) || 0)}
          min={0}
          step={1000}
          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3.5 text-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all"
          placeholder="请输入车辆总价"
        />
        <div className="flex gap-2 mt-3">
          {[100000, 150000, 200000, 300000, 500000].map((price) => (
            <button
              key={price}
              type="button"
              onClick={() => setCarPrice(price)}
              className={`flex-1 px-2 py-1.5 text-xs rounded-lg transition-all ${
                params.carPrice === price
                  ? 'bg-amber-500 text-slate-900 font-semibold'
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              {price / 10000}万
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
          <Wallet className="w-4 h-4 text-amber-400" />
          首付金额 (元)
        </label>
        <input
          type="number"
          value={params.downPayment}
          onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
          min={0}
          max={params.carPrice}
          step={1000}
          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3.5 text-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all"
          placeholder="请输入首付金额"
        />
        <div className="mt-4">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>首付比例</span>
            <span className="text-amber-400 font-semibold">{downPaymentPercent}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={80}
            step={5}
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
            style={{ '--range-progress': `${(downPaymentPercent / 80) * 100}%` } as React.CSSProperties}
            className="w-full h-2 bg-slate-700 rounded-full appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>0%</span>
            <span>20%</span>
            <span>40%</span>
            <span>60%</span>
            <span>80%</span>
          </div>
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
          <Calendar className="w-4 h-4 text-amber-400" />
          贷款期限
        </label>
        <div className="grid grid-cols-3 gap-2">
          {termOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setLoanTermMonths(opt.value)}
              className={`px-3 py-2.5 text-sm rounded-xl transition-all ${
                params.loanTermMonths === opt.value
                  ? 'bg-amber-500 text-slate-900 font-semibold shadow-lg shadow-amber-500/20'
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200 border border-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
          <Percent className="w-4 h-4 text-amber-400" />
          年利率 (%)
        </label>
        <input
          type="number"
          value={params.annualRate}
          onChange={(e) => setAnnualRate(Number(e.target.value) || 0)}
          min={0}
          max={20}
          step={0.1}
          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3.5 text-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all"
          placeholder="请输入年利率"
        />
        <div className="flex gap-2 mt-3">
          {[3.0, 4.0, 4.5, 5.0, 6.0].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => setAnnualRate(rate)}
              className={`flex-1 px-2 py-1.5 text-xs rounded-lg transition-all ${
                params.annualRate === rate
                  ? 'bg-amber-500 text-slate-900 font-semibold'
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              {rate}%
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
          <ArrowRightLeft className="w-4 h-4 text-amber-400" />
          还款方式
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRepaymentMethod('equal-payment')}
            className={`p-4 rounded-xl transition-all text-left ${
              params.repaymentMethod === 'equal-payment'
                ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-slate-900 shadow-lg shadow-amber-500/20'
                : 'bg-slate-800/60 border border-slate-700 hover:bg-slate-700'
            }`}
          >
            <div className={`font-semibold text-base ${params.repaymentMethod === 'equal-payment' ? 'text-slate-900' : 'text-slate-200'}`}>
              等额本息
            </div>
            <div className={`text-xs mt-1 ${params.repaymentMethod === 'equal-payment' ? 'text-slate-800' : 'text-slate-500'}`}>
              每月还款金额相同
            </div>
          </button>
          <button
            type="button"
            onClick={() => setRepaymentMethod('equal-principal')}
            className={`p-4 rounded-xl transition-all text-left ${
              params.repaymentMethod === 'equal-principal'
                ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-slate-900 shadow-lg shadow-amber-500/20'
                : 'bg-slate-800/60 border border-slate-700 hover:bg-slate-700'
            }`}
          >
            <div className={`font-semibold text-base ${params.repaymentMethod === 'equal-principal' ? 'text-slate-900' : 'text-slate-200'}`}>
              等额本金
            </div>
            <div className={`text-xs mt-1 ${params.repaymentMethod === 'equal-principal' ? 'text-slate-800' : 'text-slate-500'}`}>
              每月本金相同，利息递减
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
