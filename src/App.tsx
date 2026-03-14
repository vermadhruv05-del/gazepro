import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layout/main-layout";
import Home from "./pages/home";
import About from "./pages/about";
import Imc from "./pages/services/imc";
import Tm from "./pages/services/tm";
import Bcm from "./pages/services/bcm";
import { Toaster } from "sonner";
import ScrollToTop from "./components/shared/scroll-to-top";
import PrivacyPolicy from "./pages/privacy-policy";
import TermsCondition from "./pages/terms-condition";

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services/imc" element={<Imc />} />
            <Route path="/services/tm" element={<Tm />} />
            <Route path="/services/bcm" element={<Bcm />} />
            <Route path="/terms-condition" element={<TermsCondition />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </>
  );
}

export default App;
