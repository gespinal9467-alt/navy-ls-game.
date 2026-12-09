# LS Academy RPG V12.1

An unofficial logistics training RPG. The sample requisitions, watch records and forms are fictional. V12.1 upgrades the exact uploaded V12 game and keeps its browser save keys.

## Deploy to GitHub Pages

1. Export a player backup from **Personnel access** if you already have V12.1. For an existing V12 installation, retain the same browser profile and origin so the game can read the existing save. A site on a different hostname cannot access that save.
2. Extract the ZIP. Copy its **contents** into the GitHub Pages publishing folder so `index.html`, `.nojekyll`, and the `pdfjs/` folder are at the published root. For an existing repository, replace the previous deployment files and remove publication files superseded or omitted in [PUBLICATIONS.md](PUBLICATIONS.md). GitHub’s web uploader can have smaller per-file limits than Git; use a Git client for the larger PDFs.
3. Commit and push the changes. In the repository’s **Settings → Pages**, select **Deploy from a branch** and the branch and root (or `/docs`) folder where you put the files. Open the HTTPS Pages link once the deployment succeeds. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
4. Open **Developer Diagnostics → Run diagnostics**. Refresh once if the service worker is still installing. Once the game is ready, go to the **Academy publication library**, open a PDF and choose **Save PDF for offline reading** for each document you want to retain. Reopen the game with networking disabled to check the installed cache.

On iPhone, open the HTTPS site in Safari and use **Share → Add to Home Screen**. Browser data and cached documents can be cleared or evicted by the operating system. A DOCX can be converted to PDF locally using a tool such as Word and then imported into its catalog entry.

## Optional Supabase accounts and cloud saves

1. Create a Supabase project. In its SQL Editor, run `supabase-setup.sql` once to create the save table, owner read policy and version-checked save function.
2. Enable email/password in Supabase Auth, keep email confirmation enabled, and set the project Site URL to the live GitHub Pages URL.
3. Edit `cloud-config.js` with the HTTPS project URL and its **publishable** key (starts with `sb_publishable_`). Keep administrative and secret keys out of GitHub Pages. Commit and redeploy.
4. Open **Personnel access**. Create an account, confirm the email, and sign in. Choose **Save this device to cloud** to establish the initial version. While signed in, the game checks for local changes every 15 seconds and uploads when connected. The cloud service rejects an update if another signed-in device changed the saved revision. From another device, use **Restore cloud save on this device** after exporting any local progress you want to keep.
5. Test sign-in, restore and concurrent edits with two browser profiles before announcing cloud availability. Each browser uses a shared local career save for the site. Sign-out ends the cloud session while the browser retains its local career. Imported PDF files stay on the importing device.

Without configuration, the career, offline play, and JSON backups are available. Live Supabase provisioning and end-to-end account testing require your project URL and publishable key. [Supabase keys](https://supabase.com/docs/guides/getting-started/api-keys) · [Supabase row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security)

See [CHANGELOG.md](CHANGELOG.md), [PUBLICATIONS.md](PUBLICATIONS.md), and [VERIFICATION.md](VERIFICATION.md).

## Browser upload deployment

NAVSUP P-485 Vol I Rev 9 is stored in two parts because the GitHub browser upload limit is 25 MiB per file. The reader verifies the original SHA-256 and produces the complete, byte-identical PDF for reading, download and offline save.
