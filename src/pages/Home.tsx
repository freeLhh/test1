import { Calculator, Sparkles } from 'lucide-react';
import LoanForm from '@/components/LoanForm';
import ResultCard from '@/components/ResultCard';
import PaymentTable from '@/components/PaymentTable';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-950 to-slate-950" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />

      <div className="relative z-10 container mx-auto px-4 py-10 md:py-16 max-w-6xl">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            专业车贷计算工具
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-white via-slate-200 to-amber-200 bg-clip-text text-transparent">
              车贷计算器
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto">
            输入车辆信息，即刻计算月供、本金与利息，
            <br className="hidden md:block" />
            透明了解您的购车贷款成本
          </p>
        </header>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-xl bg-amber-500/10">
                  <Calculator className="w-5 h-5 text-amber-400" />
                </div>
                <h2 className="text-lg font-semibold text-white">贷款参数</h2>
              </div>
              <LoanForm />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl h-full">
              <h2 className="text-lg font-semibold text-white mb-6">计算结果</h2>
              <ResultCard />
              <PaymentTable />
            </div>
          </div>
        </div>

        <footer className="mt-16 text-center text-xs text-slate-600">
          <p>* 计算结果仅供参考，实际贷款以金融机构审批为准</p>
        </footer>
      </div>
    </div>
  );
}
