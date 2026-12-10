import { getRoadmapState } from "@/lib/roadmap-service";
import { RoadmapDashboard } from "@/components/roadmap/roadmap-dashboard";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const initialState = getRoadmapState();

  return <RoadmapDashboard initialState={initialState} />;
}
