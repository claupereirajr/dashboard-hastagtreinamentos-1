## 1. Configuração e Dependências

- [x] 1.1 Instalar as dependências necessárias para o projeto, especificamente `xlsx` (para leitura do arquivo Excel) e `recharts` (para os gráficos interativos).
- [x] 1.2 Confirmar a presença de `assets/base.xlsx` e validar o arquivo na árvore do projeto.
- [x] 1.3 Configurar os tokens de CSS/Tailwind v4 para suportar a paleta Dark Mode executiva (vidro, sombras, gradientes neon, azul elétrico, esmeralda, roxo e vermelho coral).

## 2. Processador de Dados e API do Servidor

- [x] 2.1 Criar o utilitário de leitura e parsing de Excel (`lib/salesData.ts`) contendo cache em memória no servidor para otimizar o tempo de resposta (<10ms).
- [x] 2.2 Implementar a API interna (`app/api/sales/route.ts`) contendo suporte para múltiplos filtros combinados e cálculo dinâmico de KPIs, variações temporais e séries gráficas.
- [x] 2.3 Escrever um script temporário ou teste rápido para certificar que os KPIs calculados pelo servidor batem exatamente com as estatísticas reais da base (ex: faturamento de 114.59M e margem de 19.18%).

## 3. Estrutura do Layout e Filtros Globais

- [x] 3.1 Criar o componente de casca visual (`components/dashboard-shell.tsx`) em Dark Mode nativo com sidebar de navegação de agência e micro-animações.
- [x] 3.2 Criar a barra de filtragem global (`components/dashboard-filters.tsx`) contendo seletores dinâmicos para período (meses disponíveis de Nov/2024 a Abr/2026), categoria, canal de venda, região e vendedor.
- [x] 3.3 Integrar o estado dos filtros na página principal (`app/page.tsx`) e implementar o fluxo de carregamento asynchrono com skeletons translúcidos de UX avançada.

## 4. Cards de KPIs e Gráficos Superiores

- [x] 4.1 Criar o componente de cartões (`components/kpi-cards.tsx`) para renderizar Receita Total, Lucro Total, Margem (%), Ticket Médio e Total de Pedidos, com sinalizadores de variação do período anterior.
- [x] 4.2 Criar e estilizar o Gráfico 1: Evolução mensal de Receita vs Lucro (linha com múltiplos eixos e tooltips em BRL).
- [x] 4.3 Criar e estilizar o Gráfico 2: Receita por Categoria (Donut interativo) e Gráfico 3: Receita por Canal de Venda (Barras com gradientes).
- [x] 4.4 Criar e estilizar o Gráfico 4: Receita por Região (Barras horizontais) e Gráfico 5: Top 10 Produtos (Barras horizontais ordenadas).

## 5. Gráficos Adicionais e Resumo Mensal

- [x] 5.1 Criar e estilizar o Gráfico 6: Evolução da Margem de Lucro (Área gradiente) e Gráfico 7: Vendas por Forma de Pagamento (Donut minimalista).
- [x] 5.2 Criar e estilizar o Gráfico 8: Ranking de Vendedores (Top 5 barras horizontais com avatares circulares mockados).
- [x] 5.3 Implementar o painel consolidado de gráficos (`components/charts-panel.tsx`) garantindo responsividade perfeita (`ResponsiveContainer`) e legendas acessíveis.
- [x] 5.4 Criar a tabela dinâmica de fechamento mensal (`components/monthly-table.tsx`) com paginação, ordenação ascendente/decrescente e pesquisa instantânea por mês.

## 6. Integração Final e Validação de Design

- [x] 6.1 Unificar todos os componentes na rota principal (`app/page.tsx`), acoplando as requisições à API e tratando estados vazios ou de erro.
- [x] 6.2 Validar a responsividade completa em dispositivos móveis, tablets e telas widescreen.
- [x] 6.3 Executar testes de build do Next.js e checagem de tipos (TypeScript) para garantir robustez e deploys livres de erros.
