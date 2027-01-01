/** Studio details used across the whole site. Edit here once and every page updates. */
export const site = {
  name: "Sekhar Design Studio",
  partner: "Om Sai Associates",
  fullName: "Sekhar Design Studio & Om Sai Associates",
  tagline: "Beautiful Spaces. Thoughtful Design. Affordable Solutions.",
  description:
    "Interior design, home renovation and commercial fit-out studio in India. Residential interiors, retail and commercial spaces, space planning, 2D drawings, 3D visualisation and end-to-end project management.",
  whatsappNumber: "919876543210",
  whatsappPending: true,
  phone: {
    display: "+91 98765 43210",
    href: "tel:+919876543210",
    pending: true,
  },
  email: {
    display: "contact@sekhardesignstudio.com",
    href: "mailto:contact@sekhardesignstudio.com",
    pending: true,
  },
  address: {
    display: "Studio address to be confirmed",
    pending: true,
  },
  serviceAreas: "Bengaluru & Hyderabad (to be confirmed)",
  hours: ["Mon – Sat: 9:30 AM – 7:00 PM IST", "Sunday: by appointment"],
  defaultWhatsappMessage:
    "Hello, I am interested in your interior design and renovation services. I would like to discuss my project.",
};

export function whatsappUrl(message = site.defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
