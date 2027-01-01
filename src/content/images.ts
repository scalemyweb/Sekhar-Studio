export type SiteImage = { src: string; alt: string };
const img = (file: string, alt: string): SiteImage => ({ src: `/images/${file}`, alt });
/** Every photo on the site. To swap one, replace the file in public/images and update its description here. */

export const images = {
  rawApartmentShell: img(
    "img1.jpg",
    "Bare concrete apartment shell with exposed conduits before interior work",
  ),
  boutiqueCafe: img(
    "img2.jpg",
    "Minimalist café with lime-washed walls, terracotta brick accents and oak banquette seating",
  ),
  penthouseSkyline: img(
    "img3.jpg",
    "Double-height penthouse living space with panoramic city windows and timber acoustic ceiling",
  ),
  heritageBungalow: img(
    "img4.jpg",
    "Restored heritage bungalow interior with reclaimed teak rafters and terracotta floors",
  ),
  luxuryLiving: img(
    "img5.jpg",
    "Living room with teak acoustic slats, ochre accents and beige marble flooring",
  ),
  fashionBoutique: img(
    "img6.jpg",
    "Retail boutique with curved plaster display niches and a terrazzo cash counter",
  ),
  kitchenAfter: img(
    "img7.jpg",
    "Renovated kitchen with fluted oak cabinetry, white quartz worktops and brass pendants",
  ),
  panoramicInterior: img(
    "img8.jpg",
    "Wide view of a finished interior with natural light and layered textures",
  ),
  kitchenBefore: img(
    "img9.jpg",
    "1990s kitchen before renovation with chipped tiles and water-stained cupboards",
  ),
  heritagePenthouse: img(
    "img10.jpg",
    "Penthouse living room pairing carved teak columns with modern glass partitions",
  ),
  render3d: img(
    "img11.jpg",
    "3D visualisation of a living and dining hall with warm lighting and marble floors",
  ),
  villaDoubleHeight: img(
    "img12.jpg",
    "Double-height villa living and dining area with floating timber staircase",
  ),
  masterBedroom: img(
    "img13.jpg",
    "Master bedroom with upholstered headboard and concealed cove lighting",
  ),
  modularKitchenDining: img(
    "img14.jpg",
    "Open modular kitchen with charcoal cabinetry and a quartz waterfall island",
  ),
  retailShellBefore: img(
    "img15.jpg",
    "Bare commercial shell with exposed ducts and an unfinished slab ceiling",
  ),
  blueprint: img(
    "img16.jpg",
    "2D apartment layout drawing showing circulation, wall changes and furniture positions",
  ),
  joineryWorkshop: img("img18.jpg", "Workshop joinery assembling teak wardrobes and fluted panels"),
  flagshipStore: img(
    "img17.jpg",
    "Flagship store with sculptural plaster plinths and warm brass spotlights",
  ),
  caneLiving: img(
    "img19.jpg",
    "Contemporary living room with cane millwork, fluted oak panelling and travertine table",
  ),
  heroLiving: img(
    "img20.jpg",
    "Villa living room with teak panelling, brass downlights and linen furnishings",
  ),
  kitchenShellBefore: img(
    "img21.jpg",
    "Builder-finish kitchen shell with grey granite and loose drain pipes",
  ),
  kitchenIslandAfter: img(
    "img22.jpg",
    "Modular kitchen island with charcoal slate finish and fluted glass uppers",
  ),
  apartmentAfter: img(
    "img23.jpg",
    "Finished living room with fluted wood panelling, brass strips and cream upholstery",
  ),
};
