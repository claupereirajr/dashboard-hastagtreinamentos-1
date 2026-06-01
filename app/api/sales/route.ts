import { NextResponse } from "next/server";
import { getSalesData, Transaction } from "@/lib/salesData";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const category = searchParams.get("category");
    const channel = searchParams.get("channel");
    const region = searchParams.get("region");
    const salesperson = searchParams.get("salesperson");

    const allSales = getSalesData();

    // 1. Extrair opções para os filtros dinâmicos da base completa
    const categories = Array.from(new Set(allSales.map(s => s.Categoria))).sort();
    const channels = Array.from(new Set(allSales.map(s => s.Canal_Venda))).sort();
    const regions = Array.from(new Set(allSales.map(s => s.Regiao))).sort();
    const salespeople = Array.from(new Set(allSales.map(s => s.Vendedor))).sort();
    
    // Extrair meses disponíveis (ordenados cronologicamente)
    const availableMonths = Array.from(
      new Set(allSales.map(s => s.Data.substring(0, 7)))
    ).sort();

    // 2. Definir intervalo de datas padrão se não houver filtros
    // Se não houver data, padrão é o período completo (Nov/24 a Abr/26)
    let minDate = startDate || "2024-11-01";
    let maxDate = endDate || "2026-04-30";

    // 3. Filtragem dos dados do período atual
    const filtered = allSales.filter((s) => {
      if (s.Data < minDate || s.Data > maxDate) return false;
      if (category && category !== "all" && s.Categoria !== category) return false;
      if (channel && channel !== "all" && s.Canal_Venda !== channel) return false;
      if (region && region !== "all" && s.Regiao !== region) return false;
      if (salesperson && salesperson !== "all" && s.Vendedor !== salesperson) return false;
      return true;
    });

    // 4. Calcular período anterior para comparação temporal de KPIs
    // Se selecionou apenas um mês (ex: 2026-04 a 2026-04), o período anterior é o mês anterior (2026-03).
    // Se for o período completo, o período anterior é o primeiro semestre do período ou um mês anterior.
    // Vamos calcular dinamicamente a diferença em dias e subtrair do startDate para achar o prevStartDate
    const currentStart = new Date(minDate);
    const currentEnd = new Date(maxDate);
    const timeDiff = currentEnd.getTime() - currentStart.getTime();
    const daysDiff = Math.max(1, Math.round(timeDiff / (1000 * 3600 * 24))) + 1;

    const prevStartObj = new Date(currentStart.getTime() - daysDiff * 24 * 3600 * 1000);
    const prevEndObj = new Date(currentStart.getTime() - 24 * 3600 * 1000);
    const prevMinDate = prevStartObj.toISOString().split("T")[0];
    const prevMaxDate = prevEndObj.toISOString().split("T")[0];

    // Se o prevMinDate for antes de 2024-11-01 (início da base), limitamos para 2024-11-01
    // mas para fins de comparação limpa, filtramos com as mesmas dimensões não-temporais
    const prevPeriodFiltered = allSales.filter((s) => {
      if (s.Data < prevMinDate || s.Data > prevMaxDate) return false;
      if (category && category !== "all" && s.Categoria !== category) return false;
      if (channel && channel !== "all" && s.Canal_Venda !== channel) return false;
      if (region && region !== "all" && s.Regiao !== region) return false;
      if (salesperson && salesperson !== "all" && s.Vendedor !== salesperson) return false;
      return true;
    });

    // Helper para cálculo dos KPIs de um conjunto de dados
    const calculateKPIs = (data: Transaction[]) => {
      const revenue = data.reduce((acc, curr) => acc + curr.Valor_Total, 0);
      const cost = data.reduce((acc, curr) => acc + curr.Custo_Total, 0);
      const profit = data.reduce((acc, curr) => acc + curr.Lucro, 0);
      const orders = new Set(data.map(s => s.ID_Pedido)).size;
      const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
      const ticket = orders > 0 ? revenue / orders : 0;
      return { revenue, cost, profit, orders, margin, ticket };
    };

    const currentKPIs = calculateKPIs(filtered);
    const prevKPIs = calculateKPIs(prevPeriodFiltered);

    // Calcular variações percentuais
    const getPercentChange = (current: number, previous: number) => {
      if (previous === 0) return current > 0 ? 100 : 0;
      return ((current - previous) / previous) * 100;
    };

    // Para a margem de lucro, a variação em pontos percentuais é melhor
    const marginDiff = currentKPIs.margin - prevKPIs.margin;

    const kpiSummary = {
      revenue: {
        value: currentKPIs.revenue,
        change: getPercentChange(currentKPIs.revenue, prevKPIs.revenue),
      },
      profit: {
        value: currentKPIs.profit,
        change: getPercentChange(currentKPIs.profit, prevKPIs.profit),
      },
      margin: {
        value: currentKPIs.margin,
        change: marginDiff, // em pontos percentuais
      },
      ticket: {
        value: currentKPIs.ticket,
        change: getPercentChange(currentKPIs.ticket, prevKPIs.ticket),
      },
      orders: {
        value: currentKPIs.orders,
        change: getPercentChange(currentKPIs.orders, prevKPIs.orders),
      },
    };

    // 5. Agrupamentos para gráficos (período atual)
    
    // G1 e G6: Evolução mensal (Receita, Lucro e Margem)
    const monthlyGroups: Record<string, { revenue: number; cost: number; profit: number; orders: number }> = {};
    filtered.forEach((s) => {
      const month = s.Data.substring(0, 7); // "YYYY-MM"
      if (!monthlyGroups[month]) {
        monthlyGroups[month] = { revenue: 0, cost: 0, profit: 0, orders: 0 };
      }
      monthlyGroups[month].revenue += s.Valor_Total;
      monthlyGroups[month].cost += s.Custo_Total;
      monthlyGroups[month].profit += s.Lucro;
      monthlyGroups[month].orders += 1;
    });

    const monthNamesPt: Record<string, string> = {
      "01": "Jan", "02": "Fev", "03": "Mar", "04": "Abr", "05": "Mai", "06": "Jun",
      "07": "Jul", "08": "Ago", "09": "Set", "10": "Out", "11": "Nov", "12": "Dez"
    };

    const formatMonthLabel = (ym: string) => {
      const [year, month] = ym.split("-");
      return `${monthNamesPt[month]} ${year.substring(2)}`;
    };

    const monthlyEvolution = Object.entries(monthlyGroups)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, data]) => {
        const margin = data.revenue > 0 ? (data.profit / data.revenue) * 100 : 0;
        return {
          month,
          label: formatMonthLabel(month),
          revenue: data.revenue,
          cost: data.cost,
          profit: data.profit,
          margin: Number(margin.toFixed(2)),
          orders: data.orders,
        };
      });

    // G2: Receita por Categoria
    const categoryGroups: Record<string, number> = {};
    filtered.forEach((s) => {
      categoryGroups[s.Categoria] = (categoryGroups[s.Categoria] || 0) + s.Valor_Total;
    });
    const revenueByCategory = Object.entries(categoryGroups)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // G3: Receita por Canal de Venda
    const channelGroups: Record<string, number> = {};
    filtered.forEach((s) => {
      channelGroups[s.Canal_Venda] = (channelGroups[s.Canal_Venda] || 0) + s.Valor_Total;
    });
    const revenueByChannel = Object.entries(channelGroups)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // G4: Receita por Região
    const regionGroups: Record<string, number> = {};
    filtered.forEach((s) => {
      regionGroups[s.Regiao] = (regionGroups[s.Regiao] || 0) + s.Valor_Total;
    });
    const revenueByRegion = Object.entries(regionGroups)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // G5: Top 10 Produtos
    const productGroups: Record<string, { revenue: number; quantity: number }> = {};
    filtered.forEach((s) => {
      if (!productGroups[s.Produto]) {
        productGroups[s.Produto] = { revenue: 0, quantity: 0 };
      }
      productGroups[s.Produto].revenue += s.Valor_Total;
      productGroups[s.Produto].quantity += s.Quantidade;
    });
    const topProducts = Object.entries(productGroups)
      .map(([name, data]) => ({ name, value: data.revenue, quantity: data.quantity }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);

    // G7: Comparativo de vendas por Forma de Pagamento
    const paymentGroups: Record<string, { revenue: number; orders: number }> = {};
    filtered.forEach((s) => {
      if (!paymentGroups[s.Forma_Pagamento]) {
        paymentGroups[s.Forma_Pagamento] = { revenue: 0, orders: 0 };
      }
      paymentGroups[s.Forma_Pagamento].revenue += s.Valor_Total;
      paymentGroups[s.Forma_Pagamento].orders += 1;
    });
    const revenueByPaymentForm = Object.entries(paymentGroups)
      .map(([name, data]) => ({ name, value: data.revenue, count: data.orders }))
      .sort((a, b) => b.value - a.value);

    // G8: Ranking de Vendedores (top 5)
    const salespersonGroups: Record<string, number> = {};
    filtered.forEach((s) => {
      salespersonGroups[s.Vendedor] = (salespersonGroups[s.Vendedor] || 0) + s.Valor_Total;
    });
    const topSalespeople = Object.entries(salespersonGroups)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    // Retornar toda a estrutura
    return NextResponse.json({
      success: true,
      filterOptions: {
        categories,
        channels,
        regions,
        salespeople,
        availableMonths,
      },
      kpis: kpiSummary,
      charts: {
        monthlyEvolution,
        revenueByCategory,
        revenueByChannel,
        revenueByRegion,
        topProducts,
        revenueByPaymentForm,
        topSalespeople,
      },
      totalRecords: filtered.length,
      currentPeriod: { minDate, maxDate },
      prevPeriod: { minDate: prevMinDate, maxDate: prevMaxDate },
    });
  } catch (error: any) {
    console.error("Erro na API de vendas:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Erro desconhecido" },
      { status: 500 }
    );
  }
}
