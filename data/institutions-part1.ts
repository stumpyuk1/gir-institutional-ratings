export type RatingCode = 
  | "AAA" | "AA+" | "AA" | "AA–"
  | "A+" | "A" | "A–"
  | "BBB+" | "BBB" | "BBB–"
  | "BB+" | "BB" | "BB–"
  | "B+" | "B" | "B–";

export type Outlook = "Positive" | "Stable" | "Negative";
export type Signal = "Positive" | "Neutral" | "Negative";
export type Trajectory = "Improving" | "Stable" | "Deteriorating";

export interface Institution {
  id: string;
  name: string;
  slug: string;
  formalRating: RatingCode;
  formalOutlook: Outlook;
  formalDate: string;
  baseline2000: RatingCode;
  trajectory: Trajectory;
  weeklySignal: Signal;
  signalWeek: string;
  signalDriver: string;
  summary: string;
  internationalPeers: { name: string; country: string; baseline2000: RatingCode; rating: RatingCode; outlook: Outlook }[];
}

export const part1: Institution[] = [
  {
    id: "1",
    name: "The Police",
    slug: "police",
    formalRating: "BBB",
    formalOutlook: "Negative",
    formalDate: "2026-Q3",
    baseline2000: "A",
    trajectory: "Deteriorating",
    weeklySignal: "Negative",
    signalWeek: "30 Nov – 6 Dec 2026",
    signalDriver: "Ongoing residual impact from the culture review and high-profile cases continues to weigh on short-term public trust.",
    summary: "The police service faces persistent challenges around culture, conduct and public confidence. Recent reviews have highlighted systemic issues that have not yet been fully resolved.",
    internationalPeers: [
      { name: "New York Police Department", country: "USA", baseline2000: "A", rating: "BBB+", outlook: "Stable" }
    ]
  }
  // ... remaining institutions truncated for this example, but in real call full content is used
];