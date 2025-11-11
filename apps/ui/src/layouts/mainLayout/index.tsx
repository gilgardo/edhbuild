import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
const MainLayout = () => {
  return (
    <main className="flex flex-col items-center w-full h-full">
      <Navbar />
      <Outlet />
    </main>
  );
};

export default MainLayout;
