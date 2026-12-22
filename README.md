# Profit Lab website

The entire public website lives in `docs/`. Open `docs/index.html` in a browser to preview it. No install, build command or framework is required. The primary address is [profitlabco.com](https://profitlabco.com/).

## Before changing the live site

1. In [Cloudflare](https://dash.cloudflare.com/), open **Workers & Pages**. Find what serves `profitlabco.com` and `www.profitlabco.com`. Record the project type, connected repository, production branch, build settings, domain mappings and website DNS records. Keep the old repository and deployment available.
2. Check for integrations you need to carry forward, such as redirects, analytics, forms, admin pages or API routes. This package covers the public one-page site. It includes no admin app, tracking script or server-side API.
3. Choose the inquiry option below. Test on a temporary address before moving either hostname. A private GitHub repository keeps the source private on GitHub. Published site files and standard preview URLs can still be viewed by visitors.

## Set up inquiries

**Email is ready by default.** Request a call scrolls to the contact section. Email Profit Lab opens a draft to `mike@profitlabco.com` in the visitor’s email app. The visitor decides when to send it. A visible address is available for copying.

**To accept inquiries directly on the page**, edit `docs/settings.js`. Place your [Web3Forms public access key](https://docs.web3forms.com/getting-started/installation) between the empty quotes and save. Confirm the form routes to the correct inbox. Everything in this file is public, so keep passwords, secret tokens and private API keys out of it. Leave the quotes empty to return to email-only mode.

The optional form asks for a name, email, optional business name and service. It sends those details to Web3Forms. Review any domain restrictions there. Use a test name and an email you control, check inbox delivery and confirm the reply address. Avoid client or tax data. Test again from your own domain after launch.

## Recommended path with GitHub and Cloudflare Pages

### 1. Put the files in GitHub

For a separate test site, create a [new GitHub repository](https://github.com/new), for example `profitlab-website`. Private works. You can initialize it with a README to create the first branch.

Extract the ZIP. In the repository root, choose **Add file → Upload files**. Drag the whole `docs` folder, including its contents. You can include this README and the optional Worker example at the root. Commit to `main` in the new repository. Confirm that GitHub shows `docs/index.html` exactly one folder below the root. Avoid uploading the ZIP itself or an extra enclosing folder.

**If reusing a live repository**, create a separate branch first. Check whether it already uses `docs/` for something else. Avoid overwriting existing files, workflows or server code. A commit to the live branch can publish right away. If existing settings expect Vite or a different output folder, use a separate test project or test locally before changing the production settings.

### 2. Deploy the test site

In **Workers & Pages → Create application**, follow the link to **Pages** at the bottom, then choose **Import an existing Git repository**. Connect GitHub, grant access to the intended repository, select it and enter the settings below.

| Cloudflare Pages setting | Value |
| --- | --- |
| Production branch | `main` for a new repository, or the branch containing this release |
| Framework preset | None |
| Build command | Leave blank |
| Build output directory | `docs` |
| Root directory | Leave at the repository root |
| Environment variables | None required |

Choose **Save and Deploy**. Open the assigned `pages.dev` URL. Check the logo, photo, navigation, statements, contact section, and the mobile menu. Test the selected inquiry method. Only the contents of `docs/` should be public. If the site returns a 404, verify the branch, output setting and the location of `docs/index.html`.

### 3. Go live

**If the same Git-connected Pages project already serves the domain**, keep its custom domains and DNS intact. Use the repository connected to that project. When the files are ready on the intended branch, apply the settings above and trigger deployment of that revision. Check the resulting production deployment before removing any old files.

**If moving to a new Pages project**, verify that the domain is active in the same Cloudflare account as the Pages project. If another project or Worker owns a hostname, record its mapping and resolve that conflict at the planned switch. Keep the old site available for recovery. Reassigning a hostname can involve a short interruption.

In the destination Pages project, go to **Custom domains → Set up a custom domain**. Add `profitlabco.com` and then `www.profitlabco.com` separately, or retain an existing working www redirect. Start from the project and review the proposed DNS changes. Only replace the previous website targets for these hostnames. Leave mail records, including MX, SPF, DKIM and DMARC, and unrelated services intact. If the domain uses different nameservers, plan the DNS migration separately before switching.

Wait for the domains to be active. Check both HTTPS addresses in a private browser window and on a phone. Confirm that each shows the new site or reaches the preferred address. If you add a www redirect, preserve paths and query strings. The canonical URL and sitemap use the address without www.

## If your current project is a Cloudflare Worker

Use this alternative only if deploying to Workers. Pages can ignore `worker.example.jsonc`.

- For a standalone static Worker, copy `worker.example.jsonc` to `wrangler.jsonc` at the repository root. Change `name` to exactly match the intended Worker. Keep `assets.directory` set to `./docs`.
- Connect the repository under **Workers & Pages**. Set the root to the repository root, leave the build command empty and use `npx wrangler deploy` as the deploy command. Test with a separate Worker on its temporary address before changing live routing.
- An existing Worker may also handle API requests, redirects or other services. Preserve that code, its bindings and its configuration. Review how it serves assets before merging this package. The example is for a static-only Worker.
- Keep existing domain mappings when reusing the same Worker. To connect a new Worker after testing, use **Settings → Domains & Routes → Add → Custom Domain** and handle existing hostname conflicts at the planned switch. Use one hosting destination per hostname.

## Edits and recovery

- **Copy and layout** live in `docs/index.html` and `docs/styles.css`. Navigation and the optional form use `docs/site.js`. Images, the logo and fonts are local in `docs/assets/`. Keep the font licenses with the files.
- **Future changes** can be reviewed in a branch preview before merging. With automatic deployments enabled, pushing to the connected production branch publishes an update.
- **Recovery on the same Pages project** is available under **Deployments**. Choose a successful earlier production deployment and roll back. Restore any changed build settings and fix or revert the Git commit before the next deploy.
- **Recovery after switching hosts** requires putting the saved website mappings back on the prior host and restoring the previous website DNS targets as needed. A rollback inside a new project cannot restore an old host. Verify both domains again.

## Reference guides

[GitHub upload](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Pages Git setup](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/) · [Pages domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Pages rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/) · [Workers static assets](https://developers.cloudflare.com/workers/static-assets/get-started/) · [Workers builds](https://developers.cloudflare.com/workers/ci-cd/builds/) · [Workers domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [Web3Forms FAQ](https://docs.web3forms.com/getting-started/faq)
