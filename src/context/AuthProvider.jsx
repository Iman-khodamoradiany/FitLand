import { createContext, useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import UserApi from "../services/Login";
import { useDispatch } from "react-redux";


export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [InfoUser, setInfoUser] = useState();
    const [user, setUser] = useState(() => {
        const siteData = JSON.parse(localStorage.getItem("site"));
        return siteData ? { role: siteData.role } : null;
    });
    const [token, setToken] = useState(() => {
        const siteData = JSON.parse(localStorage.getItem("site"));
        return siteData?.token || null;
    });
    const navigate = useNavigate();

    const login = async (UserData) => {
        setUser(UserData)
        setToken(UserData.token);
        console.log(UserData)
        localStorage.setItem("site", JSON.stringify({
            token: UserData.token,
            role: UserData.role
        }));
        setInfoUser(UserData)
        navigate(UserData.role == "admin" ? "/admin" : '/')
    }

    const SignUp = async (UserData) => {
        try {
            const response = await UserApi.post('/LoginUser', UserData);

            login(response.data);

        } catch (err) {
            console.error("خطا در ثبت‌نام:", err);
        }
    };

    return <AuthContext.Provider value={{ login, SignUp, user, token, InfoUser }}>{children}</AuthContext.Provider>
}

export default AuthProvider

export const useAthu = () => {
    return useContext(AuthContext)
}