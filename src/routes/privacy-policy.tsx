import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SampleNote } from "@/components/site/blocks";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy | Sekhar Design Studio & Om Sai Associates` },
      {
        name: `description`,
        content: `How Sekhar Design Studio & Om Sai Associates collect, use and protect your personal information.`,
      },
      { property: `og:title`, content: `Privacy Policy | Sekhar Design Studio` },
      { property: `og:description`, content: `How we handle enquiry and newsletter information.` },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary` },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    title: "Who we are",
    body: [
      `${site.fullName} ("we", "us") provide interior design, renovation and project management services. This notice explains how we handle personal information collected through this website.`,
    ],
  },
  {
    title: "What we collect",
    body: [
      "Enquiry form: your name, email address and/or phone number, project type, and any optional details you choose to share (location, budget, timeline and project description). You send these details to us through WhatsApp.",
      "Newsletter: your email address and your consent to receive our emails.",
      "We do not ask for sensitive personal information.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "To respond to your enquiry and discuss your project.",
      "To send our newsletter, only if you have separately opted in. Submitting an enquiry never subscribes you automatically.",
    ],
  },
  {
    title: "Storage and access",
    body: [
      "Submissions are stored securely with our hosting provider and are accessible only to authorised staff.",
      "We do not sell your information or share it with third parties for their own marketing.",
    ],
  },
  {
    title: "Retention",
    body: [
      "We keep enquiry records only as long as needed to respond and follow up, and remove them on request. The exact retention period is being finalised.",
    ],
  },
  {
    title: "Analytics and cookies",
    body: [
      "This website does not currently use advertising or tracking cookies. If we add analytics in future, we will update this notice and ask for consent where required.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Under India's Digital Personal Data Protection Act, 2023 you may ask to access, correct or erase your personal data, withdraw consent, and raise a grievance.",
      `To make a request, email ${site.email.display}. You can unsubscribe from our newsletter at any time using the link in any email.`,
    ],
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        intro="Plain-language information on how we handle your personal data."
      />
      <section className="section-y bg-background">
        <div className="container-page max-w-3xl space-y-10">
          <SampleNote>
            Draft for review — this policy must be approved by the studio and checked against
            applicable law before launch.
          </SampleNote>
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-headline-sm">{section.title}</h2>
              <div className="mt-3 space-y-3 text-muted-foreground">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
