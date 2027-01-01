# Sekhar Design Studio & Om Sai Associates

The studio website: home, about, 8 services, 8 projects, contact and privacy policy.
Built with TanStack Start (React) and Tailwind CSS.

## Put it online (GitHub + Vercel)

1. Create a new repository on GitHub and upload everything in this folder (the files themselves, not the zip).
2. On vercel.com choose **Add New > Project**, pick the repository, and press **Deploy**. Leave all settings as they are.
3. Turn on the newsletter form: see below.

Every later change pushed to GitHub goes live automatically.

## Turn on the newsletter form

The enquiry form needs no setup: it opens WhatsApp with the customer's details filled in, addressed to the number in `src/content/site.ts`.

The newsletter form is emailed to you through [Resend](https://resend.com). With this set up you also get an email copy of every enquiry, even if the customer doesn't press Send in WhatsApp.
In Vercel, open **Settings > Environment Variables**, add these, then redeploy:

| Name               | Value                                                                                                                             |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`   | The API key from your Resend account                                                                                              |
| `FORMS_TO_EMAIL`   | The inbox that should receive enquiries. Until you verify a domain in Resend, this must be the email you signed up to Resend with |
| `FORMS_FROM_EMAIL` | Optional. A sender on your verified domain, e.g. `Website <hello@yourdomain.com>`                                                 |

Until these are set, the newsletter form shows an error message.

## Change the content

| What                                                       | Where                                                 |
| ---------------------------------------------------------- | ----------------------------------------------------- |
| Phone, WhatsApp, email, social media links, address, hours | `src/content/site.ts`                                 |
| Services                                                   | `src/content/services.ts`                             |
| Projects                                                   | `src/content/projects.ts`                             |
| Photos                                                     | `public/images`, described in `src/content/images.ts` |
| Colours, fonts, corners                                    | `src/styles.css`                                      |

## Run it on your computer

Needs Node.js 22.12 or newer.

```
npm install
npm run dev
```
