import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import Img from "../../atoms/Img/Img";
import Input from "../../atoms/Input/Input";
import P from "../../atoms/Text/P";
import DesignLogin from "../../molecules/DesignLogin/DesignLogin";
import FormLogin from "../../molecules/FormLogin/FormLogin";

function LoginPage() {
    console.log(location.pathname)
    return (
        <div className="flex justify-center items-center w-full h-[100vh]">
            <DesignLogin />
            <div className="w-1/2 h-full relative flex justify-center items-center">
                <Img src={'./Login/RightBackground1.png'} className={'absolute top-0 left-0'} />
                <Img src={'./Login/RightBackgroune2.png'} className={'absolute bottom-0 right-0'} />
                <FormLogin />
            </div>
        </div>
    )
}

export default LoginPage;
