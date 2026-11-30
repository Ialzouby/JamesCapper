import type { Division, WorkKind } from "./types"
import { WORKS } from "./works"

export const SITE_NAME = "James Capper Sculpture"

export const DIVISIONS: Division[] = [
  { slug: "earth-marking", name: "Earth Marking", code: "EM" },
  { slug: "offshore", name: "Offshore", code: "OS" },
  { slug: "carving", name: "Carving", code: "CV" },
  { slug: "material-handling", name: "Material Handling", code: "MH" },
  { slug: "aviation", name: "Aviation", code: "AV" },
  { slug: "environmental-surveillance", name: "Environmental Surveillance", code: "ES" },
]

export const KIND_LABEL: Record<WorkKind, string> = {
  d: "Drawing",
  p: "Photograph",
  r: "Rendering",
}

export const FILTERS: { kind: WorkKind; label: string }[] = [
  { kind: "p", label: "Sculpture & photographs" },
  { kind: "d", label: "Drawings" },
  { kind: "r", label: "Renderings" },
]

export function getWorks(slug: string) {
  return WORKS[slug] ?? []
}

export const TOTAL_WORKS = DIVISIONS.reduce((sum, d) => sum + getWorks(d.slug).length, 0)

export const NAV_WORK = DIVISIONS.map((d) => ({ href: `/${d.slug}`, label: d.name }))
export const NAV_INFO = [
  { href: "/about", label: "About" },
  { href: "/exhibitions", label: "Exhibitions" },
  { href: "/press", label: "Press" },
  { href: "/contact", label: "Contact" },
]

export const CONTACT = {
  email: "info@jamescappersculpture.com",
  phone: "+44 (0)20 7277 7264",
  phoneTel: "+442072777264",
}

export const ABOUT_LEAD =
  "James Capper’s art adopts the techniques, materials and problem-solving processes of mechanical engineering."

export const ABOUT = [
  "His works are simultaneously functional and creative: the initial inspiration arises from the desire to address a specific practical construction challenge. The resolution of that issue necessitates creative thought, documented by the artist’s early concept sketches and maquettes. The completed sculpture, typically automotive, is installed in an environment with which it interacts. The ‘performance’ of the machines in their terrain have been documented on film. The artist’s work has as its goal the documentation of the creative process through the production of marks, traces, drawings and objects.",
  "A talented draughtsman, Capper’s projects find their first expression in the sketches and watercolours that act as both blueprints for the idea’s later material realisation and independent compositions in line and colour. The artist’s repertoire of materials – steel, aluminium and hydraulics – as well as the means of their reconciliation – welding, metalworking and plasma-cutting – demonstrates his ability to incorporate industrial processes into the realisation of his artistic programme.",
  "The utilitarian impulse that underlies the works dictates that they are practical, that they work. The aesthetic appeal of these objects is commensurate with our appreciation of their ingenuity and their consequent fitness for purpose. As far as possible removed from the diktat of ‘art for art’s sake’, these works are, like the best pieces of mechanical engineering, beautiful precisely because they function.",
]

export const EXHIBITIONS: { year: string; items: string[] }[] = [
  {
    year: "2013",
    items: [
      "PeckhamNewYorkParis, Mad Agency, Galerie 104 Kleber, Paris for fiac",
      "OPEN HEART SURGERY, The Moving Museum, London (catalogue)",
      "James Capper, Kirkaldy Testing Museum, London (solo)",
      "Peckham Takeover, V&A Museum, London",
      "New Order: British Art Today, Saatchi Gallery, London (catalogue)",
      "Tectonic, The Moving Museum, Dubai",
      "Divisions, Yorkshire Sculpture Park, UK (solo)",
      "Hydraulic Power Tools, The Armory Show, New York (solo)",
      "Treadpad – Pair 1, London Art Fair Art Projects",
    ],
  },
  {
    year: "2012",
    items: [
      "OFF SHORE, Tim Sheward Projects, London",
      "Y E S Young English Sculptors, Fundaziun Not Vital, Ardez, Switzerland (catalogue)",
      "Pertaining to things natural, Chelsea Physic Garden, London",
      "London Twelve, City Gallery, Prague, Czech Republic (catalogue)",
      "London Calling, Shizaru Gallery, London",
      "Fabricators, Hannah Barry Gallery, London (curator)",
    ],
  },
  {
    year: "2011",
    items: [
      "Fleet, Hannah Barry Gallery, (solo)",
      "Ripper Teeth in Action, Modern Art Oxford, Oxford, UK (solo) (catalogue)",
      "Bold Tendencies 5, Peckham, London",
    ],
  },
  {
    year: "2010",
    items: ["Let There Be Sculpture!, New Art Centre, Roche Court, UK", "The Long Way Round, Hannah Barry Gallery, (solo)"],
  },
  {
    year: "2009",
    items: [
      "The Oil Fields, Hannah Barry Gallery",
      "Summer Exhibition, Royal Academy of Arts, London",
      "Jerwood Sculpture Prize, Jerwood Space, London",
      "Ripper, Cass Sculpture Foundation, Goodwood",
    ],
  },
  { year: "2008", items: ["Drawings for Machines, Hannah Barry Gallery (solo) (catalogue)"] },
]

export const PRESS: {
  date: string
  title: string
  paragraphs: string[]
  link?: { label: string; href: string }
}[] = [
  {
    date: "11 April 2013",
    title: "Armory Show 2013",
    paragraphs: [
      "Jason Das is a visual artist from New York in the US. He blogged about Capper’s exhibition at the 2013 Armory Show.",
    ],
    link: {
      label: "Read Jason Das’s article",
      href: "http://jasondas.com/post/44950063185/what-i-liked-at-the-2013-armory-show",
    },
  },
  {
    date: "11 March 2013",
    title: "Divisions from Yorkshire Sculpture Park",
    paragraphs: [
      "YSP exhibition Divisions, showcases Capper’s on-going interest in industrial machines and the aesthetics of mechanical power, includes his Earth Marking, Offshore and Material Handling series, which both reference the monumental scale of 1970s Land Art as well as the innovation of early engineering, such as Robert Gilmour Le Tourneau’s World War II ‘earthmoving machinery’.",
    ],
    link: {
      label: "ysp.co.uk/exhibitions/james-capper-divisions",
      href: "http://www.ysp.co.uk/exhibitions/james-capper-divisions",
    },
  },
  {
    date: "11 December 2009",
    title: "Ripper",
    paragraphs: [
      "This video features an interview with the artist, James Capper, who has recently installed RIPPER on the grounds of the Cass Sculpture Foundation in Goodwood, West Sussex. The piece is shown in operation as the large mechanical arm claws into the ground and quite literally ‘rips’ a path within its new woodland setting at the sculpture park.",
      "Here, we see Capper demonstrating the movement of the piece via levers of the control box – an important element of the work that effectively places the viewer in control of this ‘tool for making art’. Capper describes the RIPPER as a ‘floor marking’ machine; the structure being the cross between a ‘tower crane’ and a ‘drag hoe.’ The marks that it makes are the effect of the viewers’ active participation.",
    ],
  },
]
