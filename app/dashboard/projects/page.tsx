import SideNav from "@/app/dashboard/projects/_components/SideNav";

export default function Projects() {
  return (
    <div className="flex h-full w-full">
      <SideNav />
      <div className="flex grow overflow-hidden h-full"></div>
    </div>
  );
}
