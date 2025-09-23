import { createFileRoute } from "@tanstack/react-router";
import StatisticsPage from "../shared/components/StatisticsPage";

export const Route = createFileRoute("/stat")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-12">
      <StatisticsPage />
    </div>
  );
}
