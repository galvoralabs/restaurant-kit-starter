# Deployment

```bash
npm run build
```

Deploy the `dist/` folder.

## Vercel

1. Push repo to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Framework: **Vite**
4. Build: `npm run build` · Output: `dist`

## Netlify

Build command: `npm run build` · Publish directory: `dist`

## Custom domain

Add DNS records from your host (CNAME) and enable HTTPS.

See Pro docs for a detailed checklist after you upgrade.
