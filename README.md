# MedocBills

[MedocBills](https://www.medocbills.com/) helps healthcare practices compare medical billing and revenue cycle management (RCM) services, choose which tasks to outsource, and request a quote or consultation.

[![MedocBills homepage with the original wordmark, a clinician speaking with a patient, and the practice selector](docs/homepage.jpg)](https://www.medocbills.com/)

## Explore the site

- [Services](https://www.medocbills.com/services) covers ten billing workflows, from benefits verification to denial follow-up. Each service page links to a consultation form with the relevant service selected.
- [Billing costs](https://www.medocbills.com/guides/medical-billing-costs) and [claim rejections vs. denials](https://www.medocbills.com/guides/claim-rejection-vs-denial) explain common decisions with worked examples.
- [Careers](https://www.medocbills.com/career) lets candidates search openings, review job details and submit applications.
- The protected `/admin` dashboard lets staff manage jobs, review applications, check email history and update account settings.

## Local development

Use Node.js 24, npm and a dedicated PostgreSQL development database. The application uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, Prisma and NextAuth.

1. From the repository root, copy the environment template if you don’t already have a local configuration.

   ```sh
   cp -n .env.example .env
   ```

2. Fill in the local values described in [the environment template](.env.example). Set the app and NextAuth URLs to `http://localhost:3000`. Use development credentials for GitHub OAuth, S3-compatible document storage and Resend email. Keep secrets out of Git and use synthetic applicant and practice data for testing.

3. Confirm that `DATABASE_URL` points to your development database. Install dependencies and apply the existing migrations. The install step also generates Prisma Client.

   ```sh
   npm ci
   npx prisma migrate deploy
   ```

4. If you need an admin account and the configured email is absent from the database, run `npx prisma db seed` once. The [seed script](prisma/seed.ts) creates an account using the configured admin credentials.

5. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

## Verify a change

Run the following from the repository root with the development server stopped.

```sh
npm run lint
npm run build
npm start
```

With the production build running locally on port 3000, open a second terminal and run the [test suite](tests).

```sh
node --import tsx --test tests/*.test.mjs
```

The tests cover inquiry handling, sitemap entries, page metadata, structured data, internal links and consultation paths. Use test accounts to check third-party delivery and storage separately.

## Maintain the site

| Change | Start here |
| --- | --- |
| Homepage and shared styles | [Homepage](app/page.tsx) and [public styles](app/public.css) |
| Logo and navigation | [Brand](src/components/Brand.tsx) and [Navbar](src/components/Navbar.tsx) |
| Service descriptions and related pages | [Service catalog](src/constants/services.ts) |
| Search metadata and page discovery | [Metadata](src/lib/metadata.ts), [sitemap](app/sitemap.ts) and [robots rules](app/robots.ts) |
| Admin workflows and server endpoints | [Admin pages](app/admin) and [API routes](app/api) |

To refresh the preview, capture the public homepage at 1440 × 1100 after the fonts and images load. Replace [docs/homepage.jpg](docs/homepage.jpg) and check the rendered README before committing.
