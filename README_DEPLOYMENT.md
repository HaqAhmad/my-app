# Cloudflare Pages Deployment Guide

## Your site is already static and ready to deploy! 🎉

Since you're using static HTML files with Tailwind CDN, no build process is needed.

## Deployment Steps

### Option 1: Via GitHub (Recommended)

1. **Push your code to GitHub**
   ```bash
   cd /home/glorp/smilecrafts3d/my-app
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to https://dash.cloudflare.com/
   - Navigate to Pages > Create a project
   - Connect your GitHub repository
   
3. **Configure Build Settings**
   - **Framework preset:** None
   - **Build command:** (leave empty)
   - **Build output directory:** `public`
   - **Root directory:** `my-app` (if repo contains the parent folder)

4. **Deploy!**
   - Click "Save and Deploy"
   - Your site will be live in minutes at `your-project.pages.dev`

### Option 2: Direct Upload (Drag & Drop)

1. Go to Cloudflare Pages dashboard
2. Click "Create a project" > "Direct Upload"
3. Upload the entire `public/` folder
4. Done! Your site is live

## Custom Domain

To add your custom domain:
1. Go to your Pages project > Custom domains
2. Click "Set up a custom domain"
3. Follow the DNS configuration steps

## Environment URLs

- **Production:** `https://your-project.pages.dev`
- **Preview:** Every branch gets its own preview URL

## File Structure

```
public/
├── _headers          # Cache and security headers
├── _redirects        # URL redirects
├── index.html        # Homepage
├── about.html        # About page
├── buy.html          # Buy page  
├── library.html      # Library page
├── custom-request.html
├── data/
│   └── assets.json
└── downloads/
    └── *.txt files
```

## Performance Features

✅ Global CDN  
✅ Automatic HTTPS  
✅ Unlimited bandwidth  
✅ DDoS protection  
✅ Automatic caching  
✅ HTTP/3 & IPv6  

## Updating Your Site

With GitHub connected:
```bash
git add .
git commit -m "Update content"
git push
```

Cloudflare Pages will automatically rebuild and deploy!

## Local Development

To test locally:
```bash
npm start
# Opens at http://localhost:3000
```

## Notes

- The `_headers` file configures caching and security
- The `_redirects` file handles URL redirects
- All HTML files use Tailwind CDN (no build needed)
- Images are loaded from Google's CDN directly
