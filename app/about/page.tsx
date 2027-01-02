import { PlanYourWeek } from "@/components/PlanYourWeek";
import { pageMeta } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/about", "About Baltimore Tech Week", "Work with us by day and go out with us by night. Plan your Baltimore Tech Week experience across workshops, conversations, coworking and evening events.");

export default function AboutPage() {
  return <PlanYourWeek />;
}
