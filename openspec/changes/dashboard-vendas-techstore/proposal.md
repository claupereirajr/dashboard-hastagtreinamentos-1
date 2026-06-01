## Why

A base de dados de vendas da TechStore Brasil possui 32.345 transações ricas que abrangem 18 meses de dados históricos. Atualmente, esses dados residem de forma estática em uma planilha Excel (`base.xlsx`), dificultando a análise em tempo real, o monitoramento de KPIs executivos e a tomada de decisão ágil pela diretoria. 

A criação de um dashboard interativo moderno, com visual de nível profissional (dark mode, design premium e animações fluidas), é crucial para centralizar os principais indicadores de desempenho (KPIs de Receita, Lucro, Margem, Ticket Médio e Pedidos) e expor tendências mensais, desempenho de canais, categorias de produtos, regiões e vendedores em uma interface executiva unificada e de alta performance.

## What Changes

- **Processador de Dados e API Interna**: Implementação de um módulo em Next.js para leitura, parsing e agregação eficiente da planilha Excel `base.xlsx` (32.345 transações). A API irá suportar paginação, filtros dinâmicos por período (ano/mês), categoria, canal de venda, região e vendedor, garantindo tempos de resposta extremamente rápidos.
- **Painel Executivo Principal (Dashboard)**: Criação de uma interface de usuário interativa, responsiva e esteticamente impecável, utilizando Next.js com Shadcn/ui estruturada em Dark Mode.
- **Cards de KPIs Dinâmicos**: Cards superiores para Receita Total, Lucro Total, Margem de Lucro (%), Ticket Médio e Total de Pedidos, incluindo a variação percentual comparada ao mês ou período anterior (com sinalizador de tendência e setas coloridas).
- **Gráficos Avançados**:
  1. Evolução mensal de Receita vs Lucro (linha com múltiplos eixos).
  2. Receita por Categoria (gráfico Donut ou Barras Horizontais).
  3. Receita por Canal de Venda (gráfico de Barras verticais/horizontais).
  4. Receita por Região (gráfico de barras ou mapa).
  5. Top 10 Produtos mais vendidos (gráfico de barras horizontais ordenadas).
  6. Evolução da Margem de Lucro ao longo do tempo (gráfico de Área suavizada).
  7. Comparativo de vendas por Forma de Pagamento (gráfico Donut/Pizza).
  8. Ranking de Vendedores (top 5, gráfico de barras com pontuações).
- **Tabela de Resumo Mensal Detalhado**: Tabela robusta com paginação, pesquisa e ordenação mostrando o resumo mensal de Receita, Custo, Lucro e Margem.
- **Controles de Filtragem Global**: Filtros no topo do painel para restringir todo o dashboard por período, categoria, canal de venda, região e vendedor.

## Capabilities

### New Capabilities

- `sales-data-api`: Serviço interno de leitura e agregação eficiente da base de vendas em Excel (`assets/base.xlsx`), oferecendo endpoints rápidos para alimentação dos dados agregados e filtrados.
- `sales-dashboard-ui`: Interface interativa e responsiva do dashboard em Dark Mode, utilizando componentes shadcn/ui e Recharts para visualizações de alto nível.

### Modified Capabilities

*(Nenhuma capacidade existente foi modificada, pois este é um novo projeto)*

## Impact

- **Dependências**: Adição de `xlsx` ou `exceljs` para leitura da planilha Excel base e `recharts` para plotagem dos gráficos.
- **Desempenho**: Como a base de dados tem 32.345 registros, o parsing do arquivo Excel em tempo de execução a cada requisição pode ser lento. Implementaremos um mecanismo de cache em memória ou pré-compilação dos dados para formato JSON leve em build/início de execução para carregar o dashboard instantaneamente (<100ms).
- **Interface**: Sem impacto negativo em telas existentes (nova rota `/` ou `/dashboard`).
