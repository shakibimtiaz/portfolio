/*
  Blog posts shown in the "Posts" section.
  To add a post: copy one object, put its photos in assets/img/posts/, and fill in the fields.
  - category: one of "engineering", "career", "speaking", "community" (used by the filter buttons)
  - date: optional, free text (e.g. "June 2022"); leave "" to hide it
  - images: first image is the card cover
  - body: HTML paragraphs/lists
*/
window.POSTS = [
  {
    id: "face-auth",
    category: "engineering",
    title: "Offline-first face authentication and anti-spoofing in Flutter",
    date: "",
    excerpt:
      "A look under the hood at the per-frame pipeline behind an offline attendance app: ML Kit detection, MobileFaceNet recognition and MiniFASNet liveness, all running offline on the phone.",
    images: [{ src: "assets/img/posts/face-auth-pipeline.png", alt: "Flowchart of the per-frame face recognition and liveness pipeline", fit: "contain" }],
    body: `
      <p>In remote field environments, workforce attendance systems need to be fast, completely offline capable, and resilient against spoofing, such as someone holding up a printed photo or a phone screen.</p>
      <p>Here is a look under the hood at the per-frame face authentication pipeline we engineered on mobile:</p>
      <h4>1. Fast detection and session tracking</h4>
      <p>Every camera frame runs through Google ML Kit Face Detection in fast mode. It verifies that only a single face is present and uses tracking IDs to ensure that if a new person steps into the frame, the session immediately resets, preventing one worker's liveness check from carrying over to another.</p>
      <h4>2. Parallel recognition (MobileFaceNet)</h4>
      <ul>
        <li><strong>Quality gate and alignment:</strong> frames with extreme head angles (yaw &gt; 20°, roll &gt; 30°) or closed eyes are filtered out. Using 5 facial landmarks, a 112×112 aligned face crop is sampled directly from the raw camera frame for maximum speed.</li>
        <li><strong>192-D embeddings:</strong> MobileFaceNet (TFLite) generates a 192-value L2-normalised embedding and computes cosine similarity against local SQLite records.</li>
        <li><strong>Strict consensus:</strong> a match requires a similarity score ≥ 0.65, a clear margin of ≥ 0.08 over the next closest worker, and 3 consecutive winning frames.</li>
      </ul>
      <h4>3. Dual-layer liveness detection (MiniFASNet + blink fallback)</h4>
      <ul>
        <li><strong>Passive anti-spoofing:</strong> two MiniFASNet models analyse expanded face crops (×2.7 and ×4.0 scale) to detect screen glare, moiré patterns or paper edges. An average "real" score ≥ 0.80 across 3 consecutive frames confirms liveness automatically.</li>
        <li><strong>Active blink fallback:</strong> harsh outdoor lighting can sometimes lower passive confidence. If passive liveness hasn't passed after 15 frames, the app prompts the user to blink, verifying an open → closed → open eye sequence while still blocking known spoofs.</li>
      </ul>
      <p>Only when both recognition and liveness pass in parallel does the app unlock the attendance entry screen, typically in under a second.</p>
    `,
  },
  {
    id: "akijbashir-cables",
    category: "career",
    title: "At the launch of AkijBashir Cables",
    date: "",
    excerpt:
      "Present at the official launch of AkijBashir Cables, and proud to have helped build the mobile app made for electricians across the country.",
    images: [
      { src: "assets/img/posts/cables-1.jpg", alt: "AkijBashir Cables mobile app shown on stage with a QR code to download it" },
      { src: "assets/img/posts/cables-2.jpg", alt: "Launch stage screen showing 19 business units, 26K+ employees and 3 countries of operation" },
      { src: "assets/img/posts/cables-3.jpg", alt: "Shakib with colleagues at the launch event" },
      { src: "assets/img/posts/cables-4.jpg", alt: "Shakib in front of the AkijBashir logo at the launch" },
    ],
    body: `
      <p>Honored to be present at the official launch of <strong>AkijBashir Cables</strong> at the Bangladesh-China Friendship Conference Centre, a landmark entry by AkijBashir Group into Bangladesh's electrical wire and cable industry with groundbreaking three-layer insulated technology.</p>
      <p>Extremely proud to have contributed to the creation of the custom mobile application tailored for electricians, delivering practical value, enhanced safety and efficiency to professionals across the country.</p>
      <p>Grateful for the opportunity to witness and support this exciting new chapter focused on quality, reliability and national development. Here's to powering a safer, brighter future! ⚡</p>
    `,
  },
  {
    id: "uset-python",
    category: "speaking",
    title: "Running a “Python for Everyone” workshop at USET",
    date: "",
    excerpt:
      "Invited by the University of Skill Enrichment and Technology to run a hands-on workshop introducing Python.",
    images: [
      { src: "assets/img/posts/uset-1.jpg", alt: "Receiving an appreciation plaque at the Python for Everyone workshop" },
      { src: "assets/img/posts/uset-2.jpg", alt: "Shakib speaking during the workshop" },
      { src: "assets/img/posts/uset-3.jpg", alt: "Participants following the 'Why learn Python?' slide" },
    ],
    body: `
      <p>Alhamdulillah, it's a new and great experience!</p>
      <p>Thanks to the <strong>University of Skill Enrichment and Technology (USET)</strong> for inviting me to conduct a workshop on <strong>“Python for Everyone”</strong>. I'm truly honoured.</p>
    `,
  },
  {
    id: "gucc-reception",
    category: "community",
    title: "A farewell reception from GUCC",
    date: "",
    excerpt:
      "After three years of serving the Green University Computer Club, a reception I'll always remember.",
    images: [
      { src: "assets/img/posts/gucc-reception-1.jpg", alt: "Receiving a crest from university officials at the GUCC reception" },
      { src: "assets/img/posts/gucc-reception-2.jpg", alt: "Crest, certificate of appreciation and flowers from GUCC" },
    ],
    body: `
      <p>Thanks to the <strong>Green University Computer Club (GUCC)</strong> for this wonderful reception. 🥰</p>
      <p>I am very proud that I've served three years with this wonderful organization. You will always be in my heart ❤️ Thank you so much for everything.</p>
    `,
  },
  {
    id: "gucc-certificate",
    category: "community",
    title: "Certified for serving as Vice President (Technical), GUCC",
    date: "",
    excerpt:
      "A certificate for my term as Vice President (Technical) of the Green University Computer Club.",
    images: [{ src: "assets/img/posts/gucc-certificate.jpg", alt: "Receiving the certificate for serving as Vice President (Technical)" }],
    body: `
      <p>Thanks to the <strong>Green University Computer Club</strong> for certifying me for serving as the <strong>Vice President (Technical)</strong> of the organization.</p>
      <p>It's always a pleasure to work with such a wonderful organization as GUCC. For me it's not only a club, it's a part of my emotions. Always love for GUCC ❤️</p>
    `,
  },
  {
    id: "sylhet-film",
    category: "creative",
    title: "Lost in the Green Hills of Sylhet",
    date: "",
    excerpt: "A short travel film I shot and edited, wandering through the tea gardens and green hills of Sylhet.",
    video: "jNVEiJe8PwQ",
    images: [{ src: "https://i.ytimg.com/vi/jNVEiJe8PwQ/hqdefault.jpg", alt: "Green hills of Sylhet, video thumbnail" }],
    body: `
      <p>Away from the screen for a bit: a short film I shot and edited myself, capturing the green hills and calm of Sylhet. 🌿</p>
      <p><a href="https://youtu.be/jNVEiJe8PwQ" target="_blank" rel="noopener">Watch on YouTube →</a></p>
    `,
  },
  {
    id: "orientation-fall-2022",
    category: "speaking",
    title: "Hosting the CSE Fresher's Orientation, Fall 2022",
    date: "Fall 2022",
    excerpt: "Hosted the CSE Fresher's Orientation for Fall 2022, organised by GUCCPC.",
    images: [
      { src: "assets/img/posts/orientation-fall22-1.jpg", alt: "Organisers and guests on stage at the Fall 2022 Fresher's Orientation" },
      { src: "assets/img/posts/orientation-fall22-2.jpg", alt: "Shakib hosting at the podium" },
      { src: "assets/img/posts/orientation-fall22-3.jpg", alt: "Co-hosting the orientation programme" },
      { src: "assets/img/posts/orientation-fall22-4.jpg", alt: "New students in the audience" },
    ],
    body: `
      <p>Fresher's Orientation, Fall 2022, organized by <strong>GUCCPC</strong>. Thanks to GUCCPC for giving me the opportunity to host the program.</p>
    `,
  },
  {
    id: "icpc-2022",
    category: "community",
    title: "ICPC Asia Dhaka Regional Preliminary Contest 2022",
    date: "2022",
    excerpt: "Competing as team Noob_GUB_Coders at the ICPC Asia Dhaka Regional Preliminary.",
    images: [{ src: "assets/img/posts/icpc-2022.jpg", alt: "Team Noob_GUB_Coders at their contest desk" }],
    body: `
      <p><strong>ICPC Asia Dhaka Regional Preliminary Contest 2022</strong></p>
      <p>Team <strong>#Noob_GUB_Coders</strong></p>
    `,
  },
  {
    id: "orientation-summer-2022",
    category: "speaking",
    title: "Hosting the CSE Fresher's Orientation, Summer 2022",
    date: "June 2022",
    excerpt:
      "Hosted the Fresher's Orientation for the CSE 222 batch at Green University's permanent campus.",
    images: [
      { src: "assets/img/posts/orientation-summer22-1.jpg", alt: "Shakib hosting at the podium at the Summer 2022 orientation" },
      { src: "assets/img/posts/orientation-summer22-2.jpg", alt: "Faculty panel at the Summer 2022 Fresher's Orientation" },
      { src: "assets/img/posts/orientation-summer22-3.jpg", alt: "Co-hosting at the podium" },
    ],
    body: `
      <p>Fresher's Orientation Program for the <strong>CSE 222 batch</strong> of Green University of Bangladesh, Permanent Campus, organized by the Green University Computer Club Permanent Campus.</p>
      <p>Special thanks to GUCCPC for selecting me as a host of the program.</p>
    `,
  },
];
