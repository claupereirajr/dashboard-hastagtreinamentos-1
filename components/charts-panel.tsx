"use client";

import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  ComposedChart,
  Line
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Interface para as opções de dados de cada gráfico
interface ChartsPanelProps {
  data: {
    monthlyEvolution: Array<{
      month: string;
      label: string;
      revenue: number;
      cost: number;
      profit: number;
      margin: number;
      orders: number;
    }>;
    revenueByCategory: Array<{ name: string; value: number }>;
    revenueByChannel: Array<{ name: string; value: number }>;
    revenueByRegion: Array<{ name: string; value: number }>;
    topProducts: Array<{ name: string; value: number; quantity: number }>;
    revenueByPaymentForm: Array<{ name: string; value: number; count: number }>;
    topSalespeople: Array<{ name: string; value: number }>;
  };
}

// Cores premium para gráficos
const COLORS = [
  "url(#grad-blue-purple)",
  "url(#grad-emerald-cyan)",
  "url(#grad-purple-pink)",
  "url(#grad-orange-yellow)",
  "url(#grad-rose-red)",
  "#6366f1",
  "#a855f7",
  "#06b6d4"
];

const RAW_COLORS = [
  "#3b82f6", // Blue
  "#10b981", // Emerald
  "#a855f7", // Purple
  "#f59e0b", // Orange
  "#f43f5e", // Rose
  "#6366f1", // Indigo
  "#06b6d4", // Cyan
  "#ec4899"  // Pink
];

// Helper para formatar moeda em R$
const formatBRL = (value: number) => {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  });
};

// Tooltip customizada executiva
const CustomTooltip = ({ active, payload, label, suffix = "" }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0b1120]/95 border border-slate-800/80 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md space-y-1.5 min-w-[150px]">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
                <span className="text-xs text-slate-350">{entry.name}:</span>
              </div>
              <span className="text-xs font-bold text-white">
                {typeof entry.value === "number" && !suffix ? formatBRL(entry.value) : `${entry.value}${suffix}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export function ChartsPanel({ data }: ChartsPanelProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(8)].map((_, i) => (
          <Card key={i} className="bg-[#0a0f1d]/50 border border-slate-800/40 p-6 h-96 animate-pulse">
            <div className="h-6 w-1/3 bg-slate-850 rounded mb-4" />
            <div className="h-full bg-slate-850/40 rounded-xl" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* GRADIENTS SVG DEFINITIONS FOR RECHARTS GLOW AND PREMIUM FILLS */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="grad-revenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.0} />
          </linearGradient>
          <linearGradient id="grad-profit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#10b981" stopOpacity={0.0} />
          </linearGradient>
          <linearGradient id="grad-margin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.01} />
          </linearGradient>
          <linearGradient id="grad-blue-purple" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="grad-emerald-cyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>
          <linearGradient id="grad-purple-pink" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
          <linearGradient id="grad-orange-yellow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
          <linearGradient id="grad-rose-red" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
          <linearGradient id="grad-indigo-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
      </svg>

      {/* BLOCo 1: EVOLUÇÃO MENSAL & CATEGORIAS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* G1: Evolução mensal de Receita vs Lucro */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl lg:col-span-2 hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Evolução Mensal de Vendas
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Comparativo de Receita Consolidada e Lucro Líquido por mês
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data.monthlyEvolution} margin={{ left: -10, right: -5, top: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b/20" vertical={false} />
                <XAxis 
                  dataKey="label" 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `R$ ${val >= 1000000 ? (val/1000000).toFixed(1) + "M" : (val/1000).toFixed(0) + "k"}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="top" 
                  height={36} 
                  iconType="circle" 
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }}
                />
                <Area 
                  type="monotone" 
                  name="Receita" 
                  dataKey="revenue" 
                  fill="url(#grad-revenue)" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  name="Lucro" 
                  dataKey="profit" 
                  fill="url(#grad-profit)" 
                  stroke="#10b981" 
                  strokeWidth={2}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* G2: Receita por Categoria */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Distribuição por Categoria
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Receita consolidada proporcional de vendas por categoria
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4 flex flex-col justify-between">
            <div className="flex-1 h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<CustomTooltip />} />
                  <Pie
                    data={data.revenueByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {data.revenueByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Custom Labels List with indicators */}
            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 border-t border-slate-800/30 pt-3">
              {data.revenueByCategory.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-1.5 truncate">
                  <span 
                    className="w-2.5 h-2.5 rounded-full shrink-0" 
                    style={{ backgroundColor: RAW_COLORS[index % RAW_COLORS.length] }} 
                  />
                  <span className="truncate">{entry.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* BLOCO 2: CANAL DE VENDA & REGIÕES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* G3: Receita por Canal de Venda */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Desempenho por Canal de Venda
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Faturamento bruto comparado por canais físicos e digitais
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.revenueByChannel} margin={{ left: -10, right: 10, top: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b/20" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={9} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `R$ ${(val/1000000).toFixed(0)}M`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="value" 
                  name="Receita"
                  fill="url(#grad-blue-purple)" 
                  radius={[6, 6, 0, 0]} 
                  maxBarSize={45}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* G4: Receita por Região */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Desempenho por Região Geográfica
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Ranking de faturamento bruto por região do Brasil
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                layout="vertical" 
                data={data.revenueByRegion} 
                margin={{ left: 10, right: 20, top: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b/20" horizontal={false} />
                <XAxis 
                  type="number" 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `R$ ${(val/1000000).toFixed(0)}M`}
                />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="value" 
                  name="Receita"
                  fill="url(#grad-emerald-cyan)" 
                  radius={[0, 6, 6, 0]} 
                  maxBarSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* BLOCO 3: TOP PRODUTOS & HISTÓRICO DE MARGEM */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* G5: Top 10 Produtos */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl lg:col-span-2 hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Top 10 Produtos Mais Vendidos
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Ranking dos dez produtos de eletrônicos com maior faturamento
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                layout="vertical" 
                data={data.topProducts} 
                margin={{ left: 50, right: 20, top: 5, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b/20" horizontal={false} />
                <XAxis 
                  type="number" 
                  stroke="#64748b" 
                  fontSize={9} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `R$ ${(val/1000000).toFixed(1)}M`}
                />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="#e2e8f0" 
                  fontSize={9} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="value" 
                  name="Faturamento"
                  fill="url(#grad-indigo-blue)" 
                  radius={[0, 4, 4, 0]} 
                  maxBarSize={16}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* G6: Evolução da Margem de Lucro */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Evolução da Margem de Lucro
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Rentabilidade histórica acumulada do período
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.monthlyEvolution} margin={{ left: -15, right: 5, top: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b/20" vertical={false} />
                <XAxis 
                  dataKey="label" 
                  stroke="#64748b" 
                  fontSize={9} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `${val}%`}
                  domain={[10, 25]}
                />
                <Tooltip content={<CustomTooltip suffix="%" />} />
                <Area 
                  type="monotone" 
                  name="Margem" 
                  dataKey="margin" 
                  fill="url(#grad-margin)" 
                  stroke="#a855f7" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* BLOCO 4: FORMA DE PAGAMENTO & RANKING VENDEDORES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* G7: Vendas por Forma de Pagamento */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Faturamento por Método de Pagamento
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Proporção de receita líquida agrupada por meio de transação
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4 flex flex-col justify-between">
            <div className="flex-1 h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<CustomTooltip />} />
                  <Pie
                    data={data.revenueByPaymentForm}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {data.revenueByPaymentForm.map((entry, index) => (
                      <Cell key={`cell-pay-${index}`} fill={COLORS[(index + 3) % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="grid grid-cols-4 gap-1 text-[10px] text-slate-400 border-t border-slate-800/30 pt-3">
              {data.revenueByPaymentForm.map((entry, index) => (
                <div key={entry.name} className="flex flex-col items-center text-center">
                  <div className="flex items-center gap-1">
                    <span 
                      className="w-2 h-2 rounded-full shrink-0" 
                      style={{ backgroundColor: RAW_COLORS[(index + 3) % RAW_COLORS.length] }} 
                    />
                    <span className="font-semibold text-slate-200 text-[10px] truncate max-w-[80px]">{entry.name}</span>
                  </div>
                  <span className="text-[9px] text-slate-500">{formatBRL(entry.value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* G8: Ranking de Vendedores (top 5) */}
        <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl hover:border-slate-800/70 transition-all duration-350 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Top 5 Vendedores
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Ranking de faturamento bruto dos cinco melhores representantes comerciais
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4 flex flex-col justify-center space-y-4">
            {data.topSalespeople.map((salesperson, idx) => {
              const maxValue = data.topSalespeople[0].value;
              const pct = (salesperson.value / maxValue) * 100;
              const placeGradients = [
                "from-yellow-500 to-amber-600",
                "from-slate-350 to-slate-500",
                "from-amber-600 to-amber-800",
                "from-slate-600 to-slate-850",
                "from-slate-700 to-slate-900"
              ];
              const initials = salesperson.name.split(" ").map(n => n[0]).join("").substring(0, 2);

              return (
                <div key={salesperson.name} className="flex items-center gap-4">
                  {/* Posição com avatar de iniciais */}
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-xs text-slate-300">
                      {initials}
                    </div>
                    <span className={cn(
                      "absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shadow-sm border border-slate-900",
                      idx === 0 && "bg-amber-500",
                      idx === 1 && "bg-slate-400",
                      idx === 2 && "bg-amber-700",
                      idx >= 3 && "bg-slate-700"
                    )}>
                      {idx + 1}
                    </span>
                  </div>

                  {/* Detalhes da barra de progresso */}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">{salesperson.name}</span>
                      <span className="font-bold text-slate-300">{formatBRL(salesperson.value)}</span>
                    </div>
                    {/* Barra translúcida */}
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900/60">
                      <div 
                        className={cn("h-full rounded-full bg-gradient-to-r", placeGradients[idx])} 
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
