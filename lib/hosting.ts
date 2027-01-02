export const hostApplicationUrl = "https://getwicon.com/bmoretechweekevents/get-involved?type=host";

export const rooms = [
  {
    name: "Build" as const, seats: 20, format: "Hands-on",
    id: "build-room",
    benefits: ["20 seats", "Hands-on learning", "A room, AV and microphones"],
  },
  {
    name: "Grow" as const, seats: 75, format: "Talks and panels",
    id: "grow-room",
    benefits: ["75 seats", "Talks and panels", "A room, AV and microphones"],
  },
];

export const fields = {
  organization: "Organization name",
  name: "Contact name",
  email: "Contact email",
  title: "Proposed session title",
  description: "Session description and format",
  registration: "Will you manage registration independently?",
};

export function parseProposal(data: unknown, tier: number) {
  if (!Number.isInteger(tier) || !rooms[tier] || !data || typeof data !== "object") return null;
  const result: Record<string, string> = {};
  for (const key of Object.keys(fields)) {
    const value = (data as Record<string, unknown>)[key];
    if (typeof value !== "string" || !value.trim() || value.length > (key === "description" ? 1200 : 160)) return null;
    result[key] = value.trim();
  }
  if (!["Yes", "No"].includes(result.registration)) return null;
  return /^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(result.email) ? result : null;
}
