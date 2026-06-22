## 1. 架构设计

```mermaid
flowchart TB
    A["浏览器前端"] --> B["React 18 + TypeScript"]
    B --> C["UI 组件层 (Tailwind CSS)"]
    B --> D["业务逻辑层 (计算工具函数)"]
    B --> E["状态管理层 (Zustand)"]
    C --> F["输入组件"]
    C --> G["结果展示组件"]
    C --> H["还款计划表组件"]
    D --> I["等额本息计算"]
    D --> J["等额本金计算"]
```

## 2. 技术描述

- 前端：React@18 + TypeScript + Vite
- 样式：Tailwind CSS@3
- 状态管理：Zustand
- 图标：lucide-react
- 无后端服务，纯前端计算

## 3. 目录结构

```
src/
├── components/
│   ├── LoanForm.tsx        # 贷款参数输入组件
│   ├── ResultCard.tsx      # 结果卡片组件
│   ├── PaymentTable.tsx    # 还款计划表组件
│   └── NumberFlow.tsx      # 数字动画组件
├── utils/
│   └── loanCalculator.ts   # 贷款计算核心函数
├── store/
│   └── loanStore.ts        # Zustand 状态管理
├── pages/
│   └── Home.tsx            # 主页
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 核心数据结构

```typescript
interface LoanParams {
  carPrice: number;          // 车辆总价
  downPayment: number;       // 首付金额
  downPaymentPercent: number;// 首付比例
  loanTermMonths: number;    // 贷款期限(月)
  annualRate: number;        // 年利率(%)
  repaymentMethod: 'equal-payment' | 'equal-principal';
}

interface MonthlyPayment {
  month: number;             // 期数
  payment: number;           // 月供
  principal: number;         // 本金
  interest: number;          // 利息
  remainingPrincipal: number;// 剩余本金
}

interface LoanResult {
  loanPrincipal: number;     // 贷款本金
  monthlyPayment: number;    // 月供(等额本息)或首月月供(等额本金)
  lastMonthlyPayment: number;// 末月月供(等额本金)
  totalInterest: number;     // 总利息
  totalPayment: number;      // 还款总额
  schedule: MonthlyPayment[];// 还款计划
}
```
