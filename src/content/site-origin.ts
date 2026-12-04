const configured = process.env.SITE_ORIGIN?.replace(/\/$/, "");

// The original deployment used the setup guide's example value.
export const configuredOrigin = configured === "https://your-portfolio.vercel.app"
  ? "https://personal-portfolio-two-sable-42.vercel.app"
  : configured;
