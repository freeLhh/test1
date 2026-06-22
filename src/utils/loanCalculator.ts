export interface LoanParams {
  carPrice: number;
  downPayment: number;
  loanTermMonths: number;
  annualRate: number;
  repaymentMethod: 'equal-payment' | 'equal-principal';
}

export interface MonthlyPayment {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remainingPrincipal: number;
}

export interface LoanResult {
  loanPrincipal: number;
  monthlyPayment: number;
  lastMonthlyPayment: number;
  totalInterest: number;
  totalPayment: number;
  schedule: MonthlyPayment[];
}

function round(num: number, decimals = 2): number {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function calculateEqualPayment(
  principal: number,
  months: number,
  annualRate: number
): Omit<LoanResult, 'loanPrincipal'> {
  const monthlyRate = annualRate / 100 / 12;

  if (monthlyRate === 0) {
    const monthlyPayment = round(principal / months);
    const schedule: MonthlyPayment[] = [];
    let remaining = principal;

    for (let i = 1; i <= months; i++) {
      const principalPart = i === months ? remaining : round(principal / months);
      remaining = round(remaining - principalPart);
      schedule.push({
        month: i,
        payment: principalPart,
        principal: principalPart,
        interest: 0,
        remainingPrincipal: remaining,
      });
    }

    return {
      monthlyPayment,
      lastMonthlyPayment: monthlyPayment,
      totalInterest: 0,
      totalPayment: principal,
      schedule,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyPayment = round((principal * monthlyRate * factor) / (factor - 1));

  const schedule: MonthlyPayment[] = [];
  let remaining = principal;
  let totalInterest = 0;

  for (let i = 1; i <= months; i++) {
    const interest = round(remaining * monthlyRate);
    let principalPart = round(monthlyPayment - interest);

    if (i === months) {
      principalPart = remaining;
    }

    const payment = round(principalPart + interest);
    remaining = round(remaining - principalPart);
    totalInterest = round(totalInterest + interest);

    schedule.push({
      month: i,
      payment,
      principal: principalPart,
      interest,
      remainingPrincipal: Math.max(0, remaining),
    });
  }

  return {
    monthlyPayment,
    lastMonthlyPayment: monthlyPayment,
    totalInterest,
    totalPayment: round(principal + totalInterest),
    schedule,
  };
}

export function calculateEqualPrincipal(
  principal: number,
  months: number,
  annualRate: number
): Omit<LoanResult, 'loanPrincipal'> {
  const monthlyRate = annualRate / 100 / 12;
  const monthlyPrincipal = round(principal / months);

  const schedule: MonthlyPayment[] = [];
  let remaining = principal;
  let totalInterest = 0;

  for (let i = 1; i <= months; i++) {
    const interest = round(remaining * monthlyRate);
    let principalPart = monthlyPrincipal;

    if (i === months) {
      principalPart = remaining;
    }

    const payment = round(principalPart + interest);
    remaining = round(remaining - principalPart);
    totalInterest = round(totalInterest + interest);

    schedule.push({
      month: i,
      payment,
      principal: principalPart,
      interest,
      remainingPrincipal: Math.max(0, remaining),
    });
  }

  return {
    monthlyPayment: schedule[0]?.payment ?? 0,
    lastMonthlyPayment: schedule[schedule.length - 1]?.payment ?? 0,
    totalInterest,
    totalPayment: round(principal + totalInterest),
    schedule,
  };
}

export function calculateLoan(params: LoanParams): LoanResult {
  const { carPrice, downPayment, loanTermMonths, annualRate, repaymentMethod } = params;

  const loanPrincipal = Math.max(0, round(carPrice - downPayment));

  if (loanPrincipal === 0 || loanTermMonths === 0) {
    return {
      loanPrincipal: 0,
      monthlyPayment: 0,
      lastMonthlyPayment: 0,
      totalInterest: 0,
      totalPayment: 0,
      schedule: [],
    };
  }

  const result =
    repaymentMethod === 'equal-payment'
      ? calculateEqualPayment(loanPrincipal, loanTermMonths, annualRate)
      : calculateEqualPrincipal(loanPrincipal, loanTermMonths, annualRate);

  return {
    loanPrincipal,
    ...result,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
