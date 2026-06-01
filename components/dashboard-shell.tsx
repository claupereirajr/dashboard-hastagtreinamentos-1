"use client";

import React, { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Settings, 
  Package, 
  Users, 
  Menu, 
  X, 
  LogOut, 
  Bell, 
  Search, 
  Globe,
  SlidersHorizontal
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");

  const navigationItems = [
    { name: "Dashboard", icon: BarChart3 },
    { name: "Vendas", icon: TrendingUp },
    { name: "Produtos", icon: Package },
    { name: "Clientes", icon: Users },
    { name: "Configurações", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col md:flex-row antialiased selection:bg-indigo-500 selection:text-white">
      {/* SIDEBAR PARA DESKTOP */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0a0f1d] border-r border-slate-800/40 p-6 space-y-8 shrink-0">
        {/* Brand Logo */}
        <div className="flex items-center space-y-1 gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Globe className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-lg bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent leading-none">
              TechStore
            </h1>
            <span className="text-[10px] text-indigo-400/80 font-medium tracking-wider uppercase">
              Brasil Analytics
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5">
          <span className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-wider block mb-3">
            Menu Principal
          </span>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={cn(
                  "w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative group",
                  isActive
                    ? "text-white bg-gradient-to-r from-indigo-600/20 to-purple-600/10 border border-indigo-500/30 shadow-inner"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/20 border border-transparent"
                )}
              >
                <Icon className={cn(
                  "w-4 h-4 transition-transform duration-300 group-hover:scale-110",
                  isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-slate-300"
                )} />
                {item.name}
                {isActive && (
                  <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-indigo-500 rounded-r-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Profile Card & Logout */}
        <div className="pt-6 border-t border-slate-800/40 space-y-4">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/30">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm text-white shadow shadow-purple-500/20">
              CJ
            </div>
            <div className="overflow-hidden">
              <h4 className="font-semibold text-xs text-slate-200 truncate">
                Claudinei Junior
              </h4>
              <p className="text-[10px] text-slate-500 truncate">
                Diretor Executivo
              </p>
            </div>
          </div>

          <button className="w-full flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-500 hover:text-rose-400 hover:bg-rose-950/10 transition-colors group">
            <LogOut className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Sair do Painel
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <header className="md:hidden bg-[#0a0f1d] border-b border-slate-800/40 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center">
            <Globe className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-sm text-slate-100 leading-none">
              TechStore
            </h1>
            <span className="text-[8px] text-indigo-400 font-semibold tracking-widest uppercase">
              Brasil
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-850 hover:bg-slate-850 transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* MOBILE DRAWER MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-[#070a13] pt-20 px-6 pb-6 flex flex-col space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex-1 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors",
                    isActive
                      ? "text-white bg-indigo-600/20 border border-indigo-500/20"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-slate-800/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm text-white">
                CJ
              </div>
              <div>
                <h4 className="font-semibold text-xs text-slate-200">
                  Claudinei Junior
                </h4>
                <p className="text-[9px] text-slate-500">Diretor Executivo</p>
              </div>
            </div>
            <button className="p-2 rounded-lg hover:bg-rose-950/20 text-slate-500 hover:text-rose-400 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN VIEWPORT */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* DESKTOP STATUS BAR */}
        <header className="hidden md:flex items-center justify-between px-8 py-5 bg-[#070a13] border-b border-slate-900/60">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <span>Visão Geral</span>
            <span>/</span>
            <span className="text-indigo-400 font-medium">{activeTab}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Box */}
            <div className="relative w-64">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Pesquisar relatórios..."
                className="w-full bg-[#0a0f1d]/60 border border-slate-800/40 rounded-xl py-1.5 pl-9 pr-4 text-xs text-slate-250 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
              />
            </div>

            {/* Notification Badge */}
            <button className="p-2 rounded-xl bg-slate-900/50 border border-slate-850 hover:bg-slate-800/30 text-slate-400 hover:text-slate-200 relative transition-colors group">
              <Bell className="w-4 h-4 group-hover:scale-105 transition-transform" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border-2 border-[#070a13] animate-ping" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border-2 border-[#070a13]" />
            </button>

            {/* Language Selector */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/50 border border-slate-850 text-xs text-slate-400 font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              BRL (pt-BR)
            </div>
          </div>
        </header>

        {/* CONTAINER DE CONTEÚDO */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto space-y-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
