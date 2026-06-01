## ADDED Requirements

### Requirement: Layout Executivo Premium em Dark Mode
A interface do usuário SHALL ser implementada com design de nível agência em Dark Mode nativo, utilizando uma paleta de cores sofisticada (fundos escuros profundos como `#0b0f19`, cartões translúcidos com efeito de vidro/glassmorphism, bordas sutis e gradientes vibrantes em tons de azul elétrico, violeta, índigo e verde esmeralda).

#### Scenario: Carregamento inicial do painel executivo
- **WHEN** o usuário acessa a página inicial do dashboard
- **THEN** a interface SHALL renderizar em tema escuro premium com fontes modernas (ex: Inter/Outfit) e transições suaves de opacidade em todos os elementos principais.

### Requirement: Filtros Globais Interativos
A interface SHALL fornecer uma barra de filtros flutuante ou fixa no topo contendo seletores dinâmicos para: período de vendas (mês/ano de início e fim), categoria, canal de venda, região e vendedor. Qualquer alteração nos seletores SHALL propagar instantaneamente para todos os cartões de KPI, gráficos e tabelas.

#### Scenario: Filtragem por Região e Canal de Venda
- **WHEN** o usuário seleciona a região `Nordeste` e o canal de venda `Site Próprio` na barra de filtros
- **THEN** todos os KPIs, gráficos e a tabela SHALL atualizar instantaneamente suas informações para exibir apenas as vendas da Região Nordeste ocorridas no Canal de Venda do Site Próprio.

### Requirement: Cartões de KPI com Variação Temporal
O painel SHALL exibir cinco cartões superiores de KPI: Receita Total, Lucro Total, Margem de Lucro (%), Ticket Médio e Total de Pedidos. Cada cartão SHALL exibir o valor principal em destaque e, abaixo dele, a variação percentual em relação ao período correspondente anterior, acompanhado de uma seta direcional e cor semântica (verde para aumento em receita/lucro/ticket/pedidos e margem; vermelho para redução).

#### Scenario: Visualização de KPI de Receita com queda de vendas
- **WHEN** os dados mostram que a receita do período selecionado é inferior à do período anterior
- **THEN** o card de Receita Total exibe o valor absoluto atualizado e a variação em percentual negativo na cor vermelha acompanhado de uma seta para baixo (↓).

### Requirement: Painel de Gráficos Recharts
O dashboard SHALL exibir oito gráficos interativos com componentes Recharts responsivos:
1. Evolução mensal de Receita vs Lucro (Gráfico de linha/área de eixo duplo ou barras empilhadas).
2. Receita por Categoria (Gráfico Donut com legenda interativa).
3. Receita por Canal de Venda (Gráfico de Barras verticais com gradiente de preenchimento).
4. Receita por Região (Gráfico de Barras horizontais ordenadas).
5. Top 10 Produtos (Gráfico de Barras horizontais com labels de valor nos eixos).
6. Evolução da Margem de Lucro (Gráfico de Área suave com preenchimento gradiente).
7. Forma de Pagamento (Gráfico Donut/Pizza limpo e minimalista).
8. Ranking de Vendedores (Gráfico de barras do top 5 com as pontuações e fotos/ícones fictícios de perfil).

#### Scenario: Interação com gráfico de Evolução Mensal
- **WHEN** o usuário passa o mouse (hover) sobre um ponto do gráfico de evolução mensal
- **THEN** uma tooltip personalizada de alto contraste SHALL surgir exibindo os valores exatos de Receita e Lucro formatados em moeda brasileira (R$) com duas casas decimais.

### Requirement: Tabela de Resumo Mensal Detalhado
O dashboard SHALL exibir uma tabela final contendo a consolidação de cada um dos 18 meses, com colunas para Mês, Receita Total, Custo Total, Lucro Total e Margem de Lucro (%). A tabela SHALL permitir ordenação por qualquer coluna e paginação/pesquisa.

#### Scenario: Ordenação por Margem de Lucro
- **WHEN** o usuário clica no cabeçalho da coluna "Margem de Lucro (%)" na tabela de resumo mensal
- **THEN** as linhas da tabela são reordenadas de forma crescente ou decrescente de acordo com o percentual de margem, facilitando a identificação dos meses mais e menos rentáveis.
