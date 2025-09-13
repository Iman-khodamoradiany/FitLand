import { Link } from "react-router-dom"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"
function ThirdItems() {
    return (
        <>
            <div className="w-[100%] flex flex-col gap-4  bg-white">
                <div className="w-[100%] text-[#032340] text-[1.8vw] flex justify-end">
                    <P>پر فروش ترین محصولات  </P>
                </div>

                <div dir="rtl" className="text-[#606060] py-4 text-[1.2vw] flex justify-end items-end">
                    <P>
                        پرفروش ترین محصولات با ارسال رایگان تهیه
                        کنید و در سریع ترین زمان درب منزل تحویل بگیرید.

                    </P>
                </div>
                <div className="w-[100%]  p-3 gap-2  flex justify-center items-center  text-[#FFFFFF] rounded-[10px]  bg-[#FA541C]">
                    <Link to={"/productpage"}

                        className=" flex justify-center items-center   text-[#FFFFFF] rounded-[10px]  bg-[#FA541C]"
                    >
                        <P>
                            مشاهده همه محصولات
                        </P>

                    </Link >
                    <Icon Icons={"flash1"} />
                </div>
            </div>
        </>
    )
}


export default ThirdItems