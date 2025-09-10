import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import Img from "../../atoms/Img/Img";
import Input from "../../atoms/Input/Input";
import P from "../../atoms/Text/P";
import Code_Validation from "../../molecules/Code_Validation/Code_Validation";
import DesignLogin from "../../molecules/DesignLogin/DesignLogin";
import FormLogin from "../../molecules/FormLogin/FormLogin";
import Confirm_Code from "../../organisms/Confirm_Code/Confirm_Code";
import Registration from "../../organisms/Registration/Registration";

function LoginPage() {
    console.log(location.pathname)
    return (
        <div className="flex justify-center items-center w-full h-[100vh]">
            <DesignLogin />
            <div className="w-1/2 h-full relative flex justify-center items-center ParentPackeg">
                <Img src={'/Login/RightBackground1.png'} className={'absolute top-0 left-0 w-[43%] '} />
                <Img src={'/Login/RightBackgroune2.png'} className={'absolute bottom-0 right-0 w-[43%]'} />
                {/* <FormLogin /> */}
                {/* <Confirm_Code /> */}
                <Registration />
            </div>
        </div>
    )
}

export default LoginPage;
