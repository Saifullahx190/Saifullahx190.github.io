# Saifullah — Developer Portfolio

Personal portfolio website for **Saifullah** (`Saifullahx190`), built with React, Vite, Tailwind CSS, and Framer Motion, pre-configured for **GitHub Pages** (`https://saifullahx190.github.io`).

## Quick Deploy to GitHub Pages

1. Create a public GitHub repository named **`Saifullahx190.github.io`**.
2. Extract this folder and push it to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio setup"
   git branch -M main
   git remote add origin https://github.com/Saifullahx190/Saifullahx190.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow will automatically build and publish your site to `https://saifullahx190.github.io`.

## Easy Customization

All personal details, bio, projects, certificates, and tech stack live in **`src/data/portfolioData.js`**:
- **Profile Photo:** Replace `public/avatar.svg` (or drop `public/avatar.jpg` and update `PROFILE.avatar`).
- **CV / Resume:** Place your PDF at `public/resume.pdf` and set `PROFILE.cvUrl = "/resume.pdf"`.
- **Contact Form:** Configured for `info.saifullahs@gmail.com` via FormSubmit. Submit one test message after deploying and click the one-time activation link sent to your inbox.
- **Social Links:** Add LinkedIn, Facebook, or Instagram in `src/components/SocialLinks.jsx`.
