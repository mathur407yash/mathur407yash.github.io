# Updating the portfolio

- Edit [profile data](src/profile.ts) for social links, projects, credentials and grouped skills. Include evidence, an engineering problem, an implementation description and the actual repository name for new projects.
- Edit [professional sections](src/Sections.tsx) for experience, achievements, education and contact behavior. Keep metrics scoped to their original context.
- Edit [retrieval topics](src/knowledge.ts) for assistant responses and intent keywords. Link to the section supporting each answer. Extend the [unit tests](tests/knowledge.test.ts) for new intents.
- Replace [the downloadable résumé](public/resume/Yash_Mathur_Software_Engineer_Resume.pdf) with the unmodified approved PDF, keeping its filename. The site uses original architectural artwork rather than a profile photograph; replacing the local photograph alone will not change the site.
- To activate hosted contact later, configure and verify your recipient with a free static form provider first. Integrate only a provider-approved public form identifier and retain the email fallback. Never put a secret in a Vite variable.
- For browser QA, the Playwright configuration starts a local preview after a build. Set PORTFOLIO_BROWSER to a compatible installed Chromium executable if needed. Set PORTFOLIO_URL to test an existing deployment. Never send an actual test email.
- If a deployment fails, open Actions and inspect the first failing step. If assets return 404, verify Pages is using Actions and the site is served at the user-domain root.
- No paid services are used. GitHub Pages bandwidth, site size and Actions usage remain subject to GitHub’s free-tier limits.

Hosted contact support is already implemented. To activate it, create and verify a free Formspree form, then set the public form ID as the repository Actions variable `VITE_FORMSPREE_ID` and redeploy. For local testing use the same variable in an untracked .env.local file. Leave it unset for email drafts.

Optional Cloudflare Web Analytics uses the public site token only. Configure the Actions variable `VITE_CF_ANALYTICS_TOKEN` and redeploy to opt in. When unset, or when the visitor enables Do Not Track, the site does not load the analytics script.
