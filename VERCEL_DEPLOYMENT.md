# Vercel Deployment Configuration

## Environment Variables

To ensure the app works correctly on Vercel, set the following environment variable in your Vercel project settings:

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add a new variable:
   - **Name**: `VITE_BASE_PATH`
   - **Value**: `/`
   - **Environment**: Production, Preview, Development (select all)

Alternatively, the app will automatically detect if it's running on Vercel by checking the hostname and use `/` as the base path.

## Build Configuration

The `vercel.json` file is already configured to handle client-side routing. The build process will:
- Use `/` as the base path when building on Vercel (detected via `process.env.VERCEL`)
- Use `/React-App/` as the base path for GitHub Pages

## Troubleshooting

If you see 404 errors for assets:
1. Make sure `VITE_BASE_PATH` is set to `/` in Vercel
2. Check that `vercel.json` exists in your project root
3. Verify the build output shows assets at the root path (not `/React-App/assets/`)

