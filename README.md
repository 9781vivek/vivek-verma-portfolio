# Resume portfolio

A responsive, static resume and portfolio built with React and Vite. It needs no database, API keys, or paid hosting and can be deployed to GitHub Pages.

## Personalize it first

Your profile content lives in [`src/resume.js`](./src/resume.js). Review it for accuracy and edit any details you want to change before publishing. You can add or remove service offerings, delivery steps, experience, education, project, and skill entries by editing the arrays in that file. Replace [`src/vivek-profile.jpeg`](./src/vivek-profile.jpeg) to change the hero portrait, or [`src/vivek-wordmark.png`](./src/vivek-wordmark.png) to change the header logo. Update the page title and description in [`index.html`](./index.html) if you change the role or name.

The **Print / Save PDF** button opens your browser's print dialog. Choose **Save as PDF** to make a printable copy.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Free hosting with GitHub Pages

1. Create a **public** repository on GitHub.
2. From this project folder, connect it to your repository and push the `main` branch:

   ```sh
   git add .
   git commit -m "Add resume portfolio"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. In the GitHub repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
4. Open **Actions** and wait for **Deploy resume site** to finish. The live URL will appear under **Settings → Pages** and look like `https://your-account.github.io/your-repository/`.

The site publishes your profile details, including the contact information in `src/resume.js`. Review that information before pushing the repository.

The workflow is in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). The Vite build uses relative asset paths so it works from a GitHub Pages project URL.
