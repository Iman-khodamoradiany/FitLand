/* This code is a React component named `Layout`. Here's a breakdown of what it does: */
import { useEffect } from "react";
import Footer from "../ui/organisms/Footer/Footer";
import Header from "../ui/organisms/Header/Header";
import LoginPage from "../ui/pages/LoginPage/LoginPage";
import { useLocation } from "react-router-dom";
import UserApi from "../../services/Login";

function Layout({ children }) {
  const location = useLocation();
  useEffect(() => {
    const GetAllUser = async () => {
      const response = await UserApi.get('/LoginUser');
      console.log()
      const find = response.data.find(item => item.token == JSON.parse(localStorage.getItem('site')).token)
      console.log(find)
    }
    GetAllUser();
  }, [])

  return (
    <div>
      {location.pathname === "/Login" ? (
        <LoginPage />
      ) : (
        <div>
          <Header />
          <main>{children}</main>
          {location.pathname === '/admin' ?
          null : <Footer /> }
        </div>
      )}
    </div>
  );
}

export default Layout;
