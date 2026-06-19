"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import ErrorBoundary from "@/components/ErrorBoundary";
import {
  revenueData,
  segmentData,
  forecastData,
  dashboardKpis,
} from "@/lib/data";

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  fontSize: "12px",
};

export default function AnalyticsDashboard() {
  return (
    <section id="dashboard" className="py-24 md:py-32 px-6 md:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Analytics Showcase"
          title="Interactive data dashboard"
          subtitle="Sample visualizations demonstrating revenue trends, segmentation, and forecasting capabilities."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {dashboardKpis.map((kpi, i) => (
            <ScrollReveal key={kpi.label} delay={i * 0.05}>
              <Card className="glass">
                <CardContent className="p-5">
                  <p className="text-xs text-muted-foreground mb-1">{kpi.label}</p>
                  <p className="font-display text-2xl font-bold">{kpi.value}</p>
                  <div
                    className={`flex items-center gap-1 text-xs mt-1 ${
                      kpi.positive ? "text-emerald-500" : "text-rose-500"
                    }`}
                  >
                    {kpi.positive ? (
                      <TrendingUp size={14} />
                    ) : (
                      <TrendingDown size={14} />
                    )}
                    {kpi.change}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <ScrollReveal>
            <Card className="glass">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Revenue Trends</CardTitle>
                  <Badge variant="outline" className="text-xs font-mono">
                    Monthly
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ErrorBoundary>
                  <ResponsiveContainer width="100%" height={260}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#06b6d4"
                        fill="url(#revenueGrad)"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="target"
                        stroke="#8b5cf6"
                        strokeDasharray="5 5"
                        strokeWidth={1.5}
                        dot={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ErrorBoundary>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Card className="glass">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Customer Segmentation</CardTitle>
                  <Badge variant="outline" className="text-xs font-mono">
                    By segment
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ErrorBoundary>
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie
                        data={segmentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={95}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {segmentData.map((entry) => (
                          <Cell key={entry.name} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} />
                      <Legend
                        formatter={(value) => (
                          <span className="text-xs text-muted-foreground">{value}</span>
                        )}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </ErrorBoundary>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="lg:col-span-2">
            <Card className="glass">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Sales Forecasting</CardTitle>
                  <Badge variant="outline" className="text-xs font-mono">
                    Actual vs Forecast ($K)
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ErrorBoundary>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={forecastData} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="period" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Legend />
                      <Bar dataKey="actual" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Actual" />
                      <Bar dataKey="forecast" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Forecast" opacity={0.8} />
                    </BarChart>
                  </ResponsiveContainer>
                </ErrorBoundary>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
