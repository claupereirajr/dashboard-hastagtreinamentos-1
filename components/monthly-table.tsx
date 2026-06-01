"use client";

import React, { useState, useMemo } from "react";
import { 
  ArrowUpDown, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  FileSpreadsheet,
  Download
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface MonthlyData {
  month: string;
  label: string;
  revenue: number;
  cost: number;
  profit: number;
  margin: number;
  orders: number;
}

interface MonthlyTableProps {
  data: MonthlyData[];
}

type SortField = "month" | "revenue" | "cost" | "profit" | "margin";
type SortOrder = "asc" | "desc";

export function MonthlyTable({ data }: MonthlyTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<SortField>("month");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Mapeador de meses completos para o filtro de busca textual
  const monthMapFull: Record<string, string> = {
    "11": "Novembro", "12": "Dezembro", "01": "Janeiro", "02": "Fevereiro",
    "03": "Março", "04": "Abril", "05": "Maio", "06": "Junho", "07": "Julho",
    "08": "Agosto", "09": "Setembro", "10": "Outubro"
  };

  // 1. Filtragem por pesquisa textual
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      const [year, monthNum] = row.month.split("-");
      const monthName = monthMapFull[monthNum] || "";
      const search = searchTerm.toLowerCase();
      
      return (
        row.label.toLowerCase().includes(search) ||
        monthName.toLowerCase().includes(search) ||
        year.includes(search)
      );
    });
  }, [data, searchTerm]);

  // Resetar página quando pesquisa muda
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // 2. Ordenação
  const sortedData = useMemo(() => {
    const sorted = [...filteredData];
    sorted.sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];

      if (typeof aVal === "string") {
        return sortOrder === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      } else {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }
    });
    return sorted;
  }, [filteredData, sortField, sortOrder]);

  // 3. Paginação
  const totalPages = Math.ceil(sortedData.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(start, start + itemsPerPage);
  }, [sortedData, currentPage]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  // Função para exportar os dados exibidos em CSV simples
  const handleExportCSV = () => {
    const headers = "Mes,Receita,Custo,Lucro,Margem (%),Pedidos\n";
    const csvContent = sortedData
      .map(
        (r) =>
          `"${r.label}",${r.revenue.toFixed(2)},${r.cost.toFixed(2)},${r.profit.toFixed(2)},${r.margin.toFixed(2)},${r.orders}`
      )
      .join("\n");
      
    const blob = new Blob([headers + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `techstore-fechamento-mensal.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="bg-[#0a0f1d]/50 border border-slate-800/40 backdrop-blur-xl shadow-xl hover:border-slate-800/60 transition-all">
      <CardHeader className="pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            Resumo Mensal Detalhado
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Tabela consolidada com os fechamentos de faturamento, custos e lucratividade mensal
          </CardDescription>
        </div>

        {/* Barra de pesquisa e exportação */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative w-full sm:w-48">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pesquisar mês..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#080d19]/80 border border-slate-800/50 rounded-xl py-1.5 pl-8.5 pr-3.5 text-xs text-slate-350 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all h-8"
            />
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="border-slate-800 bg-[#080d19]/50 hover:bg-[#0f1524] text-xs h-8 text-slate-400 gap-1.5 rounded-xl font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Tabela de Dados */}
        <div className="border border-slate-800/40 rounded-xl overflow-hidden bg-slate-900/10">
          <Table>
            <TableHeader className="bg-slate-900/35 border-b border-slate-800/50">
              <TableRow className="hover:bg-transparent border-slate-850">
                <TableHead className="text-slate-400 text-xs font-semibold py-3">
                  <button 
                    onClick={() => handleSort("month")}
                    className="flex items-center gap-1 hover:text-slate-200 transition-colors"
                  >
                    Mês
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                </TableHead>
                <TableHead className="text-slate-400 text-xs font-semibold py-3 text-right">
                  <button 
                    onClick={() => handleSort("revenue")}
                    className="flex items-center gap-1 ml-auto hover:text-slate-200 transition-colors"
                  >
                    Receita
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                </TableHead>
                <TableHead className="text-slate-400 text-xs font-semibold py-3 text-right">
                  <button 
                    onClick={() => handleSort("cost")}
                    className="flex items-center gap-1 ml-auto hover:text-slate-200 transition-colors"
                  >
                    Custos
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                </TableHead>
                <TableHead className="text-slate-400 text-xs font-semibold py-3 text-right">
                  <button 
                    onClick={() => handleSort("profit")}
                    className="flex items-center gap-1 ml-auto hover:text-slate-200 transition-colors"
                  >
                    Lucro Líquido
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                </TableHead>
                <TableHead className="text-slate-400 text-xs font-semibold py-3 text-right">
                  <button 
                    onClick={() => handleSort("margin")}
                    className="flex items-center gap-1 ml-auto hover:text-slate-200 transition-colors"
                  >
                    Margem
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                </TableHead>
                <TableHead className="text-slate-400 text-xs font-semibold py-3 text-center">
                  Pedidos
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-slate-800/30">
              {paginatedData.length > 0 ? (
                paginatedData.map((row) => (
                  <TableRow key={row.month} className="hover:bg-slate-800/10 border-slate-850">
                    <TableCell className="font-semibold text-slate-200 text-xs py-3.5">
                      {row.label}
                    </TableCell>
                    <TableCell className="text-right text-slate-300 text-xs py-3.5 font-mono">
                      {row.revenue.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </TableCell>
                    <TableCell className="text-right text-slate-400 text-xs py-3.5 font-mono">
                      {row.cost.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </TableCell>
                    <TableCell className="text-right text-emerald-400 font-medium text-xs py-3.5 font-mono">
                      {row.profit.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </TableCell>
                    <TableCell className="text-right text-indigo-400 font-semibold text-xs py-3.5 font-mono">
                      {row.margin.toFixed(2)}%
                    </TableCell>
                    <TableCell className="text-center text-slate-400 text-xs py-3.5 font-mono">
                      {row.orders.toLocaleString("pt-BR")}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-slate-500 py-8 text-xs font-medium">
                    Nenhum fechamento mensal encontrado para os filtros selecionados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Controles de Paginação */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-850/30 mt-4">
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Mostrando {Math.min(sortedData.length, (currentPage - 1) * itemsPerPage + 1)} a{" "}
            {Math.min(sortedData.length, currentPage * itemsPerPage)} de {sortedData.length} meses
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-lg border-slate-800 bg-[#080d19]/40 hover:bg-[#0f1524] hover:text-slate-200 disabled:opacity-40 disabled:hover:bg-[#080d19]/40"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="text-xs text-slate-400 px-3.5 py-1.5 rounded-lg bg-slate-900/40 border border-slate-850/60 font-semibold">
              {currentPage} / {totalPages}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-lg border-slate-800 bg-[#080d19]/40 hover:bg-[#0f1524] hover:text-slate-200 disabled:opacity-40 disabled:hover:bg-[#080d19]/40"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
