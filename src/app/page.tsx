import { getRoadmapState } from "@/lib/roadmap-service";
import { RoadmapDashboard } from "@/components/roadmap/roadmap-dashboard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialState = await getRoadmapState();

  return <RoadmapDashboard initialState={initialState} />;
}
