#!/usr/bin/env python3
"""Assemble the static pages from shared parts. Run: python3 .build/gen.py"""
import os, re

B = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(B)
part = lambda n: open(os.path.join(B, f"{n}.part")).read()

SITE = "https://arghadeep.me"

PAGES = [
    # slug,        title,                 description,                                           nav-key
    ("",           "Arghadeep Ghosh — Software Developer",
     "Software developer and AI/ML enthusiast at IIT Kharagpur, building backend systems, distributed infrastructure, and AI agents.", "home"),
    ("about",      "About — Arghadeep Ghosh",
     "Dual-degree student at IIT Kharagpur working on concurrency, caching, and AI infrastructure.", "about"),
    ("experience", "Experience — Arghadeep Ghosh",
     "Full stack internship at Webyalaya and national finalist at Smart India Hackathon 2025.", "experience"),
    ("projects",   "Projects — Arghadeep Ghosh",
     "A Redis-compatible server in C++17, a CRDT collaborative workspace, an AI interview platform, and more.", "projects"),
    ("skills",     "Skills — Arghadeep Ghosh",
     "Languages, backend frameworks, infrastructure, AI/ML tooling, and core CS.", "skills"),
    ("awards",     "Awards — Arghadeep Ghosh",
     "Codeforces Expert, CodeChef 4-star, JEE and KVPY ranks, NTSE scholar.", "awards"),
    ("contact",    "Contact — Arghadeep Ghosh",
     "Open to internships and collaborations. Get in touch.", "contact"),
]

NAV_ITEMS = [("about","About"),("experience","Experience"),("projects","Projects"),
             ("skills","Skills"),("awards","Awards"),("contact","Contact")]

def prefix(slug):
    """Relative path back to site root: '' at root, '../' one level deep."""
    return "" if slug == "" else "../"

def build_nav(slug):
    p = prefix(slug)
    links = "".join(
        f'      <a href="{p}{k}/"{" class=\"active\"" if k == slug else ""}>{label}</a>\n'
        for k, label in NAV_ITEMS)
    mobile = "".join(
        f'  <a href="{p}{k}/"{" class=\"active\"" if k == slug else ""}>{label}</a>\n'
        for k, label in NAV_ITEMS)
    n = part("nav")
    n = re.sub(r'<nav class="nav-links" aria-label="Primary">.*?</nav>',
               f'<nav class="nav-links" aria-label="Primary">\n{links}    </nav>', n, flags=re.S)
    n = re.sub(r'(<div class="mobile-menu" id="mobileMenu" hidden>\n).*?(</div>)',
               rf'\1{mobile}\2', n, flags=re.S)
    n = n.replace('href="#home"', f'href="{p}"')
    n = n.replace('href="assets/', f'href="{p}assets/')
    return n

def build_head(slug, title, desc):
    p = prefix(slug)
    h = part("head")
    url = f"{SITE}/" + (f"{slug}/" if slug else "")
    h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', h)
    h = re.sub(r'(<meta name="description" content=")[^"]*(")', rf'\1{desc}\2', h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*(")', rf'\1{title}\2', h)
    h = re.sub(r'(<meta name="twitter:title" content=")[^"]*(")', rf'\1{title}\2', h)
    h = re.sub(r'(<meta property="og:description" content=")[^"]*(")', rf'\1{desc}\2', h)
    h = re.sub(r'(<meta name="twitter:description" content=")[^"]*(")', rf'\1{desc}\2', h)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*(")', rf'\1{url}\2', h)
    h = h.replace('href="assets/', f'href="{p}assets/')
    h = h.replace('content="assets/', f'content="{SITE}/assets/')
    h += f'<link rel="canonical" href="{url}" />\n'
    return h

BODY = {
    "":           lambda: part("bento"),
    "about":      lambda: part("about"),
    "experience": lambda: part("experience"),
    "projects":   lambda: part("projects"),
    "skills":     lambda: part("skills"),
    "awards":     lambda: part("awards"),
    "contact":    lambda: part("contact"),
}

def fix_links(html, slug):
    """Rewrite in-page anchors and asset paths for this page's depth."""
    p = prefix(slug)
    html = html.replace('href="assets/', f'href="{p}assets/')
    html = html.replace('src="assets/', f'src="{p}assets/')
    html = html.replace('href="Arghadeep-Ghosh-Resume.pdf"', f'href="{p}Arghadeep-Ghosh-Resume.pdf"')
    # Cross-section anchors become page links.
    for k, _ in NAV_ITEMS:
        html = html.replace(f'href="#{k}"', f'href="{p}{k}/"')
    return html

def page_class(slug):
    return "page-home" if slug == "" else "page-sub"

count = 0
for slug, title, desc, _ in PAGES:
    body = fix_links(BODY[slug](), slug)
    if slug:
        # Put a back link at the top of the first .wrap on every sub-page.
        body = body.replace('<div class="wrap">',
            f'<div class="wrap">\n      <a class="back-home" href="{prefix(slug)}">'
            '<svg viewBox="0 0 24 24"><path d="M19 12H6M12 19l-7-7 7-7"/></svg> Home</a>', 1)
    nav  = fix_links(build_nav(slug), slug)
    foot = fix_links(part("footer"), slug)
    p = prefix(slug)

    html = (build_head(slug, title, desc)
            + f'</head>\n<body class="{page_class(slug)}">\n\n'
            + '<div class="grain" aria-hidden="true"></div>\n'
            + '<div class="orbs" aria-hidden="true">\n  <span class="orb orb-1"></span>\n'
              '  <span class="orb orb-2"></span>\n  <span class="orb orb-3"></span>\n</div>\n\n'
            + '<a class="skip" href="#main">Skip to content</a>\n\n'
            + nav
            + '<main id="main">\n\n' + body + '\n</main>\n\n'
            + foot + '\n\n'
            + f'<script src="{p}assets/main.js"></script>\n</body>\n</html>\n')

    out = os.path.join(R, "index.html" if slug == "" else os.path.join(slug, "index.html"))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w").write(html)
    count += 1
    print(f"  wrote {'/' if not slug else '/'+slug+'/'}")

print(f"{count} pages built")
