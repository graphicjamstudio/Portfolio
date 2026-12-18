/* =====================================================================
   PORTFOLIO CONTENT — this is the only file you need to edit.
   ---------------------------------------------------------------------
   • Add a project: copy one { name, files } block inside `projects`.
   • File types inside a project:
       "doc"    → text window (like About info.txt). `body` = paragraphs.
                  Web addresses (https://…) in the text become clickable links.
       "pdf"    → scrolling page viewer. `pages` = images of each PDF page
                  (export your PDF pages as JPG/PNG, e.g. assets/nivea/cs-1.jpg).
                  Leave `pages` empty to show placeholder pages.
       "video"  → a video that plays inside the window. `src` = .mp4 file.
       "scroll" → one long design image scrolled inside the window
                  (e.g. a full website screen). `image` = path to the image.
                  Leave empty to show a placeholder.
       "site"   → a live, interactive web page inside the window
                  (e.g. a coded prototype). `src` = path to its index.html.
   • Optional per window: width / height (px), color (title-bar colour).
   • In a "doc" body: "# Heading" makes a heading, ["a", "b"] makes a
     bullet list, and "Label: text" puts the label in bold.
   • On a "pdf": seamless: true stacks pages with no gaps (for case studies
     exported as one long design cut into sections).
   ===================================================================== */

window.PORTFOLIO = {
  owner: "Silas Joe Peter",

  // Profile button (top-left) and its pop-up card.
  profile: {
    short: "Joe",                         // shown in the top bar
    first: "Silas",
    name: "Joe Peter",
    role: "UI/UX & Motion Graphic Designer",
    photo: "assets/profile.jpg",
    linkedin: "https://www.linkedin.com/in/joe-peter/",
    behance: "https://be.net/joe_skyblu",
    email: "joepeter08@gmail.com"
  },

  // Desktop widgets (top right): live clock, weather and calendar. show: false hides them.
  // weather: shows the visitor's own city (worked out by Cloudflare, no pop-up). The city below is the
  // fallback, used when that isn't available. visitorLocation: false = always use the city below.
  // holidays are "MM-DD" dates shown in red.
  widgets: {
    show: true,
    weather: { visitorLocation: true, city: "Bangalore", lat: 12.97, lon: 77.59, refreshMinutes: 15 },
    holidays: ["01-01", "01-26", "08-15", "10-02", "12-25"]
  },

  // Size of the whole interface.
  // "fit" = scales like your 1440×900 Figma frame on any screen. Or a number: 1 = 100%, 0.95 = 95%.
  scale: "fit",

  // Music player in the top bar — switched off for now (empty list hides it).
  // To turn on: { title: "Song", artist: "Artist", src: "assets/music/song.mp3", cover: "assets/music/cover.jpg" }
  music: [],

  // About window: photo + intro at the top, then sections, then a photo grid.
  // Sections use the same formatting as project docs ("# Heading", ["bullet", "list"]).
  // Each photo: src (large) · thumb (small, for the grid) · caption · pos (which part to keep when cropped square)
  about: {
    title: "About info.txt",
    width: 540, height: 600,
    photo: "assets/about/main.jpg",
    hello: "Hi, I'm Joe",
    role: "UI/UX & Motion Graphic Designer",
    facts: ["Assistant Manager, UI/UX", "9+ years in design", "From Chennai · Based in Bangalore"],
    body: [
      "# What I do",
      "I lead a UI/UX team as an Assistant Manager, finding and fixing real user problems in an app product.",
      "# How I got here",
      "I started out in graphic design. Out of curiosity, and wanting to be a jack of all trades, I kept picking up new software along the way. That range led me to lead teams on website and motion graphics projects at different companies, before I moved fully into UI/UX.",
      "# What's next",
      ["Experimenting more with AI in my work, for research and as a tool to work faster", "Bringing 3D objects from Blender into my designs"],
      "# Off the clock",
      "You'll usually find me outdoors. I play Ultimate Frisbee and travel for tournaments across India, and play badminton every week to stay fit. Most weekends I'm on a short bike trip around the state, or travelling somewhere new.",
      "# Photos"
    ],
    photos: [
      { src: "assets/about/frisbee-match.jpg",  thumb: "assets/about/frisbee-match-t.jpg",  caption: "Tournament day",  pos: "50% 40%" },
      { src: "assets/about/hilltop-break.jpg",  thumb: "assets/about/hilltop-break-t.jpg",  caption: "Hilltop break",   pos: "60% 60%" },
      { src: "assets/about/the-bike.jpg",       thumb: "assets/about/the-bike-t.jpg",       caption: "My ride",         pos: "50% 62%" },
      { src: "assets/about/frisbee-throw.jpg",  thumb: "assets/about/frisbee-throw-t.jpg",  caption: "Frisbee",         pos: "40% 50%" },
      { src: "assets/about/badminton.jpg",      thumb: "assets/about/badminton-t.jpg",      caption: "Weekly badminton", pos: "60% 40%" },
      { src: "assets/about/design-event.jpg",   thumb: "assets/about/design-event-t.jpg",   caption: "Config '26",      pos: "50% 45%" },
      { src: "assets/about/lakeside.jpg",       thumb: "assets/about/lakeside-t.jpg",       caption: "Lakeside",        pos: "50% 70%" },
      { src: "assets/about/stream-stop.jpg",    thumb: "assets/about/stream-stop-t.jpg",    caption: "Trail stop",      pos: "70% 35%" },
      { src: "assets/about/tea-hills.jpg",      thumb: "assets/about/tea-hills-t.jpg",      caption: "Tea hills",       pos: "50% 60%" },
      { src: "assets/about/beach.jpg",          thumb: "assets/about/beach-t.jpg",          caption: "By the sea",      pos: "40% 60%" },
      { src: "assets/about/snorkelling.jpg",    thumb: "assets/about/snorkelling-t.jpg",    caption: "Snorkelling",     pos: "50% 70%" },
      { src: "assets/about/island-boat.jpg",    thumb: "assets/about/island-boat-t.jpg",    caption: "Island hopping",  pos: "40% 60%" }
    ]
  },

  // Resume (PDF icon on the shelf). `pages` = images shown in the window,
  // `file` = the real PDF people download. Replace both when you update your resume.
  resume: {
    title: "Resume.pdf",
    pages: ["assets/resume/page-1.jpg"],
    file: "assets/resume/Silas_Joe_Peter_Resume.pdf",
    downloadName: "Silas_Joe_Peter_Resume.pdf"
  },
  // Where the optional email/phone from the download form is sent (Cloudflare function in /functions).
  leadEndpoint: "/api/lead",

  // Dock tools (left side of the shelf). Clicking one opens its splash screen.
  // icon = your exported SVG · bg = splash colour · years = years using it · love = how much you love it (0–100)
  tools: [
    { name: "Figma", icon: "assets/icons/figma.svg", bg: "#ff7361", years: 6, love: 90,
      tagline: "Interface design & prototyping",
      about: "My main workspace for UI/UX. I use it to wireframe, design websites and apps, build design systems and prototype interactions before handing them to developers." },
    { name: "After Effects", icon: "assets/icons/after-effects.svg", bg: "#9999ff", years: 8, love: 85,
      tagline: "Motion graphics & visual effects",
      about: "Where my designs start to move. I animate UI interactions, product launches and brand videos, like the charging and RAM animations for the OnePlus 11 store page on Amazon." },
    { name: "Photoshop", icon: "assets/icons/photoshop.svg", bg: "#31a8ff", years: 10, love: 80,
      tagline: "Image editing & compositing",
      about: "My go-to for imagery. I retouch and composite product and campaign visuals, and prepare images for websites, such as the Glow & Lovely InstaGlow page." },
    { name: "Illustrator", icon: "assets/icons/illustrator.svg", bg: "#ff9a00", years: 10, love: 90,
      tagline: "Vector graphics & illustration",
      about: "Where I build with vectors. I create logos, icons, illustrations and brand graphics, and prepare clean assets for my design and motion work." },
    { name: "Blender", icon: "assets/icons/blender.svg", bg: "#e97601", years: 4, love: 60,
      tagline: "3D modelling & rendering",
      about: "My space for 3D. I model, light and render products and scenes to add depth to my motion and design work." }
  ],

  // Sections in the Projects window, top to bottom. A section with no projects is hidden.
  // To move a project, change its `group` below.
  projectGroups: [
    { id: "recent", label: "Recent" },
    { id: "older", label: "Older" },
    { id: "way older", label: "Way older" }
  ],

  projects: [
    {
      name: "BRWN Factor",
      group: "recent",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 600, body: [
          "# BRWN Factor",
          "Website design for BRWN Factor, a luxury lingerie brand based in Coimbatore and created for brown women. The website launched in March 2026, around International Women's Day.",
          ["Type: Freelance", "Role: Lead designer", "Pages: Homepage, Our Story, Collections, Product page, FAQs", "Timeline: ~1.5 months design, 0.5–1 month development"],
          "# The challenge",
          "Designing a website for a new brand, built on a distinct set of USPs for South Indian brown women. With no existing presence, the website needed to introduce the brand, communicate its value proposition clearly and establish a premium perception.",
          "# My role",
          "I led the project and the design, working closely with a freelance developer through build and launch. I defined the visual direction for the photography with a moodboard and Pinterest references, and finalised it with the team and the photographer.",
          "# The approach",
          "The brand's USPs are positioned directly beneath the hero, followed by a concise, intuitive flow for Indian shoppers. The process covered referencing, wireframing, design and prototyping of hover and scroll interactions.",
          "# Live website",
          "The website is live. Visitors are encouraged to explore it to experience the design, imagery and interactions in full.",
          "Website: https://brwnfactor.com/"
        ]},
        // Case study exported as 17 sections. `seamless` stacks them with no gaps.
        { type: "pdf", name: "Case study.pdf", seamless: true, width: 900, height: 640, pages: [
          "assets/brwn/case-1.jpg", "assets/brwn/case-2.jpg", "assets/brwn/case-3.jpg", "assets/brwn/case-4.jpg", "assets/brwn/case-5.jpg", "assets/brwn/case-6.jpg", "assets/brwn/case-7.jpg", "assets/brwn/case-8.jpg", "assets/brwn/case-9.jpg", "assets/brwn/case-10.jpg", "assets/brwn/case-11.jpg", "assets/brwn/case-12.jpg", "assets/brwn/case-13.jpg", "assets/brwn/case-14.jpg", "assets/brwn/case-15.jpg", "assets/brwn/case-16.jpg", "assets/brwn/case-17.jpg"
        ]},
        { type: "scroll", name: "Homepage design", title: "BRWN Factor — Homepage", image: "assets/brwn/homepage.jpg" },
        { type: "scroll", name: "Our Story design", title: "BRWN Factor — Our Story", image: "assets/brwn/our-story.jpg" }
      ]
    },
    {
      name: "Render Clinic",
      group: "recent",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 560, body: [
          "# Render Clinic",
          "Website redesign for one of Chennai's leading dermatology and aesthetic clinics. Trusted offline for evidence-based care and advanced laser treatments, its website didn't reflect that premium standing.",
          ["Role: UI/UX Designer", "Duration: 120 hours", "Tools: Figma, Photoshop, Illustrator"],
          "# The problem",
          ["Generic healthcare look", "Colours lacked warmth and premium appeal", "Dated, inconsistent typography", "Brand personality didn't come through"],
          "# The outcome",
          "A site that feels like a premium dermatology practice:",
          ["Communicates expertise clearly", "Makes treatments easier to discover", "Builds an emotional connection with patients", "Sets a consistent, scalable visual identity", "Makes booking a consultation intuitive"],
          "# Key learnings",
          [
            "Trust is instant: patients judge a clinic's credibility within seconds.",
            "Warmth + precision: premium healthcare needs empathy and clinical professionalism in balance.",
            "Hierarchy over decoration: clear type and spacing do more for usability than extra visuals.",
            "Patients first: content written around their concerns, not medical jargon, is easier to find."
          ],
          "# Live website",
          "The website is live. Visitors are encouraged to explore it to experience the redesign in full.",
          "Website: https://renderclinic.com/"
        ]},
        // Case study exported from Figma as 7 PNG sections → compressed to JPG. `seamless` stacks them with no gaps.
        { type: "pdf", name: "Case study.pdf", seamless: true, width: 900, height: 640, pages: [
          "assets/render-clinic/case-1.jpg",
          "assets/render-clinic/case-2.jpg",
          "assets/render-clinic/case-3.jpg",
          "assets/render-clinic/case-4.jpg",
          "assets/render-clinic/case-5.jpg",
          "assets/render-clinic/case-6.jpg",
          "assets/render-clinic/case-7.jpg"
        ]},
        { type: "scroll", name: "Desktop design", title: "Render Clinic — Desktop design", image: "assets/render-clinic/desktop.jpg" },
        { type: "scroll", name: "Mobile design", title: "Render Clinic — Mobile design", image: "assets/render-clinic/mobile.jpg", width: 420, height: 680 }
      ]
    },
    {
      name: "AgriXe",
      group: "recent",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 560, body: [
          "# AgriXe",
          "Pitch design for AgriXe, a spice trade and export brand. AgriXe runs a merchant-to-merchant platform where traders bid on, buy and sell spice lots.",
          ["Role: UI/UX Designer", "Type: Pitch design (desktop website)", "Tools: Figma"],
          "# The brief",
          "The website needed to do three things:",
          ["Promote the AgriXe app", "Explain how the app works", "Introduce the company and what it does"],
          "# The approach",
          [
            "An animated opening that carries visitors from the hero into the platform's key figures.",
            "A step-by-step overview of how bidding, selling and choosing lots works in the app.",
            "A sourcing section that presents the quality of the spices traded on the platform.",
            "A features walkthrough and a download section to drive app installs."
          ],
          "# Outcome",
          "The pitch was not taken forward. The design is presented here as an interactive website, built from the Figma prototype.",
          "Open Interactive website and scroll through it to see the animations."
        ]},
        // Live, scrollable build of the design (assets/agrixe/site/index.html), shown in an iframe.
        { type: "site", name: "Interactive website", title: "AgriXe — Interactive website", src: "assets/agrixe/site/index.html", width: 1040, height: 620 }
      ]
    },
    {
      name: "ARCON",
      group: "older",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 540, body: [
          "# ARCON",
          "Website revamp for a digital security company that provides Privileged Access Management (PAM) and IT risk-control and compliance products.",
          ["Client: ARCON Net", "Industry: Digital security", "Year: 2025", "Tools: Figma, Illustrator, After Effects"],
          "# The problem",
          "The old website was holding the company back:",
          ["Outdated look and hard to navigate", "Key information and links were missing", "The homepage didn't explain the full range of services", "Weak credibility and few leads"],
          "# The solution",
          "A modern, intuitive UI/UX revamp:",
          ["A clear homepage story covering every service and product", "Easy flow of information across the site", "Signals that build industry credibility", "Layouts optimised for lead generation"]
        ]},
        { type: "pdf", name: "Case study.pdf", seamless: true, width: 900, height: 640, pages: [
          "assets/arcon/case-1.jpg", "assets/arcon/case-2.jpg", "assets/arcon/case-3.jpg",
          "assets/arcon/case-4.jpg", "assets/arcon/case-5.jpg", "assets/arcon/case-6.jpg",
          "assets/arcon/case-7.jpg"
        ]},
        { type: "scroll", name: "Desktop design", title: "ARCON — Desktop design", image: "assets/arcon/desktop.jpg" },
        { type: "scroll", name: "Mobile design", title: "ARCON — Mobile design", image: "assets/arcon/mobile.jpg", width: 420, height: 680 },
        // Moodboard: 13 landscape pages, shown with gaps like a PDF.
        { type: "pdf", name: "Moodboard", width: 900, height: 600, pages: [
          "assets/arcon/moodboard/page-1.jpg", "assets/arcon/moodboard/page-2.jpg", "assets/arcon/moodboard/page-3.jpg", "assets/arcon/moodboard/page-4.jpg", "assets/arcon/moodboard/page-5.jpg", "assets/arcon/moodboard/page-6.jpg", "assets/arcon/moodboard/page-7.jpg", "assets/arcon/moodboard/page-8.jpg", "assets/arcon/moodboard/page-9.jpg", "assets/arcon/moodboard/page-10.jpg", "assets/arcon/moodboard/page-11.jpg", "assets/arcon/moodboard/page-12.jpg", "assets/arcon/moodboard/page-13.jpg"
        ]}
      ]
    },
    {
      name: "Centre for Sight",
      group: "older",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 600, body: [
          "# Centre for Sight",
          "A website redesign proposal for one of India's leading eye-care networks, with more than 80 centres across 30 cities.",
          ["Type: Pitch design", "Role: Design lead", "Scope: UX research, UI design", "Platform: Mobile first (89.4% of visitors use mobile)"],
          "# My role",
          "I led the design process from research through to the final screens, supported by my manager, who contributed guidance on the information structure. The design was refined through several rounds of internal review.",
          "# The problem",
          "The existing website appeared outdated and cluttered, and patients struggled to find the information they needed. This was reflected in an 81% bounce rate and a 0.30% call-back conversion rate.",
          "# The solution",
          "A cleaner, structured experience tailored to patients' needs, with simpler navigation, generous spacing and a clear path to booking an appointment.",
          "# Key learnings",
          "The iterative review process strengthened my approach to structuring information for diverse user groups, and to presenting and justifying design decisions to stakeholders."
        ]},
        // Case study exported as 15 sections. `seamless` stacks them with no gaps.
        { type: "pdf", name: "Case study.pdf", seamless: true, width: 900, height: 640, pages: [
          "assets/cfs/case-1.jpg", "assets/cfs/case-2.jpg", "assets/cfs/case-3.jpg", "assets/cfs/case-4.jpg", "assets/cfs/case-5.jpg", "assets/cfs/case-6.jpg", "assets/cfs/case-7.jpg", "assets/cfs/case-8.jpg", "assets/cfs/case-9.jpg", "assets/cfs/case-10.jpg", "assets/cfs/case-11.jpg", "assets/cfs/case-12.jpg", "assets/cfs/case-13.jpg", "assets/cfs/case-14.jpg", "assets/cfs/case-15.jpg"
        ]},
        { type: "scroll", name: "Desktop design", title: "Centre for Sight — Desktop design", image: "assets/cfs/desktop.jpg" },
        { type: "scroll", name: "Mobile design", title: "Centre for Sight — Mobile design", image: "assets/cfs/mobile.jpg", width: 420, height: 680 }
      ]
    },
    {
      name: "OnePlus",
      group: "older",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 580, body: [
          "# OnePlus 11 5G × Amazon",
          "Amazon brand store page for the launch of the OnePlus 11 5G, designed at Schbang while working as a vendor for Amazon.",
          ["Role: UI/UX Designer", "Agency: Schbang (vendor for Amazon)", "Year: 2023", "Tools: Figma, After Effects"],
          "# The brief",
          "OnePlus supplied its product assets and existing designs. The store page had to be recreated for Amazon using only the components available in the Amazon page builder.",
          "# The approach",
          [
            "Replanned the existing OnePlus design and redesigned each section to work within the page builder's components.",
            "Five feature sections present the Hasselblad camera, portrait mode, gaming, charging and RAM.",
            "Interactive moments include a zoom slider for the camera and a portrait gallery."
          ],
          "# Motion",
          "For the final two sections, charging and RAM, I conceived and animated custom motion in After Effects using the PNG assets supplied by OnePlus. I pitched the concept to the Amazon team, who approved it for the page.",
          "# Outcome",
          "The page went live with the launch of the OnePlus 11 5G.",
          "Open Interactive website and scroll through it to see the animations."
        ]},
        { type: "site", name: "Interactive website", title: "OnePlus 11 5G × Amazon — Interactive website", src: "assets/oneplus/site/index.html", width: 1040, height: 620 }
      ]
    },
    {
      name: "Fable",
      group: "older",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 440, height: 470, body: [
          "# Fable by the Sea",
          "Landing page for a new premium skincare brand launching with one product, a retinol serum, and no website yet.",
          ["Role: UI/UX Designer", "Year: 2024 · 1 week", "Tools: Figma, Photoshop"],
          "# The goal",
          "Introduce the brand and tell one product's story, its features, ingredients and USPs, in a calm, premium way.",
          "# Outcome",
          "The client liked the flow and took the design. It hasn't been built yet."
        ]},
        // Case study exported as 8 sections. `seamless` stacks them with no gaps.
        { type: "pdf", name: "Case study.pdf", seamless: true, width: 900, height: 640, pages: [
          "assets/fable/case-1.jpg", "assets/fable/case-2.jpg", "assets/fable/case-3.jpg", "assets/fable/case-4.jpg",
          "assets/fable/case-5.jpg", "assets/fable/case-6.jpg", "assets/fable/case-7.jpg", "assets/fable/case-8.jpg"
        ]},
        { type: "scroll", name: "Landing page", title: "Fable by the Sea — Landing page", image: "assets/fable/homepage.jpg" },
        // type "video": plays inside the window (muted, looping, with controls). poster = still shown while loading.
        { type: "video", name: "Design pitch.mp4", title: "Fable — Design pitch", src: "assets/fable/pitch.mp4", poster: "assets/fable/poster.jpg" }
      ]
    },
    {
      name: "Glow & Lovely",
      group: "older",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 580, body: [
          "# Glow & Lovely InstaGlow",
          "Product landing page for InstaGlow, the multivitamin face wash by Glow & Lovely, designed at Schbang. The brand required a dedicated page to present the product's specifications and benefits.",
          ["Role: UI/UX Designer", "Agency: Schbang", "Year: 2024", "Timeline: 2 weeks, desktop and mobile", "Tools: Figma, Photoshop"],
          "# The brief",
          "A vibrant website to capture the audience's attention and present the product clearly in support of its campaign.",
          "# The approach",
          [
            "Water splashes, glossy capsules and light bubbles establish a fresh, refreshing visual language.",
            "The ingredients and benefits are arranged around the product rather than presented as long-form text.",
            "Subtle motion supports the experience, with splashes animating on scroll and descriptions responding on hover.",
            "Customer video testimonials and reviews build trust ahead of the final call to action."
          ],
          "# Collaboration",
          "I reported to my manager for design reviews and to resolve open questions, and collaborated with the developer during the build, exporting the assets and defining how each element should animate.",
          "# Outcome",
          "The page went live in 2024 and remained active for several months as part of the InstaGlow campaign. It has since been taken down."
        ]},
        { type: "pdf", name: "Case study.pdf", seamless: true, width: 900, height: 640, pages: [
          "assets/glow-lovely/case-1.jpg",
          "assets/glow-lovely/case-2.jpg",
          "assets/glow-lovely/case-3.jpg",
          "assets/glow-lovely/case-4.jpg",
          "assets/glow-lovely/case-5.jpg",
          "assets/glow-lovely/case-6.jpg",
          "assets/glow-lovely/case-7.jpg",
          "assets/glow-lovely/case-8.jpg",
          "assets/glow-lovely/case-9.jpg",
          "assets/glow-lovely/case-10.jpg",
          "assets/glow-lovely/case-11.jpg",
          "assets/glow-lovely/case-12.jpg",
          "assets/glow-lovely/case-13.jpg"
        ]},
        { type: "scroll", name: "Desktop design", title: "Glow & Lovely InstaGlow — Desktop design", image: "assets/glow-lovely/desktop.jpg" },
        { type: "scroll", name: "Mobile design", title: "Glow & Lovely InstaGlow — Mobile design", image: "assets/glow-lovely/mobile.jpg", width: 420, height: 680 }
      ]
    },
    {
      name: "HCCB",
      group: "older",   // "recent", "older" or "way older"
      files: [
        { type: "doc", name: "About project.txt", width: 460, height: 560, body: [
          "# HCCB",
          "A refresh of the Products page for Hindustan Coca-Cola Beverages (HCCB), showcasing the full range of brands under the company, including Coca-Cola, Sprite and Maaza.",
          ["Role: UI/UX Designer", "Year: Early 2023", "Timeline: About 1 week (research 3–4 days, design 3–4 days)", "Tools: Figma, Photoshop"],
          "# The process",
          "The first half of the project was spent on research and gathering ideas, followed by the design of the page itself. I also edited and prepared the product imagery myself in Photoshop.",
          "# Exploring AI imagery",
          "The project coincided with the early rollout of AI image generation. We experimented with generated concepts and used them in client discussions to show how different imagery directions could look on the page."
        ]},
        { type: "scroll", name: "Website design", title: "HCCB Beverages Website", image: "assets/hccb/website.jpg" }
      ]
    }
  ]
};
