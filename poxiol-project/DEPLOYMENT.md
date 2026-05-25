# POXIOL Deployment Guide (Cloudflare Pages + Namecheap)

This guide outlines the steps to deploy the POXIOL sportswear website to `poxiol.com`.

## 1. Prepare Code for GitHub
Since Cloudflare Pages deploys directly from GitHub, you need to push the code to a repository.

```bash
# Initialize git in the project folder
cd poxiol-website/team-uniform-os
git init
git add .
git commit -m "Initial commit: POXIOL Sportswear Platform"

# Link to your GitHub (Replace with your repo URL)
git remote add origin https://github.com/basketmanyork-design/poxiol-web.git
git branch -M main
git push -u origin main
```

## 2. Setup Cloudflare Pages
1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select the `poxiol-web` repository.
4. **Build settings**:
   - Framework preset: `Next.js`
   - Build command: `npm run build`
   - Build output directory: `.next`
5. **Environment variables** (IMPORTANT):
   - Add your Supabase credentials if used:
     - `NEXT_PUBLIC_SUPABASE_URL`: (your-url)
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: (your-key)
6. Click **Save and Deploy**.

## 3. Connect Namecheap Domain
1. In Cloudflare Pages, go to the **Custom domains** tab for your project.
2. Click **Set up a custom domain** and enter `poxiol.com`.
3. Cloudflare will provide DNS instructions.
4. Log in to [Namecheap](https://www.namecheap.com/).
5. Go to **Domain List** > **Manage** > **Nameservers**.
6. Change "Namecheap BasicDNS" to **Custom DNS**.
7. Enter the two Cloudflare Nameservers provided in step 2.
8. Wait 1-24 hours for DNS propagation.

## 4. Next.js 15 Compatibility
Cloudflare Pages supports Next.js 15. Ensure your Node.js version is set to **18 or 20** in the Cloudflare Pages build settings (Settings > Build & deployments > Toolchain).
