import { create } from 'zustand';
import { LoanParams, LoanResult, calculateLoan } from '@/utils/loanCalculator';

interface LoanState {
  params: LoanParams;
  result: LoanResult;
  setCarPrice: (value: number) => void;
  setDownPayment: (value: number) => void;
  setDownPaymentPercent: (percent: number) => void;
  setLoanTermMonths: (value: number) => void;
  setAnnualRate: (value: number) => void;
  setRepaymentMethod: (method: LoanParams['repaymentMethod']) => void;
  recalculate: () => void;
}

const defaultParams: LoanParams = {
  carPrice: 200000,
  downPayment: 60000,
  loanTermMonths: 36,
  annualRate: 4.5,
  repaymentMethod: 'equal-payment',
};

export const useLoanStore = create<LoanState>((set, get) => ({
  params: defaultParams,
  result: calculateLoan(defaultParams),

  setCarPrice: (value) => {
    const params = { ...get().params, carPrice: value };
    if (params.downPayment > value) {
      params.downPayment = value;
    }
    set({ params, result: calculateLoan(params) });
  },

  setDownPayment: (value) => {
    const params = { ...get().params, downPayment: Math.min(value, get().params.carPrice) };
    set({ params, result: calculateLoan(params) });
  },

  setDownPaymentPercent: (percent) => {
    const params = {
      ...get().params,
      downPayment: Math.round(get().params.carPrice * (percent / 100)),
    };
    set({ params, result: calculateLoan(params) });
  },

  setLoanTermMonths: (value) => {
    const params = { ...get().params, loanTermMonths: value };
    set({ params, result: calculateLoan(params) });
  },

  setAnnualRate: (value) => {
    const params = { ...get().params, annualRate: value };
    set({ params, result: calculateLoan(params) });
  },

  setRepaymentMethod: (method) => {
    const params = { ...get().params, repaymentMethod: method };
    set({ params, result: calculateLoan(params) });
  },

  recalculate: () => {
    set({ result: calculateLoan(get().params) });
  },
}));
