## Context

A TechStore Brasil possui um volume de vendas considerável (32.345 transações em 18 meses, de novembro de 2024 a abril de 2026). Os dados estão consolidados no arquivo de planilha Excel `assets/base.xlsx`. O projeto atual é baseado em Next.js (versão 16.2.6), com Shadcn/ui e Tailwind CSS v4 para estilização. 

Para criar um dashboard executivo profissional em Dark Mode que impressione e ofereça respostas em tempo real, precisamos de uma arquitetura robusta que minimize os tempos de carregamento (LCP e INP) e processe as agregações financeiras e filtros de forma extremamente eficiente.

## Goals / Non-Goals

**Goals:**
- **Performance de Nível de Agência**: O dashboard deve carregar em menos de 200ms e responder a alterações de filtros globais instantaneamente.
- **Fidelidade Visual Executiva**: Visual escuro moderno (Dark Mode), cartões de KPI vívidos com sinalização de variação temporal, gráficos fluidos de alto contraste e tooltips detalhadas em R$ (BRL).
- **Consistência nos Cálculos**: Garantir que as métricas de Receita, Custo, Lucro, Margem e Ticket Médio estejam 100% corretas em relação à base e calculadas corretamente para qualquer combinação de filtros e comparação temporal.
- **Filtros Globais Combinados**: Permitir filtrar os dados por Ano/Mês, Categoria, Canal de Venda, Região e Vendedor simultaneamente.
- **Tabela Otimizada**: Exibir um resumo mensal com paginação, ordenação e pesquisa contendo as métricas agregadas por mês.

**Non-Goals:**
- **Edição de Dados**: Não faremos rotas para inserção, atualização ou exclusão de transações (a base é de leitura estática/histórica).
- **Integrações de Terceiros**: Não há necessidade de conexão com APIs externas de pagamento ou CRM (todos os dados vêm do `base.xlsx`).

## Decisions

### 1. Pré-processamento e Cache dos Dados do Excel
- **Decisão**: Criar um utilitário de carregamento de dados que realiza o parsing de `base.xlsx` usando `xlsx` apenas uma vez no boot da aplicação (ou em cache lazy no primeiro acesso) e armazena os dados processados em um objeto global em memória no servidor Next.js.
- **Racional**: Ler e parsear um arquivo Excel de 2.2MB e 32 mil linhas a cada requisição HTTP leva de 2 a 3 segundos, o que destruiria a performance do dashboard. Com o cache em memória no lado do servidor, o acesso subsequente aos dados brutos leva menos de 5ms.
- **Alternativas consideradas**:
  - *Parsing a cada requisição*: Rejeitado devido à lentidão extrema.
  - *Conversão manual para JSON estático no build*: Considerado, mas ler o arquivo dinamicamente no boot com cache lazy é mais flexível se a planilha for atualizada no servidor sem precisar de um novo build.

### 2. Filtros e Agregações no Servidor vs. Cliente
- **Decisão**: Implementar a lógica de filtragem e cálculo de KPIs/gráficos no lado do servidor através de uma API interna (Next.js Route Handler `/api/sales`) ou Server Actions.
- **Racional**: Transferir 32 mil registros brutos de vendas (~3.5MB de JSON) para o cliente no primeiro carregamento resultaria em consumo excessivo de banda móvel e atrasaria o tempo de carregamento da página. Realizando as agregações no servidor, o payload retornado para o navegador é menor que 50KB, garantindo LCP baixo e carregamento instantâneo. A filtragem no servidor usando loops simples em JS é extremamente rápida (<10ms para 32k registros).
- **Alternativas consideradas**:
  - *Filtragem 100% no Cliente*: Rejeitado devido ao tamanho do download dos dados brutos.

### 3. Biblioteca de Gráficos e Design System
- **Decisão**: Utilizar `Recharts` para todos os 8 gráficos interativos, customizados para integrar perfeitamente com a estética do Dark Mode.
- **Racional**: Recharts possui excelente compatibilidade com React 19 e Next.js, suporta responsividade nativa (`ResponsiveContainer`), animações fluidas e permite renderizar tooltips totalmente personalizadas com Tailwind CSS v4 para manter o visual premium.
- **Paleta de Cores**:
  - Background principal: Deep Slate escuro (`#090d16` / HSL `222 47% 6%`)
  - Cartões de KPI e painéis: Escuro translúcido com glassmorphism, bordas sutis (`border-slate-800/50`) e gradientes de fundo sutis.
  - Tons de destaque nos gráficos:
    - Receita: Azul elétrico (`#3b82f6`) / Ciano cromo (`#06b6d4`)
    - Lucro: Verde esmeralda brilhante (`#10b981`)
    - Margem: Roxo / Indigo gradiente (`#6366f1` para `#a855f7`)
    - Alertas e variações negativas: Vermelho coral (`#f43f5e`)

## Risks / Trade-offs

- **[Risco] Vazamento de memória com cache global do servidor**
  - *Mitigação*: O objeto em cache contém apenas uma lista plana de 32.345 objetos JS leves (cerca de 5-6MB). Não há crescimento contínuo de dados pois a base é estática, o que torna o risco de vazamento de memória nulo.
- **[Risco] Incompatibilidade com React 19 / Next.js 16**
  - *Mitigação*: Utilizaremos componentes do Recharts com a propriedade `isAnimationActive={false}` se houver problemas de renderização nos servidores de produção, ou garantiremos que todos os gráficos sejam renderizados estritamente dentro de componentes cliente com montagem controlada (`useEffect` para hidratar após montagem).
