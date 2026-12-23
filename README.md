# Laviky Lavanderia

Redesign da página institucional da Laviky, em Valinhos. A página abre diretamente no navegador e usa arquivos estáticos.

## Arquivos

| Caminho | Responsabilidade |
|---|---|
| `index.html` | Cabeçalho, abertura, serviços, delivery, contato e rodapé |
| `styles.css` | Paleta, tipografia, componentes e comportamento responsivo |
| `site.js` | Filtros de serviço e anúncio do resultado a leitores de tela |
| `assets/` | Logotipos, foto da abertura, duas capas e artes dos serviços |

## Identidade visual

| Cor amostrada | Origem | Uso |
|---|---|---|
| `#153057` | Faixa de serviços em `face-07.png` | Abertura, rodapé e filtro selecionado |
| `#0070B8` | Faixa da arte de passadoria | Botões e links |
| `#0079B6` | Gota no logotipo de menu | Cor presente no logotipo original |
| `#D72252` | Faixa da arte de aluguel de toalhas | Marcadores de destaque |
| `#FFFFFF` | Faixa branca na arte de toalhas | Fundo e texto invertido |

O azul-gelo `#EDF5FB` é um tom de apoio escolhido para o site. Os títulos em caixa alta e peso muito alto das artes lembram fontes geométricas de exibição. A página usa Montserrat 800–900 como aproximação e Inter para leitura. O desenho itálico do logotipo vem dos PNGs fornecidos. Os arquivos de imagem não identificam as fontes originais. Se o navegador estiver sem acesso às fontes externas, o CSS usa fontes de sistema.

## Abrir e levar ao repositório

1. Extraia o ZIP e abra `index.html` no navegador. Mantenha a pasta `assets` no mesmo nível que o HTML.
2. No clone de `laviky-v2`, crie uma branch com `git switch -c redesign/laviky`.
3. Para avaliar em paralelo à home existente, copie `index.html`, `styles.css`, `site.js` e `assets/` para `public/redesign/`. Rode `npm install` e `npm run dev` a partir da raiz do projeto. Abra `http://localhost:3000/redesign/index.html`.
4. Para transformar a proposta na home do Next.js, migre o conteúdo de `main` para `src/app/page.tsx` e divida as seções conforme o quadro abaixo. O cabeçalho e o rodapé da proposta substituem os componentes compartilhados quando você fizer a integração.
5. Antes de publicar, confirme com a lavanderia o WhatsApp, os serviços em oferta e a cobertura do delivery. As artes de tapetes e vestidos mantêm preços antigos impressos nas imagens e estão identificadas na página como campanhas anteriores.

## Estrutura sugerida no Next.js

| Destino | O que migrar |
|---|---|
| `src/app/page.tsx` | Composição de abertura, serviços, delivery e contato |
| `src/app/globals.css` | Tokens de cor, tipografia e regras do layout. Reconciliar estilos globais existentes. |
| `src/components/layout/Navbar.tsx` e `Footer.tsx` | Navegação, logotipos e links compartilhados |
| `src/components/sections/ServiceGrid.tsx` | Grade e estado dos filtros, com `'use client'` |
| `src/data/services.ts` | Categoria, título, imagem, descrição e mensagem de orçamento por serviço |
| `public/laviky/` | Imagens. Atualizar referências para `/laviky/nome-do-arquivo`. |

Ao migrar o HTML para JSX, converta `class` para `className` e leve o filtro para o estado do componente. A versão estática usa links de WhatsApp, telefone, Instagram e Google. Os cliques abrem os canais correspondentes para o visitante.


## Prévia de apresentação V3 · 10/12/2026
Abra `index.html` diretamente no navegador. Esta versão local tem `noindex,nofollow`; não publicar sem confirmar contatos, condições comerciais, autorização de uso das imagens e hospedagem.
- Os preços vigentes ficam em texto no HTML para poder atualizá-los sem editar a fotografia. Vestidos de noiva a partir de R$ 160,00 e limpeza de tapetes R$ 35,00/m². A arte de tapetes com preço vencido fica preservada em “Ver arte anterior (valor antigo)”.
- Para adicionar um antes e depois, copie um bloco `figure.result-card` dentro de `#antes-depois`, coloque a imagem em `assets/` e atualize o arquivo, o texto alternativo, as dimensões, o título e a mensagem do WhatsApp. Para substituir, atualize o mesmo bloco; não é preciso mexer no JavaScript.
- As três fotos atuais funcionam sem carrossel, bibliotecas ou carregamento externo. Revisar etiquetas identificáveis nas fotos e os dados impressos das capas antes de autorizar a publicação.


## Navegação, sustentabilidade e referências · 10/12/2026
- Links web externos usam `target="_blank" rel="noopener noreferrer"` e `aria-describedby="new-tab-description"`. Links internos de seção continuam sem target. O telefone usa `tel:`, com indicação de que a discagem depende do aplicativo configurado.
- A seção de sustentabilidade registra apenas práticas informadas pela Laviky: tratamento para reuso de água e placas solares. Não declarar porcentagens, certificações ou cobertura integral de energia sem comprovação.
- Padrão reutilizável: HTML semântico, fotos responsivas com dimensões e carregamento tardio, zoom discreto no desktop, entrada opcional com IntersectionObserver e Web Animations, respeitando prefers-reduced-motion. Mantenha o conteúdo visível mesmo sem JavaScript; adicione data-laviky-reveal apenas a blocos não críticos.
- [Ecolav Campinas](https://www.ecolavcampinas.com.br/): Bootstrap Carousel, enquadramento object-fit: cover, WOW/Animate.css e lightbox; referência de hierarquia e imagem responsiva. [LavPop](https://www.lavpop.com.br/): marcações Swiper, entradas WOW/Animate.css e loading lazy/decoding async; referência de blocos de diferenciais e movimento curto. Adaptados os princípios, sem copiar imagens, marca, código ou dependências.
