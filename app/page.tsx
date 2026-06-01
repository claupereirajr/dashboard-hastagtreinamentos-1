"use client";

import React, { useState, useEffect, useCallback } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { DashboardFilters, FilterState } from "@/components/dashboard-filters";
import { KPICards } from "@/components/kpi-cards";
import { ChartsPanel } from "@/components/charts-panel";
import { MonthlyTable } from "@/components/monthly-table";
import { Skeleton } from "@/components/ui/skeleton";
import { SlidersHorizontal, BarChart3, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INITIAL_FILTERS: FilterState = {
  startMonth: "2024-11",
  endMonth: "2026-04",
  category: "all",
  channel: "all",
  region: "all",
  salesperson: "all",
};

export default function Page() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Opções para preenchimento dos filtros dinâmicos
  const [filterOptions, setFilterOptions] = useState({
    categories: [] as string[],
    channels: [] as string[],
    regions: [] as string[],
    salespeople: [] as string[],
    availableMonths: [] as string[],
  });

  // Dados consolidados agregados pela API
  const [dashboardData, setDashboardData] = useState<any>(null);

  // Função para carregar dados
  const fetchDashboardData = useCallback(async (currentFilters: FilterState) => {
    try {
      setLoading(true);
      setError(null);

      // Mapear filtros Year-Month para formato de data YYYY-MM-DD
      const params = new URLSearchParams();
      
      if (currentFilters.startMonth) {
        params.append("startDate", `${currentFilters.startMonth}-01`);
      }
      
      if (currentFilters.endMonth) {
        const [year, month] = currentFilters.endMonth.split("-");
        const lastDay = new Date(Number(year), Number(month), 0).getDate();
        params.append("endDate", `${currentFilters.endMonth}-${lastDay}`);
      }

      if (currentFilters.category !== "all") {
        params.append("category", currentFilters.category);
      }
      
      if (currentFilters.channel !== "all") {
        params.append("channel", currentFilters.channel);
      }
      
      if (currentFilters.region !== "all") {
        params.append("region", currentFilters.region);
      }
      
      if (currentFilters.salesperson !== "all") {
        params.append("salesperson", currentFilters.salesperson);
      }

      const response = await fetch(`/api/sales?${params.toString()}`);
      const result = await response.json();

      if (result.success) {
        setDashboardData(result);
        
        // Atualiza as opções de filtros dinamicamente apenas na primeira carga
        if (filterOptions.availableMonths.length === 0) {
          setFilterOptions(result.filterOptions);
        }
      } else {
        throw new Error(result.error || "Erro ao carregar dados do dashboard.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Erro de rede ao conectar com a API.");
    } finally {
      setLoading(false);
    }
  }, [filterOptions.availableMonths.length]);

  // Efeito para carregar na montagem inicial e ao alterar filtros
  useEffect(() => {
    fetchDashboardData(filters);
  }, [filters, fetchDashboardData]);

  // Callbacks para alteração dos filtros
  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <DashboardShell>
      {/* Título Executivo Superior */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
            Painel Executivo Comercial
          </h2>
          <p className="text-slate-400 text-xs mt-1 md:text-sm font-medium">
            Acompanhamento de vendas, rentabilidade e performance comercial da TechStore Brasil
          </p>
        </div>

        {/* Data Indicator Label */}
        {dashboardData && (
          <div className="flex items-center gap-2 self-start sm:self-center px-4 py-2 rounded-xl bg-[#0a0f1d]/50 border border-slate-800/40 text-xs font-semibold text-indigo-400 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Base: {dashboardData.totalRecords.toLocaleString("pt-BR")} transações carregadas
          </div>
        )}
      </div>

      {/* 1. SEÇÃO DE FILTROS GLOBAIS */}
      <DashboardFilters
        options={filterOptions}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* ESTADO DE ERRO */}
      {error && (
        <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/20 text-rose-300 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <div className="text-left">
              <h4 className="font-bold text-sm text-white">Falha na Conexão</h4>
              <p className="text-xs text-rose-300/80 mt-0.5">{error}</p>
            </div>
          </div>
          <Button 
            onClick={() => fetchDashboardData(filters)}
            size="sm" 
            className="bg-rose-900/40 hover:bg-rose-900/60 border border-rose-500/30 text-rose-100 rounded-xl"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin-slow" />
            Tentar Novamente
          </Button>
        </div>
      )}

      {/* LOADING INICIAL E SKELETONS */}
      {loading && !dashboardData ? (
        <div className="space-y-6">
          {/* KPI Skeletons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[...Array(5)].map((_, i) => (
              <div key={`kpi-sk-${i}`} className="bg-[#0a0f1d]/50 border border-slate-800/30 rounded-2xl p-6 h-32 space-y-4 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="h-3 w-1/2 bg-slate-800 rounded" />
                  <div className="h-8 w-8 bg-slate-800 rounded-lg" />
                </div>
                <div className="h-6 w-2/3 bg-slate-800 rounded" />
                <div className="h-3.5 w-1/3 bg-slate-800 rounded" />
              </div>
            ))}
          </div>
          {/* Charts Skeletons */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-[#0a0f1d]/50 border border-slate-800/30 rounded-2xl p-6 h-80 lg:col-span-2 animate-pulse" />
            <div className="bg-[#0a0f1d]/50 border border-slate-800/30 rounded-2xl p-6 h-80 animate-pulse" />
          </div>
        </div>
      ) : (
        dashboardData && (
          <div className={cn("space-y-8 transition-all duration-500", loading ? "opacity-60" : "opacity-100")}>
            {/* 2. SEÇÃO DE CARDS DE KPI */}
            <KPICards data={dashboardData.kpis} />

            {/* 3. SEÇÃO DE GRÁFICOS */}
            <ChartsPanel data={dashboardData.charts} />

            {/* 4. TABELA DE DETALHAMENTO MENSAL */}
            <MonthlyTable data={dashboardData.charts.monthlyEvolution} />
          </div>
        )
      )}
    </DashboardShell>
  );
}
