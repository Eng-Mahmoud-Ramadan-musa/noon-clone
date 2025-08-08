'use client'

import AdminLayout from './AdminLayout'
import { Card, CardContent } from '@/app/components/ui/card'
import { Users, Package, ShoppingCart, DollarSign } from 'lucide-react'
import SalesChart from '../../components/charts/SalesChart'

export default function AdminHomePage() {
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Dashboard Overview</h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <OverviewCard title="Total Users" icon={<Users />} value="2,430" />
        <OverviewCard title="Total Products" icon={<Package />} value="1,245" />
        <OverviewCard title="Orders" icon={<ShoppingCart />} value="830" />
        <OverviewCard title="Revenue" icon={<DollarSign />} value="$45,230" />
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SalesChart />
      </div>
    </AdminLayout>
  )
}

interface OverviewCardProps {
  title: string
  value: string
  icon: React.ReactNode
}

function OverviewCard({ title, value, icon }: OverviewCardProps) {
  return (
    <Card className="bg-white shadow hover:shadow-md">
      <CardContent className="p-4 flex items-center gap-4">
        <div className="p-3 bg-gray-100 rounded-lg">{icon}</div>
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-xl font-semibold text-gray-800">{value}</p>
        </div>
      </CardContent>
    </Card>

  )
}
