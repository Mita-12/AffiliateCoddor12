import { ArrowUpRight, BarChart3, Eye, PieChart, DollarSign, TrendingUp, ShoppingCart, Plus, MoreHorizontal, Calendar, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { PieChart as RechartsPieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Ads() {
  const stats = [
    { title: "Total Campaigns", value: "3", change: "+5%", icon: BarChart3, color: "bg-blue-500" },
    { title: "Total Views", value: "7,210", change: "+7.2%", icon: Eye, color: "bg-green-500" },
    { title: "Total Impressions", value: "28,860", change: "+15.8%", icon: PieChart, color: "bg-purple-500" },
    { title: "Total Daily Budget", value: "$150", change: "+18.3%", icon: DollarSign, color: "bg-amber-500" },
    { title: "Total Investment", value: "$4,100", change: "+12.5%", icon: TrendingUp, color: "bg-indigo-500" },
    { title: "Total Sales", value: "415", change: "+22.4%", icon: ShoppingCart, color: "bg-pink-500" },
  ];

  // Data for the pie chart (campaign performance)
  const campaignData = [
    { name: 'Summer Sale', value: 35, color: '#4f46e5' },
    { name: 'Back to School', value: 25, color: '#ec4899' },
    { name: 'Holiday Special', value: 40, color: '#10b981' },
  ];

  // Data for the bar chart (monthly performance)
  const monthlyData = [
    { month: 'Jan', views: 1200, clicks: 400, conversions: 120 },
    { month: 'Feb', views: 1800, clicks: 600, conversions: 180 },
    { month: 'Mar', views: 1500, clicks: 500, conversions: 150 },
    { month: 'Apr', views: 2200, clicks: 700, conversions: 210 },
    { month: 'May', views: 2500, clicks: 800, conversions: 240 },
    { month: 'Jun', views: 3200, clicks: 1000, conversions: 300 },
    { month: 'Jul', views: 3800, clicks: 1200, conversions: 360 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 ml-55">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Ads Dashboard</h1>
          <p className="text-gray-600">Welcome back, here's your performance overview</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <Link to="/affiliate/camapagin">
            <button className="flex items-center px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
              Campaign
            </button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm font-medium mb-2">{stat.title}</p>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</h2>
                  <div className="flex items-center text-green-600 text-sm font-semibold">
                    <ArrowUpRight size={16} className="mr-1" /> {stat.change}
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${stat.color} bg-gradient-to-br ${stat.color.replace('500', '400')} to-${stat.color.replace('500', '600')} text-white`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Pie Chart Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Campaign Distribution</h3>
            <MoreHorizontal size={20} className="text-gray-400 cursor-pointer" />
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={campaignData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {campaignData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                <Legend />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Monthly Performance</h3>
            <div className="flex items-center space-x-2">
              <Filter size={18} className="text-gray-400 cursor-pointer" />
              <Calendar size={18} className="text-gray-400 cursor-pointer" />
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="views" fill="#4f46e5" name="Views" />
                <Bar dataKey="clicks" fill="#ec4899" name="Clicks" />
                <Bar dataKey="conversions" fill="#10b981" name="Conversions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}