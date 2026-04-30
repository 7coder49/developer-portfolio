# developer-portfolio
Personal developer portfolio showcasing my projects, technical skills, experience, and professional journey in full-stack web and mobile application development.

## GitHub Pages deployment

This project is configured for static export and deploys through GitHub Actions.

The workflow file is:

- `.github/workflows/pages-deploy.yml`

On every push to `main`, GitHub Actions:

1. Installs dependencies.
2. Builds the static Next.js site.
3. Uploads the `out` directory to GitHub Pages.
4. Publishes the site to your repository Pages URL.

Before enabling it in GitHub, make sure Pages is set to "GitHub Actions" in the repository settings.

For local development, use `.env.local` with:

```env
NEXT_PUBLIC_BASE_PATH=/developer-portfolio
```
