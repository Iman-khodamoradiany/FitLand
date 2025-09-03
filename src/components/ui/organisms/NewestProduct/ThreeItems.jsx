/**
 * The ThreeItems function renders a section displaying the newest products with a title, description,
 * and a button to view all products.
 * @returns The ThreeItems component is being returned, which contains JSX elements for displaying the
 * newest products section on a webpage. It includes a title, description, a button to view all
 * products, and an icon.
 */

import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"
import Navbar from "../../molecules/Navbar"

function ThreeItems() {
    const list = [
        { link: "/productpage", titel: "  مشاهده  محصولات  " },
    ]
    return (
        <>
            <div className="w-[100%] flex flex-col gap-4  bg-white">
                <div className="w-[100%] text-[#032340] text-[1.8vw] flex justify-end">
                    <P>جدید ترین محصولات</P>
                </div>

                <div dir="rtl" className="text-[#606060] py-4 text-[1.2vw] flex justify-end items-end">
                    <P>جدید ترین محصولات با ارسال رایگان تهیه
                        کنید و در سریع ترین زمان درب منزل تحویل بگیرید
                    </P>
                </div>
                <div className="w-[100%]  p-3 gap-2  flex justify-center items-center  text-[#FFFFFF] rounded-[10px]  bg-[#FA541C]">
                    <Navbar
                        list={list}
                        type={true}
                        className=" flex justify-center items-center   text-[#FFFFFF] rounded-[10px]  bg-[#FA541C]"
                    >
                        <P>
                            مشاهده همه محصولات
                        </P>

                    </Navbar>
                    <Icon Icons={"flash1"} />
                </div>
            </div>
        </>
    )
}
export default ThreeItems