#!/usr/bin/env python3
"""Builds the James Capper Sculpture site.

    python3 tools/build.py [path/to/folder/of/original/images]

With a source folder, images are copied + thumbnailed into assets/img/.
Without one, only the HTML pages are regenerated from the manifest below.
"""
import html, os, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else None

# ---------------------------------------------------------------- content
# (source file, title or "", kind)   kind: d = drawing, p = photograph, r = rendering
EM = [
 ("2016_06_18","", "d"), ("2014_05_james-capper-001-articulating-legs","Articulating Legs","d"),
 ("2016_06_9","","d"), ("2016_06_8","Twin Arms / Twin Arms, Steps","d"), ("2016_06_6","","d"), ("2016_06_3","","d"),
 ("2016_06_1-1","","d"), ("2016_06_19","","d"), ("2016_06_13","","d"), ("2016_06_12","","d"),
 ("2016_06_11","","d"), ("2016_06_26","","d"), ("2016_05_R-0001-3-1024x724","","d"),
 ("2014_05_james-capper-005-midi-marker","Midi Marker","d"), ("2016_05_R-TELESTEP-copy-copy","Telestep","p"),
 ("2014_05_james-capper-003-hydra-step","Hydra Step","d"), ("2016_05_R-TELESTEP","Telestep","d"),
 ("2016_05_R-H-JC0590-STEP-TYPE-TEETH","Step Type Teeth","d"), ("2016_05_3R","","d"), ("2016_05_1R","","d"),
 ("2016_05_R-MONITOR-SIDE-AND-READ-VIEW","Monitor, side and rear view","d"),
 ("2016_05_R-SINGLE-ARTICULATING-LEG-TYPE-CHASSIS-EM","Single Articulating Leg Type Chassis","d"),
 ("2016_05_6R-1","","d"), ("2014_02_em1-d1","","d"), ("2014_02_em2-d","","d"), ("2014_02_em3-d","","d"),
 ("2014_02_em4-d","","d"), ("2016_06_27","","d"), ("2016_06_17","","d"), ("2016_06_22-1","","d"),
 ("2016_06_24","","r"), ("2016_06_25","","r"), ("2014_02_em9-d","","d"), ("2016_06_21","","d"),
 ("2016_06_28","","d"), ("2014_02_em6-d","","d"), ("2014_02_em5-d","","d"),
 # from the archive, not in the original slideshow
 ("2014_01_1850-12501","","p"), ("2014_01_MIDIMARKER","Midi Marker","p"),
 ("2014_01_earth-marking-1-james-capper1","","p"), ("2014_01_exstenda-claw-james-capper","Exstenda Claw","p"),
 ("2014_01_tread-toe-james-capper","Tread Toe","p"),
 ("2014_01_Mountaineer-Teeth-Installation-TMM-1","Mountaineer Teeth, installation view","p"),
 ("2013_12_James-Capper-Sculpture-website","","p"), ("2013_12_for-website","","p"),
 ("2014_02_james-contact","On the road","p"), ("2014_02_contact","On the road","p"),
 ("2014_01_mountaineer","Mountaineer","d"), ("2014_05_james-capper-002-creaper","Creaper","d"),
 ("2014_05_james-capper-004-ice-skater","Ice Skater","d"),
 ("2014_02_em7-d","","d"), ("2014_02_em8-d","","d"), ("2014_02_em10-d","","d"),
]
OS = [
 ("2014_05_james-capper-004-tide-gen-ship","Tide Gen Ship","d"),
 ("2014_05_james-capper-012-water-loggers-deployment-ship","Water Loggers Deployment Ship","d"),
 ("2014_05_james-capper-002-grubbarge","Grubbarge","d"), ("2014_05_james-capper-003-mobile-tide-gen","Mobile Tide Gen","d"),
 ("2014_05_james-capper-007-verity-ii-platforms","Verity II Platforms","d"),
 ("2014_05_james-capper-008-walking-barge","Walking Barge","d"), ("2016_05_R-WALKING-SHIP-lower-res","Walking Ship","d"),
 ("2014_05_james-capper-009-walking-ship-300-ton","Walking Ship 300 Ton","d"),
 ("2014_05_james-capper-010-walking-ships","Walking Ships","d"), ("2014_05_james-capper-011-water-logger","Water Logger","d"),
 ("2016_06_2","","d"), ("2016_06_20","","d"), ("2016_06_10","2 Arms, Cab Back","d"),
 ("2014_01_walking-ship","Walking Ship","p"), ("2014_01_HBGJC0294","Walking Ship","p"),
 ("2014_02_os1","","d"), ("2014_05_james-capper-001-go-over-anything-truck-goat","Go Over Anything Truck Goat","d"),
 ("2014_05_james-capper-005-cradle","Cradle","d"), ("2014_05_james-capper-006-TP40-ton-cradle","TP40 Ton Cradle","d"),
 ("2014_02_os3","","d"), ("2014_02_0s2","","d"), ("2014_02_os4","","d"),
]
CV = [
 ("2016_05_Atlas-3-R","Atlas","d"), ("2016_05_R-Atlas-5-R","Atlas","p"), ("2016_05_R-A","","d"), ("2016_05_R-N","","d"),
 ("2016_05_R-Z","","d"), ("2016_06_23","","d"), ("2016_05_ATLASR-copy","Atlas","p"), ("2016_06_7","","d"),
 ("2014_05_carving-001-atlas-block","Atlas Block","d"), ("2016_06_15","","d"), ("2016_06_16","","d"),
 ("2016_05_R-PORTA-CARVE1","Porta Carve","p"), ("2014_05_carving-004-cone-cutter","Cone Cutter","d"),
 ("2014_05_carving-011-single-miller","Single Miller","d"),
 ("2014_05_carving-010-single-miller-and-cone-cutter","Single Miller and Cone Cutter","d"),
 ("2016_05_R-Nipper-Family-for-website-1024x625","Nipper Family","p"), ("2016_06_29","","d"), ("2014_02_c-6","","d"),
 ("2016_06_14","Porta Carve Longreach","d"), ("2016_06_30","","p"), ("2016_05_Atlas1R","Atlas","d"), ("2016_06_31","","p"),
 ("2016_06_32","","p"), ("2016_05_Atlas-4R","Atlas","d"), ("2016_06_33","","p"),
 ("2013_12_hero-header","","p"), ("2014_01_HBGJC0133","","p"), ("2014_01_HBGJC0047","","p"),
 ("2014_01_atlas","Atlas","d"), ("2014_05_carving-002-atlas-undercarriage","Atlas Undercarriage","d"),
 ("2014_05_carving-003-atlas-tech-drawing","Atlas, technical drawing","d"),
 ("2014_05_carving-005-plaster-carving-power-tools","Plaster Carving Power Tools","d"),
 ("2014_05_carving-006-plaster-planers","Plaster Planers","d"),
 ("2014_05_carving-007-power-tool-selection","Power Tool Selection","d"),
 ("2014_05_carving-007-power-tool-sets","Power Tool Sets","d"), ("2014_05_carving-009-power-tools","Power Tools","d"),
 ("2014_05_carving-012-wackers","Wackers","d"), ("2014_02_c-3","","d"),
]
MH = [
 ("2014_05_james-capper-001-beam-slinger","Beam Slinger","d"), ("2014_05_james-capper-002-greenhorn","Greenhorn","d"),
 ("2016_05_R-IMG_2028","Greenhorn","p"), ("2014_05_james-capper-004-log-mite","Log Mite","d"),
 ("2016_05_R-Greenhorn","Greenhorn","p"), ("2016_05_R-IMG_2010","Greenhorn","p"),
 ("2014_05_james-capper-005-log-mite-2-shear","Log Mite 2 Shear","d"), ("2016_05_R-IMG_2011","Greenhorn","p"),
 ("2016_05_R-IMG_0777","Greenhorn","p"), ("2016_06_4","","d"), ("2016_06_5","","d"),
 ("2014_05_james-capper-006-magstep","Magstep","d"), ("2014_05_james-capper-007-mobile-iron-worker1","Mobile Iron Worker","d"),
 ("2014_05_james-capper-008-spider-shear","Spider Shear","d"), ("2014_05_james-capper-009-walking-forks","Walking Forks","d"),
 ("2014_05_james-capper-010-walking-winches","Walking Winches","d"), ("2014_02_mh2-d","","d"),
 ("2016_05_Green-Horn-Background","Greenhorn","p"), ("2016_05_R-GREENHORNb","Greenhorn","p"),
 ("2014_05_james-capper-003-HSK2","HSK2","d"),
]
AV = [
 ("2016_06_AERO-CAB-PRESS-W1","Aero Cab","d"), ("2016_06_AERO-CAB-PRESS-W4","Aero Cab","d"),
 ("2016_06_AERO-CAB-PRESS-W2","Aero Cab","d"), ("2016_06_AERO-CAB-PRESS-W6-1","Aero Cab","d"),
 ("2016_06_AERO-CAB-PRESS-W3","Aero Cab","d"), ("2016_06_AERO-CAB-PRESS-W5","Aero Cab","d"),
 ("2019_11_test-image-2","Aero Cab","p"), ("2016_06_34","Aero Cab","r"),
 ("2016_05_aerocab1r","Aero Cab","d"), ("2016_05_Aerocab2r-1","Aero Cab","d"),
 ("2014_05_james-capper-001-aviators","Aviators","d"), ("2014_02_av1-d","","d"),
]
DIVS = [
 ("earth-marking", "Earth Marking", "EM", EM, "2014_01_1850-12501"),
 ("offshore", "Offshore", "OS", OS, "2014_01_walking-ship"),
 ("carving", "Carving", "CV", CV, "2016_05_ATLASR-copy"),
 ("material-handling", "Material Handling", "MH", MH, "2016_05_Green-Horn-Background"),
 ("aviation", "Aviation", "AV", AV, "2016_06_AERO-CAB-PRESS-W4"),
]
EXTRA = {  # other images used around the site: source -> assets/img/site/<name>.jpg
 "2019_11_test-image-2": "hero", "2013_12_merge-festival-james-capper": "james-merge-festival",
 "2013_12_james-capper-1": "james-at-work", "2016_05_Green-Horn-Background": "contact",
}
KIND = {"d": "Drawing", "p": "Photograph", "r": "Rendering"}

EXHIBITIONS = [
 ("2013", ["PeckhamNewYorkParis, Mad Agency, Galerie 104 Kleber, Paris for fiac",
           "OPEN HEART SURGERY, The Moving Museum, London (catalogue)",
           "James Capper, Kirkaldy Testing Museum, London (solo)",
           "Peckham Takeover, V&A Museum, London",
           "New Order: British Art Today, Saatchi Gallery, London (catalogue)",
           "Tectonic, The Moving Museum, Dubai",
           "Divisions, Yorkshire Sculpture Park, UK (solo)",
           "Hydraulic Power Tools, The Armory Show, New York (solo)",
           "Treadpad – Pair 1, London Art Fair Art Projects"]),
 ("2012", ["OFF SHORE, Tim Sheward Projects, London",
           "Y E S Young English Sculptors, Fundaziun Not Vital, Ardez, Switzerland (catalogue)",
           "Pertaining to things natural, Chelsea Physic Garden, London",
           "London Twelve, City Gallery, Prague, Czech Republic (catalogue)",
           "London Calling, Shizaru Gallery, London",
           "Fabricators, Hannah Barry Gallery, London (curator)"]),
 ("2011", ["Fleet, Hannah Barry Gallery, (solo)",
           "Ripper Teeth in Action, Modern Art Oxford, Oxford, UK (solo) (catalogue)",
           "Bold Tendencies 5, Peckham, London"]),
 ("2010", ["Let There Be Sculpture!, New Art Centre, Roche Court, UK",
           "The Long Way Round, Hannah Barry Gallery, (solo)"]),
 ("2009", ["The Oil Fields, Hannah Barry Gallery",
           "Summer Exhibition, Royal Academy of Arts, London",
           "Jerwood Sculpture Prize, Jerwood Space, London",
           "Ripper, Cass Sculpture Foundation, Goodwood"]),
 ("2008", ["Drawings for Machines, Hannah Barry Gallery (solo) (catalogue)"]),
]
ABOUT_LEAD = "James Capper’s art adopts the techniques, materials and problem-solving processes of mechanical engineering."
ABOUT = [
 "His works are simultaneously functional and creative: the initial inspiration arises from the desire to address a specific practical construction challenge. The resolution of that issue necessitates creative thought, documented by the artist’s early concept sketches and maquettes. The completed sculpture, typically automotive, is installed in an environment with which it interacts. The ‘performance’ of the machines in their terrain have been documented on film. The artist’s work has as its goal the documentation of the creative process through the production of marks, traces, drawings and objects.",
 "A talented draughtsman, Capper’s projects find their first expression in the sketches and watercolours that act as both blueprints for the idea’s later material realisation and independent compositions in line and colour. The artist’s repertoire of materials – steel, aluminium and hydraulics – as well as the means of their reconciliation – welding, metalworking and plasma-cutting – demonstrates his ability to incorporate industrial processes into the realisation of his artistic programme.",
 "The utilitarian impulse that underlies the works dictates that they are practical, that they work. The aesthetic appeal of these objects is commensurate with our appreciation of their ingenuity and their consequent fitness for purpose. As far as possible removed from the diktat of ‘art for art’s sake’, these works are, like the best pieces of mechanical engineering, beautiful precisely because they function.",
]
PRESS = [
 ("11 April 2013", "Armory Show 2013",
  ["Jason Das is a visual artist from New York in the US. He blogged about Capper’s exhibition at the 2013 Armory Show."],
  ("Read Jason Das’s article", "http://jasondas.com/post/44950063185/what-i-liked-at-the-2013-armory-show")),
 ("11 March 2013", "Divisions from Yorkshire Sculpture Park",
  ["YSP exhibition Divisions, showcases Capper’s on-going interest in industrial machines and the aesthetics of mechanical power, includes his Earth Marking, Offshore and Material Handling series, which both reference the monumental scale of 1970s Land Art as well as the innovation of early engineering, such as Robert Gilmour Le Tourneau’s World War II ‘earthmoving machinery’."],
  ("ysp.co.uk/exhibitions/james-capper-divisions", "http://www.ysp.co.uk/exhibitions/james-capper-divisions")),
 ("11 December 2009", "Ripper",
  ["This video features an interview with the artist, James Capper, who has recently installed RIPPER on the grounds of the Cass Sculpture Foundation in Goodwood, West Sussex. The piece is shown in operation as the large mechanical arm claws into the ground and quite literally ‘rips’ a path within its new woodland setting at the sculpture park.",
   "Here, we see Capper demonstrating the movement of the piece via levers of the control box – an important element of the work that effectively places the viewer in control of this ‘tool for making art’. Capper describes the RIPPER as a ‘floor marking’ machine; the structure being the cross between a ‘tower crane’ and a ‘drag hoe.’ The marks that it makes are the effect of the viewers’ active participation."],
  None),
]
EMAIL, PHONE, PHONE_TEL = "info@jamescappersculpture.com", "+44 (0)20 7277 7264", "+442072777264"

# ---------------------------------------------------------------- images
def sips(*a): subprocess.run(["sips", *a], check=True, capture_output=True)

def dims(path):
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path], capture_output=True, text=True).stdout
    v = [int(l.split(":")[1]) for l in out.splitlines() if "pixel" in l]
    return v[0], v[1]

def place(src, dest_rel, thumb_rel=None):
    if not SRC: return
    s = os.path.join(SRC, src + ".jpg"); d = os.path.join(ROOT, dest_rel)
    os.makedirs(os.path.dirname(d), exist_ok=True)
    shutil.copyfile(s, d)
    if thumb_rel:
        t = os.path.join(ROOT, thumb_rel); os.makedirs(os.path.dirname(t), exist_ok=True)
        sips("-Z", "820", "-s", "formatOptions", "72", s, "--out", t)

# ---------------------------------------------------------------- html
e = html.escape
CUR = ' aria-current="page"'
NAV_WORK = [(s + ".html", n) for s, n, *_ in DIVS]
NAV_INFO = [("about.html", "About"), ("exhibitions.html", "Exhibitions"), ("press.html", "Press"), ("contact.html", "Contact")]

def page(fname, title, desc, body, cls=""):
    def links(items):
        return "".join(f'<a href="{h}"{CUR if h == fname else ""}>{e(n)}</a>' for h, n in items)
    full = "James Capper Sculpture" if fname == "index.html" else f"{title} — James Capper Sculpture"
    out = f"""<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(full)}</title>
<meta name="description" content="{e(desc)}">
<meta property="og:title" content="{e(full)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="assets/img/site/hero.jpg">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body class="{cls}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <a class="wordmark" href="index.html">James Capper <span>Sculpture</span></a>
  <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">
    <div class="nav-group"><span class="nav-label">Work</span>{links(NAV_WORK)}</div>
    <div class="nav-group"><span class="nav-label">Info</span>{links(NAV_INFO)}</div>
  </nav>
</header>
<main id="main">
{body}
</main>
<footer class="site-footer">
  <div>
    <p class="wordmark">James Capper <span>Sculpture</span></p>
    <p><a href="mailto:{EMAIL}">{EMAIL}</a><br><a href="tel:{PHONE_TEL}">{PHONE}</a></p>
  </div>
  <nav aria-label="Footer">
    <div><span class="nav-label">Work</span>{links(NAV_WORK)}</div>
    <div><span class="nav-label">Info</span>{links(NAV_INFO)}</div>
  </nav>
  <p class="copy">© James Capper Sculpture. All works and images © the artist.</p>
</footer>
<script src="assets/js/site.js"></script>
</body>
</html>
"""
    open(os.path.join(ROOT, fname), "w", encoding="utf-8").write(out)

def build_division(i):
    slug, name, code, works, cover = DIVS[i]
    tiles, counts = [], {"d": 0, "p": 0, "r": 0}
    for n, (src, title, kind) in enumerate(works, 1):
        ref = f"{code}–{n:02d}"
        full, th = f"assets/img/{slug}/{n:02d}.jpg", f"assets/img/{slug}/thumb/{n:02d}.jpg"
        place(src, full, th)
        w, h = dims(os.path.join(ROOT, full))
        counts[kind] += 1
        label = title or "Untitled"
        fit = " cover" if kind == "p" and w / h < 1.9 else ""
        alt = f"{title + ', ' if title else ''}{KIND[kind].lower()} from James Capper’s {name} division"
        tiles.append(f"""<li class="tile" data-kind="{kind}">
  <a href="{full}" data-title="{e(label)}" data-meta="{ref} · {KIND[kind]}">
    <span class="frame{fit}"><img src="{th}" alt="{e(alt)}" loading="lazy" width="{w}" height="{h}"></span>
    <span class="cap"><span class="ref">{ref}</span><span class="ttl">{e(label)}</span><span class="kind">{KIND[kind]}</span></span>
  </a>
</li>""")
    filt = f'<button class="chip" aria-pressed="true" data-filter="all">All <b>{len(works)}</b></button>'
    for k, lab in (("p", "Sculpture &amp; photographs"), ("d", "Drawings"), ("r", "Renderings")):
        if counts[k]: filt += f'<button class="chip" aria-pressed="false" data-filter="{k}">{lab} <b>{counts[k]}</b></button>'
    p, nx = DIVS[i - 1], DIVS[(i + 1) % len(DIVS)]
    body = f"""<section class="page-head">
  <p class="eyebrow">Division {i + 1:02d} / {len(DIVS):02d} · {code}</p>
  <h1>{e(name)}</h1>
  <p class="lede">{len(works)} works. Select any image to view it full size; use the arrow keys to move through the division.</p>
  <div class="filters" role="group" aria-label="Filter works">{filt}</div>
</section>
<ul class="gallery">
{chr(10).join(tiles)}
</ul>
<nav class="pager" aria-label="Divisions">
  <a href="{p[0]}.html"><span>Previous division</span>{e(p[1])}</a>
  <a href="{nx[0]}.html"><span>Next division</span>{e(nx[1])}</a>
</nav>"""
    page(slug + ".html", name, f"{name}: {len(works)} drawings, sculptures and photographs by James Capper.", body)
    return len(works)

counts = [build_division(i) for i in range(len(DIVS))]
for src, name in EXTRA.items(): place(src, f"assets/img/site/{name}.jpg")
for (slug, name, code, works, cover) in DIVS:
    if SRC:
        t = os.path.join(ROOT, f"assets/img/site/cover-{slug}.jpg")
        sips("-Z", "1300", "-s", "formatOptions", "75", os.path.join(SRC, cover + ".jpg"), "--out", t)

# home
cards = "".join(f"""<li><a class="card" href="{slug}.html">
  <span class="frame cover"><img src="assets/img/site/cover-{slug}.jpg" alt="" loading="lazy"></span>
  <span class="card-body"><span class="ref">{code} · {i + 1:02d}</span><span class="card-title">{e(name)}</span><span class="kind">{counts[i]} works →</span></span>
</a></li>""" for i, (slug, name, code, *_r) in enumerate(DIVS))
recent = "".join(f"<li>{e(x)}</li>" for x in EXHIBITIONS[0][1][:5])
page("index.html", "Home", ABOUT_LEAD, f"""<section class="hero">
  <img src="assets/img/site/hero.jpg" alt="Aero Cab, a white cabin on skis, on a snow-covered mountainside">
  <div class="hero-text">
    <p class="eyebrow">Sculpture · Drawing · Mechanical engineering</p>
    <h1>James Capper</h1>
    <p>{e(ABOUT_LEAD)}</p>
    <p class="actions"><a class="btn" href="#divisions">View the work</a><a class="btn ghost" href="about.html">About the artist</a></p>
  </div>
</section>
<section class="block" id="divisions">
  <div class="block-head"><p class="eyebrow">The work</p><h2>Five divisions</h2>
  <p>The practice is organised into divisions, each a family of machines, tools and the drawings that precede them. {sum(counts)} works in total.</p></div>
  <ul class="cards">{cards}</ul>
</section>
<section class="block split">
  <figure><img src="assets/img/site/james-merge-festival.jpg" alt="James Capper standing among steel teeth and gas cylinders" loading="lazy"><figcaption>James at The Merge Festival</figcaption></figure>
  <div><p class="eyebrow">About</p><h2>Beautiful precisely because they function</h2>
  <p>{e(ABOUT[2])}</p><p><a class="btn" href="about.html">Read more</a></p></div>
</section>
<section class="block split rev">
  <div><p class="eyebrow">Selected exhibitions</p><h2>Shown at the Saatchi Gallery, Yorkshire Sculpture Park, The Armory Show and the Royal Academy</h2>
  <p><a class="btn" href="exhibitions.html">All exhibitions</a></p></div>
  <ul class="plain-list">{recent}</ul>
</section>""", "home")

# about
page("about.html", "About", ABOUT_LEAD, f"""<section class="page-head"><p class="eyebrow">About</p><h1>The artist</h1></section>
<section class="article">
  <div class="prose"><p class="lead">{e(ABOUT_LEAD)}</p>{''.join(f'<p>{e(p)}</p>' for p in ABOUT)}
  <p class="actions"><a class="btn" href="exhibitions.html">Exhibitions</a><a class="btn ghost" href="contact.html">Contact</a></p></div>
  <div class="figs">
    <figure><img src="assets/img/site/james-merge-festival.jpg" alt="James Capper standing among steel teeth and gas cylinders"><figcaption>James at The Merge Festival</figcaption></figure>
    <figure><img src="assets/img/site/james-at-work.jpg" alt="James Capper sawing a block" loading="lazy"><figcaption>James sawing at an exhibition</figcaption></figure>
  </div>
</section>""")

# exhibitions
years = "".join(f'<section class="year" id="y{y}"><h2>{y}</h2><ul>{"".join(f"<li>{e(x)}</li>" for x in items)}</ul></section>' for y, items in EXHIBITIONS)
jump = "".join(f'<a class="chip" href="#y{y}">{y}</a>' for y, _ in EXHIBITIONS)
page("exhibitions.html", "Exhibitions", "Selected exhibitions by James Capper, 2008–2013.", f"""<section class="page-head"><p class="eyebrow">2008 – 2013</p><h1>Selected exhibitions</h1>
<div class="filters">{jump}</div></section>
<section class="years">{years}
<section class="year"><h2>Featured in</h2><ul><li>Saatchi Gallery, London</li><li>Hannah Barry Gallery, London</li></ul></section>
</section>""")

# press
posts = ""
for date, title, paras, link in PRESS:
    a = f'<p><a class="btn" href="{link[1]}" target="_blank" rel="noopener">{e(link[0])} ↗</a></p>' if link else ""
    posts += f'<article class="post"><p class="eyebrow">{date}</p><h2>{e(title)}</h2>{"".join(f"<p>{e(p)}</p>" for p in paras)}{a}</article>'
page("press.html", "Press", "Press and writing on the work of James Capper.", f"""<section class="page-head"><p class="eyebrow">Press &amp; writing</p><h1>Press</h1></section>
<section class="posts">{posts}</section>""")

# contact
page("contact.html", "Contact", "Contact James Capper Sculpture.", f"""<section class="contact">
  <img src="assets/img/site/contact.jpg" alt="Greenhorn, an orange-hulled machine with a hydraulic crane, at work in woodland">
  <div class="contact-card"><p class="eyebrow">Contact</p><h1>Get in touch</h1>
  <dl><dt>Email</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd>
  <dt>Telephone</dt><dd><a href="tel:{PHONE_TEL}">{PHONE}</a></dd>
  <dt>Studio</dt><dd>London SE15 1TW · <a href="https://www.google.com/maps/search/?api=1&amp;query=SE15+1TW" target="_blank" rel="noopener">Map ↗</a></dd></dl></div>
</section>""", "contact-page")
print("built", sum(counts), "works:", dict(zip([d[0] for d in DIVS], counts)))
