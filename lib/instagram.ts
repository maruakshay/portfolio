// Instagram numbers and content for /brands. Update numbers here only.
// Real values only: leave a stat as "" and it is hidden on the page.

export const instagram = {
  handle: "@akshaay.lifts",
  url: "https://www.instagram.com/akshaay.lifts/",
  displayLine: "Adaptive Fitness · Cerebral Palsy",
  stats: {
    /** Insights → views, last 30 days. */
    monthlyViews: "102K",
    /** Insights → accounts reached, last 30 days. */
    accountsReached: "",
    posts: "81",
  },
};

const statLabels: Record<keyof typeof instagram.stats, string> = {
  monthlyViews: "views in the last 30 days",
  accountsReached: "accounts reached in the last 30 days",
  posts: "posts on Instagram",
};

/** Stats with a value, in display order. Empty ones are left out. */
export const instagramStats = (
  Object.keys(statLabels) as (keyof typeof statLabels)[]
)
  .filter((k) => instagram.stats[k].trim() !== "")
  .map((k) => ({ value: instagram.stats[k], label: statLabels[k] }));

