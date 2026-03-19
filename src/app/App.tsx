import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, ShoppingCart, Filter, Download, RefreshCw } from 'lucide-react';
import { KPICard } from './components/KPICard';
import { ChartCard } from './components/ChartCard';
import { DataTable } from './components/DataTable';

// Données mockées
const salesData = [
  { mois: 'Jan', ventes: 45000, objectif: 40000 },
  { mois: 'Fév', ventes: 52000, objectif: 45000 },
  { mois: 'Mar', ventes: 48000, objectif: 47000 },
  { mois: 'Avr', ventes: 61000, objectif: 50000 },
  { mois: 'Mai', ventes: 55000, objectif: 52000 },
  { mois: 'Juin', ventes: 67000, objectif: 55000 },
];

const categoryData = [
  { name: 'Électronique', value: 35 },
  { name: 'Vêtements', value: 25 },
  { name: 'Alimentaire', value: 20 },
  { name: 'Mobilier', value: 12 },
  { name: 'Autres', value: 8 },
];

const regionData = [
  { region: 'Nord', q1: 12000, q2: 15000, q3: 14000, q4: 18000 },
  { region: 'Sud', q1: 18000, q2: 19000, q3: 21000, q4: 23000 },
  { region: 'Est', q1: 15000, q2: 16000, q3: 17000, q4: 19000 },
  { region: 'Ouest', q1: 10000, q2: 12000, q3: 13000, q4: 15000 },
];

const tableData = [
  { produit: 'Laptop Pro X1', catégorie: 'Électronique', ventes: '€45,000', quantité: 150 },
  { produit: 'Smartphone Z5', catégorie: 'Électronique', ventes: '€38,000', quantité: 200 },
  { produit: 'Chaise Bureau', catégorie: 'Mobilier', ventes: '€12,000', quantité: 80 },
  { produit: 'T-shirt Premium', catégorie: 'Vêtements', ventes: '€8,500', quantité: 340 },
  { produit: 'Écouteurs BT', catégorie: 'Électronique', ventes: '€15,000', quantité: 450 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard Analytique</h1>
              <p className="text-sm text-gray-500 mt-1">Performance de je ne sais quoi</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter className="size-4" />
                Filtres
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <RefreshCw className="size-4" />
                Actualiser
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                <Download className="size-4" />
                Exporter
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <KPICard
            title="Chiffre d'Affaires"
            value="€328K"
            change="12.5%"
            trend="up"
            icon={DollarSign}
            color="bg-green-500"
          />
          <KPICard
            title="Clients Actifs"
            value="2,845"
            change="8.2%"
            trend="up"
            icon={Users}
            color="bg-blue-500"
          />
          <KPICard
            title="Commandes"
            value="1,220"
            change="3.1%"
            trend="down"
            icon={ShoppingCart}
            color="bg-purple-500"
          />
          <KPICard
            title="Taux de Croissance"
            value="23.5%"
            change="5.4%"
            trend="up"
            icon={TrendingUp}
            color="bg-orange-500"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ChartCard title="Ventes Mensuelles vs Objectifs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="ventes" fill="#3b82f6" name="Ventes" />
                <Bar dataKey="objectif" fill="#e5e7eb" name="Objectif" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Répartition par Catégorie">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ChartCard title="Tendance des Ventes">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorVentes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="ventes" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVentes)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Performance par Région (Trimestrielle)">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="region" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="q1" stroke="#8884d8" strokeWidth={2} name="Q1" />
                <Line type="monotone" dataKey="q2" stroke="#82ca9d" strokeWidth={2} name="Q2" />
                <Line type="monotone" dataKey="q3" stroke="#ffc658" strokeWidth={2} name="Q3" />
                <Line type="monotone" dataKey="q4" stroke="#ff7c7c" strokeWidth={2} name="Q4" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Data Table */}
        <DataTable
          title="Top 5 Produits par Ventes"
          headers={['Produit', 'Catégorie', 'Ventes', 'Quantité']}
          data={tableData}
        />
      </main>
    </div>
  );
}
