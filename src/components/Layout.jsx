import { Outlet } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import ToastContainer from "./ToastContainer";

function Layout() {
  return (
    <div className="relative min-h-screen">
      <ScrollToTop />

      <ToastContainer />

      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
