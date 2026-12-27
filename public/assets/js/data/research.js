/* Research initiatives: MEDICAL ATLAS and ATLAS.
   Research only — no clinical validation or certification is claimed. */

window.MEDICAL_ATLAS = {
  intro:
    "A multidisciplinary medical research and knowledge-infrastructure initiative mapping specialties, diagnostic capabilities, research resources, and open-source medical technologies. Research only — not clinical guidance.",
  specialties: [
    { name: "Dermatology & Dermatopathology", detail: "Skin disease mapping, imaging, and pathology resources." },
    { name: "ENT & Audiology", detail: "Ear, nose, throat, and hearing diagnostics." },
    { name: "Dentistry & Oral Surgery", detail: "Oral health, surgery, and prosthodontics resources." },
    { name: "Orthopaedics & Sports Medicine", detail: "Musculoskeletal, injury, and rehabilitation." },
    { name: "Nephrology & Dialysis", detail: "Kidney function, renal replacement, dialysis." },
    { name: "Gastroenterology & Hepatology", detail: "Digestive and liver systems." },
    { name: "Pulmonology", detail: "Respiratory diagnostics and care." },
    { name: "Supporting disciplines", detail: "Identified during ongoing research." }
  ],
  openSource: [
    { name: "OpenEMR", note: "Electronic health records and medical practice management." },
    { name: "OHDSI Atlas", note: "Observational health-data analytics and characterization." },
    { name: "MONAI", note: "Medical open network for AI imaging." },
    { name: "3D Slicer", note: "Image computing and visualization platform." },
    { name: "Biopython", note: "Computational biology and bioinformatics tooling." }
  ],
  objectives: [
    "Comprehensive specialty mapping",
    "Subspecialty identification",
    "Diagnostic technology cataloguing",
    "Clinical research resource identification",
    "Open-source medical software discovery",
    "Medical data infrastructure research",
    "Identification of knowledge gaps",
    "Research completeness reviews"
  ]
};

window.ATLAS_RESEARCH = {
  intro:
    "Open-source technology research and knowledge mapping: discover, verify, evaluate, combine, and prototype useful technologies.",
  methodology: [
    { step: "Discover", detail: "Find relevant open-source technologies." },
    { step: "Verify", detail: "Confirm maintenance, licensing, and fitness." },
    { step: "Evaluate", detail: "Compare strengths, weaknesses, and trade-offs." },
    { step: "Combine", detail: "Propose how useful technologies fit together." },
    { step: "Prototype", detail: "Build small proofs of the combinations." },
    { step: "Adopt or Reject", detail: "Decide and record the outcome." }
  ],
  domains: [
    "Healthcare technology", "Developer tools", "AI infrastructure", "Automation",
    "Business systems", "Data infrastructure", "Software development", "Digital platforms"
  ],
  note:
    "Historical catalogue figures (e.g. 643 entries, 29 domains, 52+ subject areas, 30 combinations) are retained provisionally and should be re-checked against the underlying catalogue before reuse."
};
