import PanelNavbar from "./_components/panel-navbar/PanelNavbar";
import SideBar from "./_components/side-bar/SideBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex justify-between">
        <SideBar />
        <div className="w-full">
          <div className="">
            <PanelNavbar />
          </div>
          <div className="px-4">{children}</div>
        </div>
      </div>
    </>
  );
}
