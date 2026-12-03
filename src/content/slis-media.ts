type Capture = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

// All files are cropped captures of the application running on demonstration data.
export const slisMedia = {
  dashboard: {
    src: "/images/slis/dashboard.webp", width: 1654, height: 509,
    alt: "Dashboard with enrollment by level, a collections trend, and billing totals",
    caption: "Administrative dashboard comparing enrollment and collections. Demonstration data.",
  },
  clustering: {
    src: "/images/slis/clustering.webp", width: 1654, height: 755,
    alt: "Three cohort profiles above a grade-versus-attendance scatter plot",
    caption: "K-means groups the demonstration cohort using academic and behavioral features.",
  },
  warning: {
    src: "/images/slis/early-warning.webp", width: 1654, height: 724,
    alt: "Four follow-up levels and a grade distribution for the assessed cohort",
    caption: "The rule-based early-warning workflow summarizes a demonstration cohort for adviser review.",
  },
  comparison: {
    src: "/images/slis/year-comparison.webp", width: 1652, height: 770,
    alt: "Two-year comparison of enrollment, average grade, attendance, and collections",
    caption: "School-year indicators are shown side by side using demonstration records.",
  },
  applicant: {
    src: "/images/slis/applicant.webp", width: 862, height: 385,
    alt: "Application progress steps and grade-level selector in the family portal",
    caption: "The demonstration application begins with grade selection before household and document steps.",
  },
  forms: {
    src: "/images/slis/forms.webp", width: 1656, height: 349,
    alt: "Class and learner form controls for SF1, SF2, SF9 and SF10",
    caption: "The forms workspace offers register, attendance, report-card and permanent-record outputs. Demonstration data.",
  },
  reportCard: {
    src: "/images/slis/report-card.webp", width: 1632, height: 1032,
    alt: "Inside page of a generated report card with quarterly grades and observed values",
    caption: "A generated SF9 report card shows how demonstration grades reach a school-facing document.",
  },
} satisfies Record<string, Capture>;

export const slisHomepagePreview = slisMedia.dashboard;
