import { Download, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const salesTrendData = [
  { month: 'Jan', revenue: 45000000, orders: 120 },
  { month: 'Feb', revenue: 52000000, orders: 145 },
  { month: 'Mar', revenue: 48000000, orders: 130 },
  { month: 'Apr', revenue: 61000000, orders: 165 },
  { month: 'May', revenue: 55000000, orders: 150 },
  { month: 'Jun', revenue: 67000000, orders: 180 },
];

const categoryData = [
  { name: 'Hoa Sinh Nhật', value: 35 },
  { name: 'Hoa Khai Trương', value: 25 },
  { name: 'Lan Hồ Điệp', value: 20 },
  { name: 'Hoa Tươi', value: 20 },
];

const COLORS = ['#ff4b92', '#ff85b3', '#ffc0d9', '#ffe1eb'];

export function Reports() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      notation: 'compact'
    }).format(price);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="text-muted-foreground">View detailed business analytics</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Date Range Filter */}
      <div className="bg-white rounded-xl border p-4 mb-6">
        <div className="flex items-center gap-4">
          <Calendar className="w-5 h-5 text-muted-foreground" />
          <div className="flex items-center gap-3">
            <span className="text-sm">From:</span>
            <Input type="date" className="w-48" />
            <span className="text-sm">To:</span>
            <Input type="date" className="w-48" />
            <Button className="bg-primary hover:bg-primary/90">Apply Filter</Button>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend (6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" tickFormatter={formatPrice} />
                <Tooltip formatter={(value) => formatPrice(Number(value))} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#ff4b92" strokeWidth={2} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orders Trend (6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip />
                <Legend />
                <Bar dataKey="orders" fill="#ff4b92" radius={[8, 8, 0, 0]} name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Metrics Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-accent/30 rounded-lg">
                <span>Total Revenue (6 months)</span>
                <span className="text-primary">{formatPrice(328000000)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-accent/30 rounded-lg">
                <span>Total Orders</span>
                <span className="text-primary">890</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-accent/30 rounded-lg">
                <span>Average Order Value</span>
                <span className="text-primary">{formatPrice(368539)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-accent/30 rounded-lg">
                <span>Total Customers</span>
                <span className="text-primary">245</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-accent/30 rounded-lg">
                <span>Customer Retention Rate</span>
                <span className="text-primary">67%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
