
export interface DailyRecord {
  date: string;
  openingBalance: number;
  dailyProfit: number;
  closingBalance: number;
  dayOfWeek: number;
  isWeekend: boolean;
  isValidDay: boolean;
}

export interface WeeklySummary {
  weekNumber: number;
  startDate: string;
  endDate: string;
  totalProfit: number;
  closingBalance: number;
}

export interface MonthlySummary {
  monthYear: string;
  totalProfit: number;
  closingBalance: number;
}

export interface CalculationResult {
  daily: DailyRecord[];
  weekly: WeeklySummary[];
  monthly: MonthlySummary[];
  totalProfit: number;
  finalBalance: number;
  totalDays: number;
}
