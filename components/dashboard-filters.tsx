"use client";

import React from "react";
import { SlidersHorizontal, RotateCcw, Calendar, Folder, ShoppingBag, MapPin, User } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export interface FilterState {
  startMonth: string;
  endMonth: string;
  category: string;
  channel: string;
  region: string;
  salesperson: string;
}

interface DashboardFiltersProps {
  options: {
    categories: string[];
    channels: string[];
    regions: string[];
    salespeople: string[];
    availableMonths: string[];
  };
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onClearFilters: () => void;
}

export function DashboardFilters({
  options,
  filters,
  onFilterChange,
  onClearFilters,
}: DashboardFiltersProps) {
  
  const formatMonthName = (ym: string) => {
    if (!ym) return "";
    const [year, month] = ym.split("-");
    const months: Record<string, string> = {
      "01": "Janeiro", "02": "Fevereiro", "03": "Março", "04": "Abril", "05": "Maio", "06": "Junho",
      "07": "Julho", "08": "Agosto", "09": "Setembro", "10": "Outubro", "11": "Novembro", "12": "Dezembro"
    };
    return `${months[month]} ${year}`;
  };

  return (
    <div className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl rounded-2xl p-5 md:p-6 shadow-xl space-y-4">
      {/* Header com Ícone e Título */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/40">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
          <h3 className="font-semibold text-sm text-slate-200">
            Filtros Globais de Análise
          </h3>
        </div>
        
        {/* Botão de Limpar Filtros */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="text-slate-500 hover:text-indigo-400 hover:bg-indigo-950/20 text-xs gap-1.5 px-3 rounded-lg transition-colors py-1.5 h-auto font-medium"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restaurar Padrão
        </Button>
      </div>

      {/* Grid de Seletores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Mês Inicial */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-indigo-400/80" />
            Mês Inicial
          </label>
          <Select
            value={filters.startMonth}
            onValueChange={(val) => onFilterChange({ startMonth: val })}
          >
            <SelectTrigger className="bg-[#080d19]/80 border-slate-800/60 rounded-xl text-xs text-slate-300 focus:ring-1 focus:ring-indigo-500/50">
              <SelectValue placeholder="Selecione o mês" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1120] border-slate-800 text-slate-350 max-h-60">
              {options.availableMonths.map((month) => (
                <SelectItem key={`start-${month}`} value={month} className="text-xs focus:bg-indigo-650 focus:text-white">
                  {formatMonthName(month)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Mês Final */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-indigo-400/80" />
            Mês Final
          </label>
          <Select
            value={filters.endMonth}
            onValueChange={(val) => onFilterChange({ endMonth: val })}
          >
            <SelectTrigger className="bg-[#080d19]/80 border-slate-800/60 rounded-xl text-xs text-slate-300 focus:ring-1 focus:ring-indigo-500/50">
              <SelectValue placeholder="Selecione o mês" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1120] border-slate-800 text-slate-350 max-h-60">
              {options.availableMonths.map((month) => (
                <SelectItem key={`end-${month}`} value={month} className="text-xs focus:bg-indigo-650 focus:text-white">
                  {formatMonthName(month)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Categoria */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Folder className="w-3 h-3 text-indigo-400/80" />
            Categoria
          </label>
          <Select
            value={filters.category}
            onValueChange={(val) => onFilterChange({ category: val })}
          >
            <SelectTrigger className="bg-[#080d19]/80 border-slate-800/60 rounded-xl text-xs text-slate-300 focus:ring-1 focus:ring-indigo-500/50">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1120] border-slate-800 text-slate-350">
              <SelectItem value="all" className="text-xs">Todas as Categorias</SelectItem>
              {options.categories.map((cat) => (
                <SelectItem key={cat} value={cat} className="text-xs">
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Canal de Venda */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <ShoppingBag className="w-3 h-3 text-indigo-400/80" />
            Canal de Venda
          </label>
          <Select
            value={filters.channel}
            onValueChange={(val) => onFilterChange({ channel: val })}
          >
            <SelectTrigger className="bg-[#080d19]/80 border-slate-800/60 rounded-xl text-xs text-slate-300 focus:ring-1 focus:ring-indigo-500/50">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1120] border-slate-800 text-slate-350">
              <SelectItem value="all" className="text-xs">Todos os Canais</SelectItem>
              {options.channels.map((chan) => (
                <SelectItem key={chan} value={chan} className="text-xs">
                  {chan}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Região */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-indigo-400/80" />
            Região
          </label>
          <Select
            value={filters.region}
            onValueChange={(val) => onFilterChange({ region: val })}
          >
            <SelectTrigger className="bg-[#080d19]/80 border-slate-800/60 rounded-xl text-xs text-slate-300 focus:ring-1 focus:ring-indigo-500/50">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1120] border-slate-800 text-slate-350">
              <SelectItem value="all" className="text-xs">Todas as Regiões</SelectItem>
              {options.regions.map((reg) => (
                <SelectItem key={reg} value={reg} className="text-xs">
                  {reg}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Vendedor */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-3 h-3 text-indigo-400/80" />
            Vendedor
          </label>
          <Select
            value={filters.salesperson}
            onValueChange={(val) => onFilterChange({ salesperson: val })}
          >
            <SelectTrigger className="bg-[#080d19]/80 border-slate-800/60 rounded-xl text-xs text-slate-300 focus:ring-1 focus:ring-indigo-500/50">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent className="bg-[#0b1120] border-slate-800 text-slate-350">
              <SelectItem value="all" className="text-xs">Todos os Vendedores</SelectItem>
              {options.salespeople.map((seller) => (
                <SelectItem key={seller} value={seller} className="text-xs">
                  {seller}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
