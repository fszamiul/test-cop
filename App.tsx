
import React, { useState, useMemo, useEffect } from 'react';
import { 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  RefreshCcw, 
  ChevronRight,
  BarChart3,
  Table as TableIcon,
  LayoutDashboard,
  ExternalLink,
  UserPlus,
  MessageCircle,
  ShieldCheck,
  Zap,
  Lock,
  Star
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { calculateProfit, formatCurrency, DAILY_INTEREST_RATE } from './utils';
import { CalculationResult } from './types';

const App: React.FC = () => {
  // Input States
  const [principal, setPrincipal] = useState<number>(1000);
  const [years, setYears] = useState<number>(0);
  const [months, setMonths] = useState<number>(0);
  const [days, setDays] = useState<number>(30);
  const [includeWeekends, setIncludeWeekends] = useState<boolean>(true);
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  
  // View States
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'daily' | 'weekly' | 'monthly'>('dashboard');

  const handleCalculate = () => {
    const data = calculateProfit(
      principal,
      years,
      months,
      days,
      includeWeekends,
      startDate
    );
    setResult(data);
  };

  // Initial Calculation
  useEffect(() => {
    handleCalculate();
  }, []);

  const chartData = useMemo(() => {
    if (!result) return [];
    return result.daily.map(d => ({
      name: d.date,
      balance: d.closingBalance,
      profit: d.dailyProfit
    }));
  }, [result]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 selection:bg-[#FFB800] selection:text-black">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Professional SVG Logo recreates the provided image */}
            <div className="w-12 h-12 bg-black border-2 border-[#FFB800] rounded-full flex items-center justify-center shadow-lg shadow-[#FFB800]/20 overflow-hidden group transition-transform hover:scale-110">
               <svg viewBox="0 0 100 100" className="w-9 h-9">
                  <path d="M75 25 A 35 35 0 1 0 75 75" fill="none" stroke="#FFB800" strokeWidth="10" strokeLinecap="round" />
                  <text x="48" y="56" textAnchor="middle" fill="#FFB800" fontSize="22" fontWeight="900" fontFamily="Inter">AI</text>
                  <path d="M62 48 H 92 V 58 H 82 V 85 H 72 V 58 H 62 Z" fill="#FFB800" />
               </svg>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-white leading-none">AICOTPS</h1>
              <p className="text-[10px] text-[#FFB800] font-bold uppercase tracking-[0.2em] opacity-80">Compounding calculator</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-3 text-slate-400 text-xs font-bold uppercase tracking-widest bg-slate-950/50 px-4 py-2 rounded-full border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-[#FFB800]" />
            <span>Z H K Team Authorized</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Enhanced Hero Section to Impress Users */}
        <section className="mb-12 relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-[2.5rem] p-8 sm:p-12 shadow-2xl">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#FFB800]/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-green-600/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-[#FFB800]/10 border border-[#FFB800]/20 text-[#FFB800] px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest">
              <Star className="w-3 h-3 fill-[#FFB800]" />
              <span>Premium Z H K Strategy</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                Welcome to <span className="text-[#FFB800]">Z H K Team</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg font-medium leading-relaxed">
                Co-Leader of <span className="text-white font-bold">Official AICOTPS Bangladesh Group</span>. Join the most elite community to maximize your daily 3.65% compounding profits with our proven system.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-5 w-full justify-center">
              <a 
                href="https://example.com/ref" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#FFB800] hover:bg-[#FFD154] text-black px-10 py-4.5 rounded-2xl font-black transition-all flex items-center justify-center shadow-xl shadow-[#FFB800]/20 active:scale-95 group"
              >
                <Zap className="w-5 h-5 mr-2 fill-black" />
                CREATE AICOTPS ACCOUNT
              </a>
              <a 
                href="https://t.me/your_private_group" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-10 py-4.5 rounded-2xl font-bold transition-all flex items-center justify-center border border-slate-700 shadow-xl active:scale-95 group"
              >
                <MessageCircle className="w-5 h-5 mr-2 text-[#FFB800] group-hover:scale-110 transition-transform" />
                Join Private Group Hidden Updates
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl pt-8 border-t border-slate-800/50">
                <div className="flex flex-col items-center">
                    <span className="text-xl font-bold text-white">24/7</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Support</span>
                </div>
                <div className="flex flex-col items-center border-l border-slate-800/50">
                    <span className="text-xl font-bold text-white">3.65%</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Daily ROI</span>
                </div>
                <div className="flex flex-col items-center border-l border-slate-800/50">
                    <span className="text-xl font-bold text-white">100%</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Automated</span>
                </div>
                <div className="flex flex-col items-center border-l border-slate-800/50">
                    <span className="text-xl font-bold text-white">Elite</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Community</span>
                </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Inputs Section */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <h2 className="text-lg font-bold mb-8 flex items-center text-white">
                <div className="w-8 h-8 rounded-lg bg-[#FFB800]/10 flex items-center justify-center mr-3">
                    <LayoutDashboard className="w-4 h-4 text-[#FFB800]" />
                </div>
                Investment Settings
              </h2>
              
              <div className="space-y-6">
                {/* Principal */}
                <div className="group">
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest group-focus-within:text-[#FFB800] transition-colors">Starting Capital (USD)</label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#FFB800] font-black text-xl">$</span>
                    <input 
                      type="number" 
                      value={principal}
                      onChange={(e) => setPrincipal(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-5 focus:ring-4 focus:ring-[#FFB800]/10 focus:border-[#FFB800] outline-none transition-all font-black text-2xl text-white placeholder-slate-700"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                {/* Interest Rate (Fixed) */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">Daily Profit Rate</label>
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl py-4 px-5 text-slate-300 flex justify-between items-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    <span className="font-mono text-xl font-bold">{(DAILY_INTEREST_RATE * 100).toFixed(2)}%</span>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-3 py-1 rounded-full uppercase font-black tracking-widest border border-slate-700">Locked</span>
                  </div>
                </div>

                {/* Time Period */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">Duration</label>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <input 
                        type="number" 
                        value={years} 
                        onChange={(e) => setYears(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-3 focus:ring-2 focus:ring-[#FFB800]/50 outline-none transition-all text-center font-bold text-lg"
                      />
                      <span className="text-[10px] text-slate-600 uppercase font-black tracking-widest block text-center">Yrs</span>
                    </div>
                    <div className="space-y-1.5">
                      <input 
                        type="number" 
                        value={months} 
                        onChange={(e) => setMonths(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-3 focus:ring-2 focus:ring-[#FFB800]/50 outline-none transition-all text-center font-bold text-lg"
                      />
                      <span className="text-[10px] text-slate-600 uppercase font-black tracking-widest block text-center">Mths</span>
                    </div>
                    <div className="space-y-1.5">
                      <input 
                        type="number" 
                        value={days} 
                        onChange={(e) => setDays(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-3 focus:ring-2 focus:ring-[#FFB800]/50 outline-none transition-all text-center font-bold text-lg"
                      />
                      <span className="text-[10px] text-slate-600 uppercase font-black tracking-widest block text-center">Days</span>
                    </div>
                  </div>
                </div>

                {/* Start Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">Simulation Start</label>
                  <div className="relative">
                    <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5" />
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-14 pr-5 focus:ring-2 focus:ring-[#FFB800]/50 outline-none transition-all font-bold text-white"
                    />
                  </div>
                </div>

                {/* Weekend Toggle */}
                <div className="flex items-center justify-between p-5 bg-slate-950 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer" onClick={() => setIncludeWeekends(!includeWeekends)}>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white">Include Weekends</span>
                    <span className="text-[10px] text-slate-600 uppercase font-black tracking-widest">Sat & Sun Profits</span>
                  </div>
                  <button 
                    className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none shadow-inner ${includeWeekends ? 'bg-green-600' : 'bg-slate-800'}`}
                  >
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-transform ${includeWeekends ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>

                {/* Calculate Button */}
                <button 
                  onClick={handleCalculate}
                  className="w-full bg-white hover:bg-slate-100 text-black font-black py-5 rounded-2xl shadow-xl flex items-center justify-center space-x-3 transition-all active:scale-[0.97] group"
                >
                  <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                  <span className="tracking-widest uppercase">Update Calculation</span>
                </button>
              </div>
            </div>

            {/* Impressive Summary Card */}
            {result && (
              <div className="bg-gradient-to-br from-[#FFB800] to-[#E5A600] rounded-[2rem] p-8 shadow-2xl shadow-[#FFB800]/10 relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl pointer-events-none group-hover:bg-white/30 transition-colors"></div>
                <div className="relative z-10 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black text-black uppercase tracking-[0.2em] opacity-60">Estimated Total</h3>
                    <TrendingUp className="text-black w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <p className="text-4xl font-black text-black tracking-tighter leading-none">{formatCurrency(result.finalBalance)}</p>
                    <div className="mt-3 flex items-center space-x-2">
                        <span className="bg-black/10 px-2 py-0.5 rounded text-[10px] font-black text-black uppercase">Net Profit</span>
                        <p className="text-sm text-black font-black flex items-center">
                          + {formatCurrency(result.totalProfit)}
                        </p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-black/10 flex justify-between text-[10px] text-black uppercase font-black tracking-widest">
                    <span>Active Period</span>
                    <span>{result.totalDays} Compound Days</span>
                  </div>
                </div>
              </div>
            )}
          </aside>

          {/* Results Section */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Nav Tabs */}
            <div className="flex bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-lg">
              {[
                { id: 'dashboard', label: 'Overview', icon: BarChart3 },
                { id: 'daily', label: 'Daily', icon: TableIcon },
                { id: 'weekly', label: 'Weekly', icon: TableIcon },
                { id: 'monthly', label: 'Monthly', icon: TableIcon },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 flex items-center justify-center py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeTab === tab.id 
                    ? 'bg-white text-black shadow-xl scale-105' 
                    : 'text-slate-500 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <tab.icon className={`w-4 h-4 mr-2 ${activeTab === tab.id ? 'text-black' : 'text-slate-600'}`} />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl min-h-[550px] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Lock className="w-24 h-24 text-white" />
              </div>

              {/* Dashboard Content */}
              {activeTab === 'dashboard' && result && (
                <div className="space-y-10">
                  <div className="h-[400px] w-full">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Exponential Growth Curve</h3>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Balance Progression</span>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FFB800" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#FFB800" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis 
                          dataKey="name" 
                          stroke="#475569" 
                          fontSize={11} 
                          tickFormatter={(val) => new Date(val).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          minTickGap={50}
                        />
                        <YAxis 
                          stroke="#475569" 
                          fontSize={11} 
                          tickFormatter={(val) => `$${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '16px', padding: '12px' }}
                          labelStyle={{ color: '#94a3b8', fontSize: '12px', fontWeight: '800', marginBottom: '8px' }}
                          itemStyle={{ color: '#FFB800', fontSize: '14px', fontWeight: '900' }}
                          formatter={(value: number) => [formatCurrency(value), 'Balance']}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="balance" 
                          stroke="#FFB800" 
                          fillOpacity={1} 
                          fill="url(#colorBalance)" 
                          strokeWidth={4}
                          animationDuration={2000}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-inner group hover:border-[#FFB800]/30 transition-all">
                      <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.15em] mb-2">Total ROI</p>
                      <p className="text-2xl font-black text-green-500 group-hover:scale-105 transition-transform origin-left">
                        {((result.totalProfit / principal) * 100).toFixed(2)}%
                      </p>
                    </div>
                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-inner group hover:border-[#FFB800]/30 transition-all">
                      <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.15em] mb-2">Daily Average</p>
                      <p className="text-2xl font-black text-white group-hover:scale-105 transition-transform origin-left">
                        {formatCurrency(result.totalProfit / result.totalDays)}
                      </p>
                    </div>
                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-inner group hover:border-[#FFB800]/30 transition-all">
                      <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.15em] mb-2">Asset Growth</p>
                      <p className="text-2xl font-black text-white group-hover:scale-105 transition-transform origin-left">
                        {(result.finalBalance / principal).toFixed(2)}<span className="text-[#FFB800]">x</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Table views with updated premium look */}
              {activeTab === 'daily' && result && (
                <div className="overflow-x-auto relative rounded-2xl">
                  <table className="w-full text-sm text-left">
                    <thead className="text-[10px] text-slate-500 uppercase font-black tracking-widest border-b border-slate-800">
                      <tr>
                        <th className="px-6 py-4">Timeline</th>
                        <th className="px-6 py-4">Opening</th>
                        <th className="px-6 py-4">Profit (3.65%)</th>
                        <th className="px-6 py-4 text-right">Closing Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {result.daily.map((day, idx) => (
                        <tr key={idx} className={`hover:bg-slate-800/40 transition-all ${!day.isValidDay ? 'opacity-20 grayscale pointer-events-none' : 'group'}`}>
                          <td className="px-6 py-4 font-bold text-slate-300">
                            {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            {!day.isValidDay && <span className="ml-2 text-[8px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">WEEKEND</span>}
                          </td>
                          <td className="px-6 py-4 text-slate-500 group-hover:text-slate-300">{formatCurrency(day.openingBalance)}</td>
                          <td className="px-6 py-4 text-green-500 font-bold">+{formatCurrency(day.dailyProfit)}</td>
                          <td className="px-6 py-4 text-right font-black text-white">{formatCurrency(day.closingBalance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'weekly' && result && (
                <div className="overflow-x-auto relative rounded-2xl">
                  <table className="w-full text-sm text-left">
                    <thead className="text-[10px] text-slate-500 uppercase font-black tracking-widest border-b border-slate-800">
                      <tr>
                        <th className="px-6 py-4">Week Index</th>
                        <th className="px-6 py-4">Interval</th>
                        <th className="px-6 py-4">Weekly Accrued</th>
                        <th className="px-6 py-4 text-right">Closing Bal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {result.weekly.map((week, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40 transition-all group">
                          <td className="px-6 py-4 font-black text-white">W{week.weekNumber}</td>
                          <td className="px-6 py-4 text-slate-500 group-hover:text-slate-300 font-medium">
                            {new Date(week.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(week.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </td>
                          <td className="px-6 py-4 text-green-500 font-black">+{formatCurrency(week.totalProfit)}</td>
                          <td className="px-6 py-4 text-right font-black text-white">{formatCurrency(week.closingBalance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'monthly' && result && (
                <div className="overflow-x-auto relative rounded-2xl">
                  <table className="w-full text-sm text-left">
                    <thead className="text-[10px] text-slate-500 uppercase font-black tracking-widest border-b border-slate-800">
                      <tr>
                        <th className="px-6 py-4">Month / Year</th>
                        <th className="px-6 py-4">Monthly Accrued</th>
                        <th className="px-6 py-4 text-right">Closing Bal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {result.monthly.map((month, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40 transition-all group">
                          <td className="px-6 py-4 font-black text-white text-lg">{month.monthYear}</td>
                          <td className="px-6 py-4 text-green-500 font-black">+{formatCurrency(month.totalProfit)}</td>
                          <td className="px-6 py-4 text-right font-black text-white text-lg">{formatCurrency(month.closingBalance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Premium Footer */}
      <footer className="mt-16 text-center px-4 space-y-6">
        <div className="flex justify-center items-center space-x-6">
            <div className="flex items-center space-x-2 grayscale opacity-50">
               <svg viewBox="0 0 100 100" className="w-5 h-5">
                  <path d="M75 25 A 35 35 0 1 0 75 75" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round" />
                  <path d="M62 48 H 92 V 58 H 82 V 85 H 72 V 58 H 62 Z" fill="white" />
               </svg>
               <span className="text-[10px] font-black uppercase tracking-widest text-white">AICOTPS</span>
            </div>
            <div className="h-4 w-px bg-slate-800"></div>
            <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Z H K CO-LEADER</span>
        </div>
        
        <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest max-w-xl mx-auto leading-relaxed">
          © {new Date().getFullYear()} AICOTPS Z H K Team. Built specifically for the high-growth Bangladesh investment community. All calculations follow standard 100% daily compounding protocols.
        </p>

        <div className="flex justify-center items-center space-x-8 text-[10px] font-black uppercase tracking-widest">
            <span className="flex items-center text-green-600"><ShieldCheck className="w-3 h-3 mr-1.5" /> SECURE ALGORITHM</span>
            <span className="flex items-center text-[#FFB800]"><Star className="w-3 h-3 mr-1.5 fill-[#FFB800]" /> EXCLUSIVE TOOL</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
