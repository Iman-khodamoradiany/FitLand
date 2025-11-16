import HeaderParent from "../../molecules/HeaderParent/HeaderParent"
import P from "../../atoms/Text/P"
import { useLocation } from "react-router-dom"
function Header() {
    const Location = useLocation();
    return (
        <>
            {Location.pathname == '/admin' ? null :
                <div dir="rtl" className="w-[100%] flex justify-center p-1.5 items-center bg-[#032340] text-[#FFFFFF] text-[1vw]">
                    <P>با عضویت در فیت لند اولین ارسال را مهمون ما باش :)</P>
                </div>}

            <div className=" mx-auto w-[85%] flex flex-col">
                <HeaderParent />
            </div>
        </>
    )
}
export default Header

