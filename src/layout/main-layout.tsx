import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen space-y-16 md:space-y-18 lg:space-y-22.5">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
