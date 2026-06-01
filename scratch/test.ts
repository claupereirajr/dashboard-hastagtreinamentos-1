import { getSalesData } from "../lib/salesData";

async function main() {
  console.log("=== INICIANDO TESTE DO PROCESSADOR DE VENDAS ===");
  
  const startParsing = Date.now();
  const sales = getSalesData();
  const endParsing = Date.now();
  console.log(`Leitura e Parsing concluídos em: ${endParsing - startParsing}ms`);
  console.log(`Total de registros carregados: ${sales.length}`);

  const startCache = Date.now();
  const salesCached = getSalesData();
  const endCache = Date.now();
  console.log(`Recuperação do Cache concluída em: ${endCache - startCache}ms`);

  console.log("\n=== VALIDANDO CÁLCULO DE KPIs DE VENDAS (OVERALL) ===");
  const totalRevenue = sales.reduce((acc, curr) => acc + curr.Valor_Total, 0);
  const totalCost = sales.reduce((acc, curr) => acc + curr.Custo_Total, 0);
  const totalProfit = sales.reduce((acc, curr) => acc + curr.Lucro, 0);
  
  const uniqueOrders = new Set(sales.map(s => s.ID_Pedido)).size;
  const margin = (totalProfit / totalRevenue) * 100;
  const ticketMedio = totalRevenue / uniqueOrders;

  console.log(`Total Receita (Bruto): ${totalRevenue.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`);
  console.log(`Total Custo: ${totalCost.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`);
  console.log(`Total Lucro: ${totalProfit.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`);
  console.log(`Margem de Lucro (%): ${margin.toFixed(2)}%`);
  console.log(`Total Pedidos Únicos: ${uniqueOrders}`);
  console.log(`Ticket Médio: ${ticketMedio.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`);

  console.log("\n=== AMOSTRA DO PRIMEIRO REGISTRO ===");
  console.log(JSON.stringify(sales[0], null, 2));

  console.log("\n=== TESTE CONCLUÍDO COM SUCESSO! ===");
}

main().catch(console.error);
