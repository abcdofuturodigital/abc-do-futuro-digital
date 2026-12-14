# Kit Alfabetização — ABC do Futuro Digital

Landing page do Kit Alfabetização, desenvolvida com Vue 3 e Vite.

## Requisitos

- Node.js 18 ou superior
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

O comando `npm run build` gera a versão de produção na pasta `dist/`.

## Publicação na Hostinger

1. Execute `npm run build`.
2. No hPanel, abra o Gerenciador de Arquivos do domínio `abcdofuturodigital.com.br`.
3. Entre em `public_html/kit-alfabetizacao` (crie a pasta se necessário).
4. Envie o conteúdo de dentro da pasta `dist/` para essa pasta.
5. Confira a página em `https://abcdofuturodigital.com.br/kit-alfabetizacao/` e teste os links de compra.

O projeto usa `base: './'` no Vite para permitir publicação em subpasta.

## Estrutura

```
src/
├── assets/                 # Imagens e módulos JS que fornecem as imagens
│   └── styles/
│       └── main.css        # Estilos globais e das seções
├── components/
│   └── sections/           # Componentes de cada seção da landing page
├── config/
│   └── product.js          # Preço e URL centralizados do checkout
├── pages/
│   └── HomePage.vue        # Composição e ordem das seções da página inicial
├── App.vue                 # Componente raiz
└── main.js                 # Inicialização do Vue e importação dos estilos
```

## Organização e decisões

- Cada seção da landing page permanece em seu próprio componente dentro de `src/components/sections/`.
- `src/pages/HomePage.vue` define a ordem em que as seções aparecem.
- Preço e URL do checkout ficam centralizados em `src/config/product.js`, evitando divergências entre os botões.
- Os módulos de imagem em `src/assets/` foram preservados.
- Componentes que ainda não aparecem na página principal também foram preservados. Eles podem ser reaproveitados sem precisar recuperar versões antigas.
- O projeto possui uma única página. Por isso, não foi adicionada uma biblioteca de roteamento desnecessária. Quando houver outras páginas com URLs próprias, será possível introduzir o Vue Router.

## Manutenção

- **Textos e conteúdo:** edite o componente correspondente em `src/components/sections/`.
- **Ordem das seções:** edite `src/pages/HomePage.vue`.
- **Preço e checkout:** edite `src/config/product.js`.
- **Estilos:** edite `src/assets/styles/main.css`.
- **Imagens:** mantenha os módulos existentes em `src/assets/` ou substitua-os preservando os nomes e o formato de exportação.

Depois de qualquer alteração, execute `npm run build` antes de publicar novamente.
