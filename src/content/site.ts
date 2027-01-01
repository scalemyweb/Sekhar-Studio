/** Studio details used across the whole site. Edit here once and every page updates. */
export const site = {
  name: "Sekhar Design Studio",
  partner: "Om Sai Associates",
  fullName: "Sekhar Design Studio & Om Sai Associates",
  tagline: "Beautiful Spaces. Thoughtful Design. Affordable Solutions.",
  description:
    "Interior design, home renovation and commercial fit-out studio in India. Residential interiors, retail and commercial spaces, space planning, 2D drawings, 3D visualisation and end-to-end project management.",
  whatsappNumber: "919030893533",
  phone: {
    display: "+91 90308 93533",
    href: "tel:+919030893533",
  },
  email: {
    display: "contact@sekhardesignstudio.com",
    href: "mailto:contact@sekhardesignstudio.com",
  },
  address: {
    display: "Studio address to be confirmed",
    pending: true,
  },
  city: "Hyderabad, TS",
  serviceAreas: "Hyderabad & Vijayawada",
  /** Paste the full address of each page, e.g. "https://www.instagram.com/yourname". Until then the button shows but does nothing. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/sekharinteriorstudio" },
    { label: "Facebook", href: "https://www.facebook.com/share/1CxN431o9J/" },
    { label: "YouTube", href: "https://www.youtube.com/@sekharinteriorstudio" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/venkata-boddapati-b39175457/" },
  ],
  hours: ["Mon – Sat: 9:30 AM – 7:00 PM IST", "Sunday: by appointment"],
  defaultWhatsappMessage:
    "Hello, I am interested in your interior design and renovation services. I would like to discuss my project.",
};

export function whatsappUrl(message = site.defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
