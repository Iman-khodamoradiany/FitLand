import HeaderParent from "../../molecules/HeaderParent/HeaderParent"
import P from "../../atoms/Text/P"

function Header() {

    return (
        <>
            <div dir="rtl" className="w-[100%] flex justify-between p-1.5 items-center bg-[#032340] text-[#FFFFFF] text-[1vw]">
                <div className="  flex justify-center items-center w-[90%]">
                    <P>با عضویت در فیت لند اولین ارسال را مهمون ما باش :)</P>
                </div>
            </div>
            <div className=" mx-auto w-[85%] flex flex-col">
                <HeaderParent />
            </div>
        </>
    )
}
export default Header

