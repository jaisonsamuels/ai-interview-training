import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const DashboardLayout = ({ children }) => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="mx-auto flex max-w-[1600px]">
      <Sidebar />
      <main className="flex-1">{children}</main>
    </div>
  </div>
);

export default DashboardLayout;
