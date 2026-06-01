"use client";

import React from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Percent, 
  ShoppingBag, 
  Wallet,
  PiggyBank
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ElementType;
  isCurrency?: boolean;
  isPercentage?: boolean;
  glowColor?: "blue" | "emerald" | "purple" | "indigo" | "rose";
}

function KPICard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  isCurrency = false, 
  isPercentage = false,
  glowColor = "blue"
}: KPICardProps) {
  
  const isPositive = change > 0;
  const isNegative = change < 0;
  
  // Formatação do valor principal
  let formattedValue = value;
  if (isCurrency && typeof value === "number") {
    formattedValue = value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0
    });
  } else if (isPercentage && typeof value === "number") {
    formattedValue = `${value.toFixed(2)}%`;
  } else if (typeof value === "number") {
    formattedValue = value.toLocaleString("pt-BR");
  }

  // Formatação da variação
  const formattedChange = change === 0 
    ? "0.0%" 
    : `${isPositive ? "+" : ""}${change.toFixed(1)}%`;

  // Estilização semântica de cores de variação
  const badgeClass = cn(
    "flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full transition-all duration-300",
    isPositive && "bg-emerald-950/45 text-emerald-400 border border-emerald-500/20",
    isNegative && "bg-rose-950/45 text-rose-400 border border-rose-500/20",
    change === 0 && "bg-slate-900/60 text-slate-400 border border-slate-800/30"
  );

  const glowStyles = {
    blue: "group-hover:border-blue-500/30 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]",
    emerald: "group-hover:border-emerald-500/30 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.12)]",
    purple: "group-hover:border-purple-500/30 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.12)]",
    indigo: "group-hover:border-indigo-500/30 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.12)]",
    rose: "group-hover:border-rose-500/30 group-hover:shadow-[0_0_20px_rgba(244,63,94,0.12)]"
  };

  const iconGlowStyles = {
    blue: "bg-blue-600/10 text-blue-400 border-blue-500/10",
    emerald: "bg-emerald-600/10 text-emerald-400 border-emerald-500/10",
    purple: "bg-purple-600/10 text-purple-400 border-purple-500/10",
    indigo: "bg-indigo-600/10 text-indigo-400 border-indigo-500/10",
    rose: "bg-rose-600/10 text-rose-400 border-rose-500/10"
  };

  return (
    <Card className={cn(
      "bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 select-none group",
      glowStyles[glowColor]
    )}>
      <CardContent className="p-6 space-y-4">
        {/* Topo do Card */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-350 transition-colors uppercase tracking-wider">
            {title}
          </span>
          <div className={cn(
            "w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300",
            iconGlowStyles[glowColor]
          )}>
            <Icon className="w-4.5 h-4.5" />
          </div>
        </div>

        {/* Valor Principal */}
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-sans bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            {formattedValue}
          </h2>
        </div>

        {/* Footer com Variação */}
        <div className="flex items-center gap-2.5 pt-1">
          <div className={badgeClass}>
            {isPositive && <TrendingUp className="w-3.5 h-3.5" />}
            {isNegative && <TrendingDown className="w-3.5 h-3.5" />}
            <span>{formattedChange}</span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium">
            vs. período anterior
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

interface KPICardsProps {
  data: {
    revenue: { value: number; change: number };
    profit: { value: number; change: number };
    margin: { value: number; change: number };
    ticket: { value: number; change: number };
    orders: { value: number; change: number };
  };
}

export function KPICards({ data }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
      <KPICard
        title="Receita Total"
        value={data.revenue.value}
        change={data.revenue.change}
        icon={DollarSign}
        isCurrency
        glowColor="blue"
      />
      <KPICard
        title="Lucro Total"
        value={data.profit.value}
        change={data.profit.change}
        icon={PiggyBank}
        isCurrency
        glowColor="emerald"
      />
      <KPICard
        title="Margem de Lucro"
        value={data.margin.value}
        change={data.margin.change}
        icon={Percent}
        isPercentage
        glowColor="purple"
      />
      <KPICard
        title="Ticket Médio"
        value={data.ticket.value}
        change={data.ticket.change}
        icon={Wallet}
        isCurrency
        glowColor="indigo"
      />
      <KPICard
        title="Total Pedidos"
        value={data.orders.value}
        change={data.orders.change}
        icon={ShoppingBag}
        glowColor="rose"
      />
    </div>
  );
}
