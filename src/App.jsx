import React, { useState } from 'react';
import {
  BarChart3,
  Users,
  MapPin,
  TrendingUp,
  Bell,
  Search,
  ChevronDown,
  Activity,
  CheckCircle2,
  LogOut
} from 'lucide-react';
import Login from './components/Login';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Mock Data
const CANDIDATE_DATA = {
  labels: [
    'Alex Rivera (IND)',
    'Sarah Chen (PRO)',
    'Marcus Johnson (VFP)',
    'Elena Rostova (LRP)',
    'David Kim (NPP)',
    'Maria Garcia (UPP)'
  ],
  datasets: [
    {
      label: 'Votes (Millions)',
      data: [45.2, 42.8, 12.4, 8.1, 5.3, 2.7],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)', // blue-500
        'rgba(16, 185, 129, 0.8)', // emerald-500
        'rgba(245, 158, 11, 0.8)', // amber-500
        'rgba(139, 92, 246, 0.8)', // violet-500
        'rgba(236, 72, 153, 0.8)', // pink-500
        'rgba(14, 165, 233, 0.8)', // sky-500
      ],
      borderRadius: 6,
    }
  ],
};

const VOTER_DEMOGRAPHICS = {
  labels: ['18-29', '30-44', '45-59', '60+'],
  datasets: [
    {
      data: [15, 28, 32, 25],
      backgroundColor: [
        '#3b82f6',
        '#60a5fa',
        '#93c5fd',
        '#1e3a8a',
      ],
      borderWidth: 0,
    }
  ]
};

const TURNOUT_TREND = {
  labels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'],
  datasets: [
    {
      label: 'Cumulative Turnout (%)',
      data: [12, 25, 38, 45, 52, 64, 68],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4,
    }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleExport = () => {
    alert("Downloading National Election Report (PDF)...");
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg text-white">
                <BarChart3 size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Election-<span className="text-blue-600">Monitor</span>
              </span>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search regions, candidates..."
                  className="pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 rounded-full text-sm w-64 transition-all outline-none border focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => alert("You have 3 new notifications regarding counting delays.")}
                  className="relative p-2 text-slate-500 hover:text-slate-700 transition-colors"
                >
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="relative border-l border-slate-200 pl-4">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-medium text-sm hover:ring-2 ring-blue-500 ring-offset-2 transition-all">
                      EJ
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                  </button>

                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50">
                      <div className="px-4 py-3 border-b border-slate-100">
                        <p className="text-sm font-bold text-slate-900">Eleanor Jenkins</p>
                        <p className="text-xs text-slate-500 mb-2">admin@election-monitor.gov</p>
                        <div className="space-y-1 mt-2 p-2 bg-slate-50 rounded-lg border border-slate-100">
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Role:</span>
                            <span className="font-medium text-slate-700">Chief Election Judge</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Age:</span>
                            <span className="font-medium text-slate-700">42</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Region:</span>
                            <span className="font-medium text-slate-700">District 4, HQ</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Clearance:</span>
                            <span className="font-medium text-emerald-600">Level 5 (Admin)</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setIsAuthenticated(false);
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-2 mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">National Election Dashboard</h1>
            <p className="text-slate-500 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
              Live Results &bull; Last updated: Just now
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Export Report
            </button>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm shadow-blue-600/20 text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed w-36 justify-center"
            >
              {isRefreshing ? (
                <><Activity className="w-4 h-4 animate-spin" /> Refreshing...</>
              ) : (
                'Refresh Data'
              )}
            </button>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KpiCard
            title="Total Votes Counted"
            value="108.5M"
            trend="+2.4% last hour"
            icon={<Users className="w-6 h-6 text-blue-500" />}
          />
          <KpiCard
            title="Estimated Turnout"
            value="68.2%"
            trend="Record High"
            icon={<TrendingUp className="w-6 h-6 text-emerald-500" />}
            up
          />
          <KpiCard
            title="Precincts Reporting"
            value="84.5%"
            trend="4,215 / 4,988"
            icon={<MapPin className="w-6 h-6 text-amber-500" />}
          />
          <KpiCard
            title="Irregularities Logged"
            value="142"
            trend="-15% from 2022"
            icon={<Bell className="w-6 h-6 text-rose-500" />}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Presidential Race (Main View) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold mb-6">Presidential Race Layout</h2>
              <div className="h-80 w-full">
                <Bar
                  data={CANDIDATE_DATA}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                      y: {
                        beginAtZero: true,
                        grid: { color: '#f1f5f9' },
                        border: { display: false }
                      },
                      x: {
                        grid: { display: false },
                        border: { display: false }
                      }
                    }
                  }}
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold mb-6">Turnout Timeline</h2>
              <div className="h-64 w-full">
                <Line
                  data={TURNOUT_TREND}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: '#f1f5f9' },
                        border: { display: false }
                      },
                      x: {
                        grid: { display: false },
                        border: { display: false }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">

            {/* Demographics */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold mb-6">Voter Age Demographics</h2>
              <div className="h-64 relative flex justify-center items-center">
                <Doughnut
                  data={VOTER_DEMOGRAPHICS}
                  options={{
                    cutout: '75%',
                    plugins: {
                      legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } }
                    }
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                  <span className="text-3xl font-bold text-slate-800">108M</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Total</span>
                </div>
              </div>
            </div>

            {/* Live Feed */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Live Updates</h2>
                <span className="text-xs font-medium px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full">Active</span>
              </div>
              <div className="space-y-6">
                {[
                  { time: '16:15', msg: 'Count completed in Central District', highlight: true },
                  { time: '16:08', msg: 'Turnout exceeds 2022 levels in Northern region' },
                  { time: '15:45', msg: 'Waiting on finalizing mail-in batches (District 4)' },
                  { time: '15:30', msg: 'System integrity check passed' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${item.highlight ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                      {i !== 3 && <div className="w-px h-full bg-slate-200"></div>}
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 font-medium">{item.time}</span>
                      <p className={`text-sm ${item.highlight ? 'text-slate-900 font-medium' : 'text-slate-600'}`}>
                        {item.msg}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => alert("Opening detailed system logs panel...")}
                className="w-full mt-6 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                View All Logs
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

function KpiCard({ title, value, trend, icon, up }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-50 rounded-xl">
          {icon}
        </div>
        {up !== undefined && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${up ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
      {up === undefined && (
        <span className="text-sm font-medium text-slate-500 mt-4 block">
          {trend}
        </span>
      )}
    </div>
  );
}
