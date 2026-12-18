import EndpointsList from "@/app/dashboard/projects/[projectId]/_components/EndpointsList";

export default function EndpointsPage() {
  return (
    <div className="w-full h-full flex">
      <EndpointsList></EndpointsList>
      <div className="h-full flex grow"></div>
    </div>
  );
}
