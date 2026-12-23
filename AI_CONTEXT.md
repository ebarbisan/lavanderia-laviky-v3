# AI_CONTEXT.md — laviky-v3

## Protocolo de Leitura
- Arquivos existentes são INTACTOS (Read-Only).
- Checklist de segurança aplicado antes de inspecionar conteúdo sensível.
- Zero invenção: dados não comprovados marcados como [PENDENTE DE CONFIRMAÇÃO].

## Objetivo Final
Versão 3 do site institucional da Lavanderia Laviky — possível versão alternativa ou iterativa do laviky-v2. Contém `laviky-site-codigo.zip`, `site.js` e `styles.css`.

## O Porquê
Pode representar uma iteração intermediária entre o vetor Java original e o Next.js v2, ou um branch de exploração de features diferentes. A série Laviky (v1 Java, v2 Next.js, v3) sugere evolução contínua do projeto.

## O Como
- **Conteúdo:** `site.js` (configuração de rotas), `styles.css` (estilos), `laviky-site-codigo.zip` (código fonte compactado)
- **Framework:** Provavelmente Next.js (baseada na nomenclatura da série Laviky)
- **Deploy:** Provavelmente Vercel (padrão da família Laviky)
- **Observação:** Este diretório não é um repositório Git — os arquivos podem ser um snapshot ou export de uma versão específica.

## Estrutura
```
laviky-v3/
├── .claude/                      (agents e skills — vistas anteriormente)
│   └── agents/
│   └── skills/
├── .next/                        (build output, se aplicável)
├── node_modules/                 (dependências, se Next.js)
├── package.json                  (possivelmente inexistente ou simplificado)
├── package-lock.json
├── CLAUDE.md
├── README.md                     (ausente ou simplificado)
├── site.js                       (rotas e configuração)
├── styles.css                    (estilos globais)
├── assets/                       (imagens, ícones)
├── public/                       (assets públicos)
└── tests/                        (testes, se existirem)
```

## Estado/Riscos
- **Risco medio:** Não sendo um repositório Git, o histórico de mudanças não está disponível. Qualquer modificação requer revisão manual do `site.js` e `styles.css`.
- **Risco baixo:** Arquivos estáticos — baixo risco de secret exposure.
- **Risco medio:** Dependência do npm — verificar se as dependências precisam ser instaladas (`npm install`).
- **Pendente de confirmação:** Determinar se laviky-v3 é um branch, snapshot, ou versão independente do v2. Se for um branch, pode ser mergido ou excluído.

## MCPs/Skills Aplicáveis
- `nextjs-tailwind-ux` (skill): Se for um projeto Next.js — builds and improves professional websites.
- `cartographer:map` (skill): Para mapear dependências se houver código significativo.
- `ui-ux-pro-max:design` (skill): Para design tokens e slide generation se houver materials de design.

## Questionário de Lacunas (curtas e objetivas)
1. Laviky-v3 é um branch do git, um snapshot ou uma versão independente? (branch / snapshot / independente)
2. O código-fonte está completo ou partes foram removidas/arquivadas?
3. Há dependências npm que precisam ser instaladas?
4. Este diretório já foi ou será importado no repositório laviky-v2?

---