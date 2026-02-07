
import { DailyRecord, WeeklySummary, MonthlySummary, CalculationResult } from './types';

export const DAILY_INTEREST_RATE = 0.0365;

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const calculateProfit = (
  principal: number,
  years: number,
  months: number,
  days: number,
  includeWeekends: boolean,
  startDateStr: string
): CalculationResult => {
  const startDate = new Date(startDateStr);
  const totalDurationDays = (years * 365) + (months * 30) + days;
  
  const daily: DailyRecord[] = [];
  let currentBalance = principal;
  let totalProfitAcc = 0;

  for (let i = 0; i < totalDurationDays; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    
    const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 6 = Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isValidDay = includeWeekends || !isWeekend;

    const openingBalance = currentBalance;
    let dailyProfit = 0;

    if (isValidDay) {
      dailyProfit = currentBalance * DAILY_INTEREST_RATE;
      currentBalance += dailyProfit;
      totalProfitAcc += dailyProfit;
    }

    daily.push({
      date: currentDate.toISOString().split('T')[0],
      openingBalance,
      dailyProfit,
      closingBalance: currentBalance,
      dayOfWeek,
      isWeekend,
      isValidDay,
    });
  }

  // Aggregate Weekly
  const weekly: WeeklySummary[] = [];
  let currentWeekProfit = 0;
  let weekCounter = 1;
  let weekStart = daily[0]?.date;

  daily.forEach((day, index) => {
    currentWeekProfit += day.dailyProfit;
    
    // If it's the end of a 7-day period or the last day
    if ((index + 1) % 7 === 0 || index === daily.length - 1) {
      weekly.push({
        weekNumber: weekCounter++,
        startDate: weekStart,
        endDate: day.date,
        totalProfit: currentWeekProfit,
        closingBalance: day.closingBalance,
      });
      currentWeekProfit = 0;
      weekStart = daily[index + 1]?.date;
    }
  });

  // Aggregate Monthly
  const monthlyMap: Record<string, { totalProfit: number; lastClosing: number }> = {};
  daily.forEach((day) => {
    const d = new Date(day.date);
    const key = `${d.toLocaleString('default', { month: 'long' })} ${d.getFullYear()}`;
    if (!monthlyMap[key]) {
      monthlyMap[key] = { totalProfit: 0, lastClosing: 0 };
    }
    monthlyMap[key].totalProfit += day.dailyProfit;
    monthlyMap[key].lastClosing = day.closingBalance;
  });

  const monthly: MonthlySummary[] = Object.entries(monthlyMap).map(([monthYear, data]) => ({
    monthYear,
    totalProfit: data.totalProfit,
    closingBalance: data.lastClosing,
  }));

  return {
    daily,
    weekly,
    monthly,
    totalProfit: totalProfitAcc,
    finalBalance: currentBalance,
    totalDays: totalDurationDays,
  };
};
