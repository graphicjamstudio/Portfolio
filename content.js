/* =====================================================================
   PORTFOLIO CONTENT — this is the only file you need to edit.
   ---------------------------------------------------------------------
   • Add a project: copy one { name, files } block inside `projects`.
   • File types inside a project:
       "doc"    → text window (like About info.txt). `body` = paragraphs.
       "pdf"    → scrolling page viewer. `pages` = images of each PDF page
                  (export your PDF pages as JPG/PNG, e.g. assets/nivea/cs-1.jpg).
                  Leave `pages` empty to show placeholder pages.
       "scroll" → one long design image scrolled inside the window
                  (e.g. a full website screen). `image` = path to the image.
                  Leave empty to show a placeholder.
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

  // Size of the whole interface.
  // "fit" = scales like your 1440×900 Figma frame on any screen. Or a number: 1 = 100%, 0.95 = 95%.
  scale: "fit",

  // Music player in the top bar — switched off for now (empty list hides it).
  // To turn on: { title: "Song", artist: "Artist", src: "assets/music/song.mp3", cover: "assets/music/cover.jpg" }
  music: [],

  about: {
    title: "About info.txt",
    body: [
      "I'm a UI/UX & Motion Graphics Designer with an overall experience of 9+ years in the media field.",
      "Mentoring in designing is also a skill that I practice in as it helps me learn new skills. I love to work alongside designers to see their vision come to life and help pull off pixel perfection."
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
  // icon = your exported SVG · bg = splash colour · level = how well you know it (0–100)
  tools: [
    { name: "Figma", icon: "assets/icons/figma.svg", bg: "#ff7361", level: 70,
      tagline: "Interface design & prototyping",
      about: "A collaborative design tool for websites and apps. I use it to wireframe, design screens, build design systems and make clickable prototypes." },
    { name: "After Effects", icon: "assets/icons/after-effects.svg", bg: "#9999ff", level: 75,
      tagline: "Motion graphics & visual effects",
      about: "Adobe's animation and compositing software. I use it for motion graphics, UI animations, title sequences and explainer videos." },
    { name: "Photoshop", icon: "assets/icons/photoshop.svg", bg: "#31a8ff", level: 70,
      tagline: "Image editing & compositing",
      about: "Adobe's image editor. I use it for retouching, photo manipulation, compositing and preparing visuals for web and social." },
    { name: "Illustrator", icon: "assets/icons/illustrator.svg", bg: "#ff9a00", level: 70,
      tagline: "Vector graphics & illustration",
      about: "Adobe's vector design software. I use it to create icons, logos, illustrations and graphics that stay sharp at any size." },
    { name: "Blender", icon: "assets/icons/blender.svg", bg: "#e97601", level: 20,
      tagline: "3D modelling & rendering",
      about: "Free, open-source 3D software for modelling, lighting, animation and rendering. I'm learning it for product renders and 3D motion." }
  ],

  projects: [
    {
      name: "ARCON",
      files: [
        { type: "doc", name: "About the project.txt", width: 460, height: 540, body: [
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
        ]}
      ]
    },
    {
      name: "Render Clinic",
      files: [
        { type: "doc", name: "About the project.txt", width: 460, height: 560, body: [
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
          ]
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
        ]}
      ]
    },
    {
      name: "NIVEA",
      files: [
        { type: "doc", name: "About the project.txt", body: [
          "Write a short brief here: the client, the problem, and your role.",
          "Then list what you did — research, UI, motion, design system — and the outcome."
        ]},
        { type: "pdf", name: "Case study.pdf", pages: [] },
        { type: "scroll", name: "Website design.png", image: "" }
      ]
    },
    {
      name: "UltraTech",
      files: [
        { type: "doc", name: "About the project.txt", body: ["Project description goes here."] },
        { type: "pdf", name: "Case study.pdf", pages: [] },
        { type: "scroll", name: "App screens.png", image: "" }
      ]
    },
    {
      name: "TATA Neu",
      files: [
        { type: "doc", name: "About the project.txt", body: ["Project description goes here."] },
        { type: "pdf", name: "Case study.pdf", pages: [] },
        { type: "scroll", name: "Design.png", image: "" }
      ]
    },
    {
      name: "MSD",
      files: [
        { type: "doc", name: "About the project.txt", body: ["Project description goes here."] },
        { type: "pdf", name: "Case study.pdf", pages: [] }
      ]
    },
    {
      name: "HCCB",
      files: [
        { type: "doc", name: "About the project.txt", body: ["Project description goes here."] },
        // openOnStart: true → this window is already open when the site loads (as in the Figma frame)
        { type: "scroll", name: "Website design", title: "HCCB Beverages Website", image: "assets/hccb/website.jpg", openOnStart: true }
      ]
    }
  ]
};
