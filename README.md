# Kit Alfabetização — ABC do Futuro Digital

Página de vendas do **Kit Alfabetização** (Coordenação Motora → Vogais → Sílabas Simples + bônus Sílabas Complexas, R$ 29,90), construída com **Vue 3 + Vite**.

## Como rodar no seu computador

Pré-requisito: [Node.js](https://nodejs.org) instalado (versão 18 ou superior).

```bash
npm install     # instala as dependências (só na primeira vez)
npm run dev     # abre a página em modo de desenvolvimento (http://localhost:5173)
```

## Como gerar a versão final

```bash
npm run build   # gera a pasta dist/ com a página pronta
```

## Como publicar na Hostinger

1. Rode `npm run build` — isso cria a pasta **`dist/`**.
2. No hPanel da Hostinger, abra o **Gerenciador de Arquivos** do domínio `abcdofuturodigital.com.br`.
3. Entre em `public_html` e crie (se ainda não existir) a pasta **`kit-alfabetizacao`**.
4. Envie **todo o conteúdo de dentro da `dist/`** (o `index.html` e a pasta `assets/`) para dentro de `public_html/kit-alfabetizacao/` — não envie a pasta `dist` em si, e sim o que está dentro dela.
5. Ative o **SSL gratuito** no painel do site, se ainda não estiver ativo.
6. Acesse `https://abcdofuturodigital.com.br/kit-alfabetizacao/` e confira se a página abre e se o botão leva ao checkout da Hotmart.

> O projeto já está configurado com `base: './'` no `vite.config.js`, então a página funciona dentro de subpasta sem precisar ajustar caminhos.

## Estrutura do projeto

```
kit-alfabetizacao-vue/
├── index.html              # título, fontes e meta description
├── package.json
├── vite.config.js
└── src/
    ├── main.js             # ponto de entrada
    ├── App.vue             # monta as seções da página
    ├── style.css           # estilos de toda a página
    ├── assets/             # capas, páginas reais e Prof. Bia
    └── components/
        ├── HeroSection.vue       # topo: título, preço e capas
        ├── DorSection.vue        # dores de pais e professoras
        ├── KitSection.vue        # os 3 cadernos + bônus
        ├── PaginasSection.vue    # galeria de páginas reais
        ├── ParaQuemSection.vue
        ├── RecebeSection.vue     # como recebe (e-mail)
        ├── OfertaSection.vue     # oferta + WhatsApp
        ├── GarantiaSection.vue   # garantia de 7 dias
        ├── FaqSection.vue        # perguntas frequentes
        ├── FinalSection.vue      # chamada final
        ├── RodapeSection.vue
        └── CtaFixo.vue           # botão fixo no celular
```

## Para editar

- **Textos**: edite o componente da seção correspondente em `src/components/`.
- **Preço e links** (Hotmart/WhatsApp): aparecem em `HeroSection.vue`, `OfertaSection.vue`, `FinalSection.vue` e `CtaFixo.vue`.
- **Imagens**: substitua os arquivos em `src/assets/` mantendo os mesmos nomes.
- Depois de qualquer edição, rode `npm run build` de novo e reenvie o conteúdo da `dist/` para a Hostinger.
