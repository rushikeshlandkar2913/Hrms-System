import Sidebar from "./Sidebar";

import Navbar from "./Navbar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[260px] w-full p-6">

        <Navbar />

        <div className="mt-6">
          {children}
        </div>

      </div>

    </div>
  );
};

export default DashboardLayout;