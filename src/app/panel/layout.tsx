import PanelNavbar from "./_components/panel-navbar/PanelNavbar";
import SideBar from "./_components/side-bar/SideBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <div className="">
          <SideBar />
        </div>
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <PanelNavbar />
          <section className="min-h-0 flex-1 overflow-y-auto p-4">
            {children}
          </section>
        </main>
      </div>
    </>
  );
}
