import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Card } from "../../components/ui";

export default function ViewsChart({ data = [] }) {
  return (
    <Card padding="md">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">Channel Views</h2>
        <p className="mt-1 text-sm text-gray-400">
          Views on your latest videos, by upload date
        </p>
      </div>

      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-gray-400">
          No views data available yet.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6D4AFF" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#6D4AFF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2840" vertical={false} />
            <XAxis dataKey="date" stroke="#9CA3AF" tickLine={false} axisLine={false} />
            <YAxis stroke="#9CA3AF" tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1B1A27",
                border: "1px solid #2A2840",
                borderRadius: "8px",
                color: "#FFFFFF",
              }}
            />
            <Area
              type="monotone"
              dataKey="views"
              stroke="#6D4AFF"
              strokeWidth={3}
              fill="url(#viewsGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}