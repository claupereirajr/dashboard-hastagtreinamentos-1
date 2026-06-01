## ADDED Requirements

### Requirement: Leitura e Parsing da Planilha Excel
O sistema SHALL ler o arquivo de dados `assets/base.xlsx` contendo as 32.345 transações e realizar o parsing completo das colunas de data, categoria, produto, quantidade, preço unitário, desconto, valor total, custo total, lucro, frete, canal de venda, região, forma de pagamento e vendedor.

#### Scenario: Leitura bem sucedida do Excel no início da aplicação
- **WHEN** a API ou o servidor de desenvolvimento é iniciado
- **THEN** o sistema lê o arquivo `assets/base.xlsx`, valida sua estrutura e armazena os dados processados em cache de alta performance para evitar novos processamentos de I/O em tempo de execução.

### Requirement: Filtros Dinâmicos de Vendas
O sistema SHALL expor um endpoint ou método utilitário para retornar dados filtrados de forma combinada pelas dimensões: período (data inicial e final), categoria do produto, canal de venda, região e vendedor.

#### Scenario: Consulta com múltiplos filtros aplicados
- **WHEN** a API é consultada com os parâmetros de consulta de data inicio `2025-01-01`, data fim `2025-12-31`, categoria `Notebooks` e região `Sudeste`
- **THEN** o sistema SHALL retornar apenas as transações que correspondem exatamente a todos os critérios fornecidos, recalculando os agregados financeiros.

### Requirement: Agregações Financeiras e Estatísticas
O sistema SHALL calcular agregados financeiros cruciais, incluindo Receita Total, Lucro Total, Margem de Lucro Geral, Ticket Médio por Pedido, Total de Pedidos, além das comparações percentuais (variação) em relação ao período imediatamente anterior de mesma duração.

#### Scenario: Cálculo de KPIs e comparação temporal
- **WHEN** os dados de abril de 2026 são consultados e comparados com março de 2026
- **THEN** o sistema SHALL calcular a variação percentual de cada métrica (ex. Receita de Abr/2026 vs Mar/2026) e retornar a variação em formato de taxa e indicador direcional (+/-).

### Requirement: Agrupamento para Gráficos
O sistema SHALL retornar os dados estruturados de forma otimizada para plotagem gráfica:
1. Evolução mensal: Receita, Custo e Lucro mensais.
2. Divisão de categorias: Receita consolidada por categoria.
3. Desempenho de canais: Receita por canal de venda.
4. Desempenho de regiões: Receita por região geográfica.
5. Top 10 Produtos: Os dez produtos com maior faturamento ou quantidade vendida, ordenados de forma decrescente.
6. Histórico de Margem: Margem de lucro consolidada ao longo do tempo.
7. Distribuição de Formas de Pagamento: Quantidade de pedidos ou receita por método de pagamento.
8. Desempenho de Vendedores: Faturamento do Top 5 vendedores, ordenado de forma decrescente.

#### Scenario: Requisição de agregados para os gráficos
- **WHEN** o painel solicita os agregados mensais
- **THEN** o sistema SHALL retornar uma série temporal de 18 meses com a receita e o lucro corretos de cada mês, ordenados cronologicamente.
