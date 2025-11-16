/**
 * The ThreeItems function renders a section displaying the newest products with a title, description,
 * and a button to view all products.
 * @returns The ThreeItems component is being returned, which contains JSX elements for displaying the
 * newest products section on a webpage. It includes a title, description, a button to view all
 * products, and an icon.
 */

import { Link } from "react-router-dom"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"
import Navbar from "../../molecules/Navbar"

function ThreeItems() {
    
    return (
        <>
            <div className="w-[100%] flex flex-col gap-4  bg-white dark:rounded-lg dark:bg-[#3D3D3D]">
                <div className="w-[100%] text-[#032340] dark:text-[#3fa9f5] text-[1.8vw] flex justify-end">
                    <P>جدید ترین محصولات</P>
                </div>

                <div dir="rtl" className="text-[#606060] dark:text-[#E0E0E0] py-4 text-[1.2vw] flex justify-end items-end">
                    <P>جدید ترین محصولات با ارسال رایگان تهیه
                        کنید و در سریع ترین زمان درب منزل تحویل بگیرید
                    </P>
                </div>
                <div className="w-[100%]  p-4 gap-2  flex justify-center  dark:bg-[#3fa9f5]  items-center  text-[#FFFFFF] rounded-[10px]  bg-[#FA541C]">
                    <Link
                       to={"/productpage"}
                        
                        className=" flex justify-center items-center dark:bg-[#3fa9f5]   text-[#FFFFFF] rounded-[10px]  bg-[#FA541C]"
                    >
                        <P>
                            مشاهده همه محصولات
                        </P>

                    </Link>
                    <Icon Icons={"flash1"} />
                </div>
            </div>
        </>
    )
}
export default ThreeItems