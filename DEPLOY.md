# How to put this website online

This guide is written for a first-time user. Follow the parts in order.
You need: a GitHub account, about 30 minutes, and your email inbox.

- **Part A**: put the code on GitHub (GitHub stores your code)
- **Part B**: publish it with Vercel (Vercel turns the code into a live website, for free)
- **Part C**: turn on the contact form (Resend)
- **Part D**: how to update the site later
- **Part E**: add your own domain name (later, optional)
- **Part F**: after launch

---

## Part A: Put the code on GitHub

### Step A1: Create an empty repository

A "repository" (repo) is a folder for code on GitHub.

1. Go to **https://github.com** and sign in (or click **Sign up** to create a free account).
2. Go to **https://github.com/new**.
3. **Repository name**: type `minhaz-portfolio`.
4. Choose **Public** (anyone can see the code) or **Private** (only you). Both work with Vercel.
5. **Important**: leave everything under "Initialize this repository with" **empty**.
   Do **not** add a README, .gitignore or license. The repo must be empty.
6. Click **Create repository**.

### Step A2: Get the code into it (choose ONE option)

#### Option 1 (easiest): Claude pushes it for you

1. Go to **https://claude.ai/connect-github** and connect your GitHub account.
2. When GitHub asks which repositories Claude may access, choose **Only select repositories**,
   pick **minhaz-portfolio**, and confirm.
3. Tell Claude your GitHub username. Claude will connect the repo and, after you say yes,
   upload ("push") all the code. When it is done, refresh your repo page on GitHub:
   you will see all the folders and files.

#### Option 2: Upload the files yourself in the browser

1. Download the zip file Claude sent you (`minhaz-portfolio.zip`) and unzip it.
2. Make hidden files visible, because `.gitignore` and `.env.example` start with a dot:
   - **Windows**: in File Explorer, click **View → Show → Hidden items**.
   - **Mac**: in Finder, press **Cmd + Shift + .** (dot).
3. Open your empty repo page on GitHub and click the link **uploading an existing file**.
4. Open the unzipped `minhaz-portfolio` folder, select **everything inside it**
   (not the folder itself), and drag it into the browser window.
   Use Chrome or Edge, which keep the sub-folders.
5. Wait until all files are listed, then click **Commit changes** at the bottom.

---

## Part B: Publish with Vercel

### Step B1: Create a Vercel account

1. Go to **https://vercel.com/signup**.
2. When asked about your plan, choose **Hobby** (free, for personal projects).
3. Click **Continue with GitHub** and allow Vercel to use your GitHub account.

### Step B2: Import the project

1. On the Vercel dashboard, click **Add New…** → **Project**.
2. Under **Import Git Repository**, find **minhaz-portfolio** and click **Import**.
   - Don't see it? Click the link to adjust the GitHub permissions
     (something like "Adjust GitHub App Permissions"), allow access to `minhaz-portfolio`,
     then come back.

### Step B3: Settings before the first deploy

On the "Configure Project" screen:

1. **Framework Preset** should already say **Next.js**. Leave it.
2. **Root Directory**: leave as it is (`./`).
3. **Build and Output Settings**: don't change anything.
4. Open **Environment Variables** and add these, one at a time
   (type the name in **Key**, the value in **Value**, then click **Add**):

   | Key | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://minhaz-portfolio.vercel.app` |
   | `CONTACT_TO_EMAIL` | `mminhazur639@gmail.com` |
   | `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` |

   You will add `RESEND_API_KEY` later, in Part C. The site works without it;
   only the contact form waits for it.

5. Click **Deploy**.

### Step B4: Wait and open your site

1. The build takes about 1–2 minutes. When it is finished you will see a success screen.
2. Click **Continue to Dashboard**, then click the web address shown under **Domains**.
   That is your live website.

### Step B5: Check the web address (important)

Vercel chooses the address. It is often `https://minhaz-portfolio.vercel.app`,
but it can be different (for example `https://minhaz-portfolio-abc123.vercel.app`)
if that name is already taken.

If your address is different from what you typed in Step B3:

1. Go to your project → **Settings** → **Environment Variables**.
2. Find `NEXT_PUBLIC_SITE_URL`, click the **⋯** menu → **Edit**, paste your real address
   (with `https://`, without a `/` at the end), and **Save**.
3. Go to the **Deployments** tab, click **⋯** on the newest deployment → **Redeploy**.

Why: this address is used for Google, the sitemap and the preview picture
when someone shares your link. Changes to variables only apply after a redeploy.

### Step B6: Turn on visitor statistics (free)

1. In your project, open the **Analytics** tab.
2. Click **Enable**. After a few visits you will see page views and countries.

---

## Part C: Turn on the contact form (Resend)

1. Go to **https://resend.com** and sign up **with `mminhazur639@gmail.com`**.
   (While you use `onboarding@resend.dev` as the sender, Resend only delivers
   to the email address of your own Resend account.)
2. In Resend, open **API Keys** → **Create API Key**. Name it `portfolio`,
   permission **Sending access**, then create it.
3. **Copy the key now** (it starts with `re_`). Resend shows it only once.
   Never paste it into a chat, a file on GitHub, or anywhere public.
4. In Vercel: your project → **Settings** → **Environment Variables** → add
   Key `RESEND_API_KEY`, Value = your key → **Save**.
5. **Deployments** tab → **⋯** on the newest deployment → **Redeploy**.
6. Test: open your live site, scroll to **Contact**, send yourself a message.
   It should arrive in your Gmail within a minute (check **Spam** the first time).

If it fails, the form says so politely. The exact reason is in Vercel:
project → **Logs**, then search for `[contact]`.

---

## Part D: Updating the site later

Every change you save on GitHub makes Vercel rebuild the site automatically (about 1–2 minutes).

**Change text** (for example, after the Congress final):

1. On GitHub, open `src/data/content.ts`.
2. Click the **pencil icon** (Edit this file).
3. Change the text **between the quotes only**. Keep the quotes and commas.
4. Click **Commit changes** → **Commit changes**.
5. If Vercel shows a failed build (red), open it to read the error;
   usually a missing quote or comma. Fix it the same way.

**Add a photo, CV or cover image**:

1. On GitHub, open the folder (for example `public/images`).
2. Click **Add file** → **Upload files**, drag the file in, **Commit changes**.
3. Use exactly the file names listed in `TODO.md` (lowercase, no spaces).
   The site finds them automatically, with no code changes.

---

## Part E: Your own domain name (optional, later)

1. Buy a domain (for example `minhazurrahman.com`) from a registrar such as
   Namecheap, Cloudflare or Porkbun.
2. In Vercel: your project → **Settings** → **Domains** → type your domain → **Add**.
3. Vercel shows one or two **DNS records** (a type, a name and a value).
   Log in to your registrar, open the domain's **DNS settings**, and add exactly those records.
4. Wait. It usually works within minutes, sometimes a few hours.
   Vercel shows a green check and sets up HTTPS for you.
5. Update `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com` (Part B, Step B5) and **Redeploy**.
6. Optional: in Resend → **Domains**, add and verify your domain, then change
   `CONTACT_FROM_EMAIL` on Vercel to something like `contact@yourdomain.com` and redeploy.

---

## Part F: After launch

1. **Google**: go to https://search.google.com/search-console, add your site,
   follow the steps to verify it, then open **Sitemaps** and submit
   `https://YOUR-ADDRESS/sitemap.xml`.
2. **LinkedIn**: add the link to your profile (Contact info and the Featured section).
   To preview how the link looks, paste it into https://www.linkedin.com/post-inspector/.
3. Put the link on your CV and in your email signature.
