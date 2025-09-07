import Footer from "../ui/organisms/Footer/Footer";
import Header from "../ui/organisms/Header/Header";
import LoginPage from "../ui/pages/LoginPage/LoginPage";
import { useLocation } from "react-router-dom";

function Layout({ children }) {
  const location = useLocation();

  return (
    <div>
      {location.pathname === "/Login" ? (
        <LoginPage />
      ) : (
        <div>
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      )}
    </div>
  );
}

export default Layout;
