/* International Scholarship Tracker — schema + illustrative data.
   IMPORTANT: No real scholarship opportunities, deadlines, funding amounts,
   eligibility rules, or URLs are invented here. The single row below is an
   explicitly labelled ILLUSTRATIVE example used only to demonstrate the UI. */

window.SCHOLARSHIP_SCHEMA = [
  { key: "name", label: "Scholarship" },
  { key: "funder", label: "Funding Org" },
  { key: "country", label: "Country" },
  { key: "host", label: "Host Institution" },
  { key: "nationality", label: "Eligible Nationalities" },
  { key: "level", label: "Academic Level" },
  { key: "discipline", label: "Discipline" },
  { key: "coverage", label: "Funding Coverage" },
  { key: "tuition", label: "Tuition" },
  { key: "allowance", label: "Living Allowance" },
  { key: "accommodation", label: "Accommodation" },
  { key: "travel", label: "Travel" },
  { key: "requirements", label: "Requirements" },
  { key: "opens", label: "Opens" },
  { key: "closes", label: "Closes" },
  { key: "link", label: "Official Link" },
  { key: "source", label: "Source / Verified" },
  { key: "status", label: "Status" }
];

window.SCHOLARSHIP_STATUSES = ["Open", "Upcoming", "Closed", "Unverified", "Archived"];

/* Filter facets the tracker will support once implemented. */
window.SCHOLARSHIP_FILTERS = [
  "Country", "Academic level", "Discipline", "Funding type", "Fully funded"
];

/* Illustrative-only row. Replace with verified data from official sources. */
window.SCHOLARSHIPS = [
  {
    demo: true,
    name: "EXAMPLE OPPORTUNITY (illustrative — not a real scholarship)",
    funder: "—",
    country: "—",
    host: "—",
    nationality: "—",
    level: "—",
    discipline: "—",
    coverage: "—",
    tuition: "—",
    allowance: "—",
    accommodation: "—",
    travel: "—",
    requirements: "—",
    opens: "—",
    closes: "—",
    link: "",
    source: "Example only",
    status: "Unverified"
  }
];
