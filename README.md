# ALM Gömrük

This repository deploys two independent apps from one Vercel project:

- Academy: `https://alm-gomruk.vercel.app/akademiyasi/#`
- Assessment: `https://alm-gomruk.vercel.app/asestati/#`

The app source stays separate in `gomruk-akademiyasi/` and `gomruk-asestati/`.
They share one Vercel deployment and the same environment variables, while
their Redis records, Blob files, browser sign-ins, and local test sessions are
kept in separate app namespaces. Existing Academy Redis keys and Blob paths
remain unchanged.

## Vercel setup

Create or update one Vercel project for this GitHub repository:

1. Set **Root Directory** to `.` (the repository root), not either app folder.
2. Keep the root `vercel.json` build settings: `npm run build`, output `dist`.
3. Connect one Upstash Redis database and one Vercel Blob store to this project.
   The same `KV_REST_API_URL`, `KV_REST_API_TOKEN`, and `BLOB_READ_WRITE_TOKEN`
   are used by both apps; server-side namespaces keep their content separate.
4. Set `APP_PASSWORD` in the project environment variables. Optional Microsoft
   Word-to-PDF settings (`MS_CLIENT_ID` and `MS_CLIENT_SECRET`) are also shared
   as configuration, while each app has its own connected account data.
   If Microsoft sign-in is enabled, register both callback URLs in the Entra
   app: `/api/ms/callback` and `/asestati/api/ms/callback` on this domain.
5. Deploy the project. Do not create a second Vercel project for either app or
   set the Vercel Root Directory to a child folder.

The build creates both static apps in `dist/akademiyasi` and `dist/asestati`.
The Vercel API functions route each app's requests to a separate data namespace.

## Local development

Use the individual app folders for independent UI work:

```powershell
cd gomruk-akademiyasi
npm install
npm run dev
```

```powershell
cd gomruk-asestati
npm install
npm run dev
```

To run the same combined build used by Vercel from the repository root, run
`npm install` and then `npm run build`.
