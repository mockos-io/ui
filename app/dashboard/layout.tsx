import SideNav from "@/app/dashboard/projects/_components/SideNav";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-full w-full">
      <SideNav />
      <div className="flex grow overflow-hidden h-full">
        <div className="flex w-[24rem]">{children}</div>
      </div>
    </div>
  );
}
