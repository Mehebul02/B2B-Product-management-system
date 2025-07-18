"use client"

interface StatCardProps {
  title: string
  value: string
  subtitle: string
}

function StatCard({ title, value, subtitle }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 flex-1">
      <h3 className="text-sm font-medium font-roboto text-gray-600 mb-2">{title}</h3>
      <div className="text-3xl font-bold text-gray-900 font-roboto mb-1">{value}</div>
      <p className="text-sm text-gray-500 font-roboto">{subtitle}</p>
    </div>
  )
}

export default function StatsCards() {
  const stats = [
    {
      title: "Total Order Requests",
      value: "12,345",
      subtitle: "Last 1 month",
    },
    {
      title: "Total Brands",
      value: "88%",
      subtitle: "1 month sales",
    },
    {
      title: "Total Supplier",
      value: "25",
      subtitle: "1 month sales",
    },
  ]

  return (
    <div className=" p-2">
      <div className="flex gap-6 max-w-8xl">
        {stats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} subtitle={stat.subtitle} />
        ))}
      </div>
    </div>
  )
}
