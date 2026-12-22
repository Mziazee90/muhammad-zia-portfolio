# Muhammad Zia — Creative Portfolio

A responsive one-page portfolio for video editing, graphic design and content creation. The first version includes original concept artwork so the project gallery feels complete while the real work is being collected. Each sample is marked as a concept study.

## Run it locally

You need Node.js and pnpm. From the project folder:

~~~sh
pnpm install
pnpm dev
~~~

Open the local URL printed in the terminal, usually http://localhost:5173.

To create a production build:

~~~sh
pnpm run build
~~~

## Update the portfolio

- Edit project titles, descriptions, categories and image paths in src/data/projects.ts.
- Put replacement artwork in public/projects/ and update its path in the project data.
- The sample gallery entries are concept placeholders. Replace them with real work before publishing.
- The contact button opens an email draft addressed to Muhammad Zia. Social links are omitted until you have the profiles you want to share.
- Change the page title and search description in index.html.

## Project map

- src/sections/ contains the homepage sections.
- src/components/ contains reusable navigation, project cards, animation wrappers and other shared elements.
- src/data/projects.ts is the editable gallery content.
- src/index.css defines the shared colors, type and reset styles.
- src/App.css contains the page layout, responsive rules and interactions.
- public/projects/ contains the local placeholder artwork.

Animations use Motion for React and respect the visitor’s reduced-motion setting. The gallery filters, project detail dialogs, mobile navigation and FAQ accordions are interactive.

## Prepare for Cloudflare Pages

The production build is static and writes to `dist/`. The site uses root-relative local image paths and hash links between homepage sections, so it does not need a custom domain, server functions or a rewrite file. Keep the root-level `404.html` absent so Pages keeps its default single-page-app fallback.

Use these settings when creating a Git-connected Pages project:

- Framework preset: **React (Vite)**
- Root directory: leave blank
- Build command: `pnpm run build`
- Build output directory: `dist`
- Production branch: `main`
- Node.js: pinned by `.node-version`
- Build variable: `PNPM_VERSION=11.25.0` (matches the package manager used for the verified local build)

The `.node-version` file and `PNPM_VERSION` variable keep the Cloudflare build tools aligned with the versions used locally. No project secrets or environment variables are needed for this site.

## GitHub and Cloudflare deployment steps

1. Create an empty GitHub repository. Do not initialize it with a README, `.gitignore` or license because this project already has those files.
2. In the project folder, stage and commit the local files, add the GitHub repository as `origin`, and push the `main` branch.
3. In Cloudflare, open **Workers & Pages**, choose **Create application**, continue to **Cloudflare Pages**, and select **Import an existing Git repository**.
4. Connect GitHub, select the repository, and set the build options above. Choose the **Free** plan if prompted and a project name for its free `<project-name>.pages.dev` address. Do not add a custom domain or paid add-on.
5. Review the deployment settings before selecting **Save and Deploy**. This step starts the first public deployment, so stop before this button until you are ready to publish.
6. After deployment, open the Pages URL and refresh the homepage and section links such as `/#work` and `/#contact`. Check the gallery images and the contact email link.

Cloudflare Pages can rebuild the site from the connected GitHub branch after later pushes. Do not choose Direct Upload if you want GitHub-based automatic deployments; Cloudflare documents it as a separate project setup that cannot later be switched to Git integration.
