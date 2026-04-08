# Al Ain Farms — site Canada (Next.js)

Site marketing multilingue **English**, **Français**, **العربية** para apoio à entrada no Canadá. Identidade premium (navy `#1E396C`, vermelho `#DD2227`, dourado `#C9A84C`).

## Requisitos

- Node 18+
- npm

## Comandos

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) — o middleware redireciona para `/en`.

```bash
npm run build
npm start
```

## Traduções

Ficheiros em `messages/en.json`, `messages/fr.json`, `messages/ar.json`. Chaves aninhadas (ex.: `products.items.appleJuice.name`).

## Imagens de produto (vidro / Gemini)

Com os ficheiros `Gemini_Generated_Image_*.png` em `../imagens/`, execute:

```bash
npm run sync-products
```

Isto copia para `public/products/*.png`. O mapeamento está em `scripts/sync-gemini-products.mjs`.

## Logótipo

`public/logo.svg` é cópia de `../imagens/logo.svg`. Atualize a cópia quando o master mudar.

## Compliance

Texto no rodapé e em `messages/*`: mockups e claims podem ser conceptuais. **Revisão legal** obrigatória antes de campanha pública no Canadá (ACIA, Santé Canada, etiquetagem FR/EN).

## Variável de ambiente (opcional)

`NEXT_PUBLIC_SITE_URL=https://alainfarms.com` para metadados canónicos em produção (ajuste `src/app/[locale]/layout.tsx` se quiser ler desta variável).
