/**
 * NMG Project Page Configuration
 * ------------------------------------------------------------
 * Toggle `anonymous: true` for double-blind review and `anonymous: false`
 * for arXiv / public release.
 */
window.NMG_SITE_CONFIG = {
  anonymous: false,

  title: "Neural Motion Generator",
  subtitle: "Learning Ordered Multi-Goal Motion without Demonstrations",

  // Optional short label shown beside the topbar mark (leave "" to omit)
  brandSubtitle: "Neural Motion Generator",

  // Used when anonymous === true
  showAnonymousAuthors: false,
  anonymousAuthors: [
    { name: "Anonymous Authors", affiliation: "" }
  ],

  // Used when anonymous === false
  publicAuthors: [
    { name: "Chen Yang", url: "", affilIds: [1, 2] },
    { name: "Yueci Deng", url: "", affilIds: [1, 2] },
    { name: "Zhiyuan Hong", url: "", affilIds: [3] },
    { name: "Xudong Han", url: "", affilIds: [2, 4] },
    { name: "Jian Chen", url: "", affilIds: [2] },
    { name: "Jietao Chen", url: "", affilIds: [2] },
    { name: "Kui Jia", url: "", affilIds: [1, 2] },
    { name: "Guiliang Liu", url: "", affilIds: [1] }
  ],
  affiliations: [
    { id: 1, name: "The Chinese University of Hong Kong, Shenzhen" },
    { id: 2, name: "Dexforce" },
    { id: 3, name: "Shanghai Jiao Tong University" },
    { id: 4, name: "Southern University of Science and Technology" }
  ],

  // Header action buttons (external deliverables; in-page section nav lives in topbar)
  links: {
    anonymous: [
      { label: "Code", badge: "Coming Soon", icon: "code", url: "" }
    ],
    public: [
      { label: "arXiv", icon: "arxiv", url: "https://arxiv.org/abs/2612.18506" },
      { label: "Paper (PDF)", icon: "paper", url: "./paper.pdf" },
      { label: "Code", badge: "Coming Soon", icon: "code", url: "" }
    ]
  },

  bibtexAnonymous: `@article{nmg2026,
  title   = {Neural Motion Generator: Learning Ordered Multi-Goal Motion without Demonstrations},
  author  = {Anonymous Authors},
  journal = {Preprint},
  year    = {2026}
}`,

  bibtexPublic: `@article{yang2026nmg,
  title   = {Neural Motion Generator: Learning Ordered Multi-Goal Motion without Demonstrations},
  author  = {Chen Yang and Yueci Deng and Zhiyuan Hong and Xudong Han and Jian Chen and Jietao Chen and Kui Jia and Guiliang Liu},
  journal = {arXiv preprint arXiv:2612.18506},
  year    = {2026}
}`
};
