
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import IndonesiaMap from '../components/maps/IndonesiaMap';

const StatCard: React.FC<{ title: string; value: string; change?: string; changeType?: 'increase' | 'decrease' }> = ({ title, value, change, changeType }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
    <p className="text-3xl font-semibold text-gray-800 mt-2">{value}</p>
    {change && (
      <p className={`text-sm mt-2 ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
        {change}
      </p>
    )}
  </div>
);

const usersData = [
  { name: 'Jan', users: 400 }, { name: 'Feb', users: 300 },
  { name: 'Mar', users: 500 }, { name: 'Apr', users: 450 },
  { name: 'May', users: 600 }, { name: 'Jun', users: 800 },
];

const submissionData = [{ name: 'Verified', value: 400 }, { name: 'Pending', value: 150 }];
const COLORS = ['#FFCC00', '#E5E7EB'];

const soilData = [
  { subject: 'Sand', A: 120, fullMark: 150 },
  { subject: 'Silt', A: 98, fullMark: 150 },
  { subject: 'Clay', A: 86, fullMark: 150 },
  { subject: 'Organic', A: 99, fullMark: 150 },
  { subject: 'Minerals', A: 85, fullMark: 150 },
];

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top Row: Map and Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Peta Lokasi Kebun</h3>
          <div className="h-96 w-full bg-gray-200 rounded-md overflow-hidden relative">
            <IndonesiaMap />
            <div className="absolute top-2 right-2 bg-white/70 p-2 rounded-md text-xs">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary border border-secondary"></div> Lokasi Kebun</div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <StatCard title="Total Users" value="1,250" change="+12% this month" changeType="increase" />
          <StatCard title="Total Kebun" value="340" change="+5 this month" changeType="increase" />
          <StatCard title="Total Sales (YTD)" value="Rp 1.2M" change="-2% this month" changeType="decrease" />
        </div>
      </div>
      
      {/* Second Row: User Chart and Submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={usersData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="#FFCC00" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Data Submissions</h3>
          <div className="flex-grow flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={submissionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                  {submissionData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Verified (400)</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-gray-200"></div> Pending (150)</div>
          </div>
        </div>
      </div>

      {/* Third Row: E-Learning and Soil Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <StatCard title="Total E-Learning Users" value="850" />
          <StatCard title="Quiz Average Score" value="88%" />
        </div>
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Soil Analysis Average</h3>
           <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={soilData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis />
              <Radar name="Composition" dataKey="A" stroke="#FFCC00" fill="#FFCC00" fillOpacity={0.6} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
