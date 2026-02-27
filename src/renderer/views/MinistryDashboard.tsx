// JSX automatic runtime - no React import needed
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Icons } from '../components/Icons';

const DATA_PERFORMANCE = [
  { name: 'Malabo', pass: 88, fail: 12 },
  { name: 'Bata', pass: 82, fail: 18 },
  { name: 'Ebibeyin', pass: 75, fail: 25 },
  { name: 'Mongomo', pass: 80, fail: 20 },
  { name: 'Luba', pass: 70, fail: 30 },
  { name: 'Evinayong', pass: 68, fail: 32 },
];

const DATA_ENROLLMENT = [
  { month: 'Sep', students: 2500 },
  { month: 'Oct', students: 2700 },
  { month: 'Nov', students: 2750 },
  { month: 'Dec', students: 2780 },
];

export const MinistryDashboard = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Centros', value: '450', icon: Icons.School, color: 'text-guinea-blue', bg: 'bg-blue-50' },
          { label: 'Alumnos Activos', value: '125,320', icon: Icons.Users, color: 'text-guinea-green', bg: 'bg-green-50' },
          { label: 'Boletines Emitidos', value: '35,000', icon: Icons.Report, color: 'text-purple-600', bg: 'bg-purple-100' },
          { label: 'Alertas de Fraude', value: '0', icon: Icons.Lock, color: 'text-guinea-red', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Rendimiento por Distrito</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA_PERFORMANCE}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Legend iconType="circle" />
                <Bar dataKey="pass" name="Aprobados (%)" fill="#3E9A00" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fail" name="Suspensos (%)" fill="#E30613" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Digitalización de Matrículas</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA_ENROLLMENT}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0073CE" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0073CE" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9"/>
                <XAxis dataKey="month" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis hide/>
                <Tooltip />
                <Area type="monotone" dataKey="students" stroke="#0073CE" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};