import { Outlet } from "react-router-dom";
import Navbar from "../Components/navbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default MainLayout;