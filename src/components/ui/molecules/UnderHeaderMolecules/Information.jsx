/**
 * The function `Information` returns a JSX structure containing text elements and a button with an
 * icon, styled using Tailwind CSS classes.
 * @returns The Information component is being returned, which consists of a div containing multiple
 * nested div elements with text content and a Button component with an Icon component inside.
 */
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"
import Navbar from "../Navbar"
function Information() {
    const list = [
        { link: "/productpage", titel: "  مشاهده  محصولات  " },
    ]
    return (
        <div
            className=" w-[100%]  flex justify-end">
            <div
                className="w-[90%]  flex justify-end flex-col gap-4 items-end" >

                <div
                    className="w-[50%] text-[1.3vw] pt-2 flex justify-end items-end text-[#606060] dark:text-[#A5A5A5] ">
                    <P> !راحت و مطمئن خرید کنید  </ P>
                </div>

                <div className="w-[80%]  text-[2.4vw]  flex justify-end items-end text-[#032340] dark:text-[#3fa9f5] ">
                    <P>همراه تو در مسیر سلامتی</P>
                </div>

                <div dir="rtl" className="w-[100%]  text-[2.3vw]  flex justify-end items-end text-[#FA541C]">
                    <P>سهم بزرگ خودتان را امروز بگیرید  </P>
                </div>

                <div dir="rtl" className="w-[100%]  text-[1.1vw] flex justify-end items-end text-[#606060] dark:text-[#A5A5A5]">
                    <P>بزرگترین حراج فصل فیت لند همین حالا شرع کن و محصولات با یه تخفیف شگفت انگیز بخر!</P>
                </div>
                <div className="w-[50%] rounded-sm  flex justify-end items-end   pt-4  ">
                    <Navbar
                        list={list}
                        type={true}
                        className=" rounded-[10px] flex justify-center items-center gap-2 p-4  w-[100%] text-[#FFFFFF] bg-[#032340] dark:bg-[#3fa9f5]">

                        <Icon Icons={"flash1"} />
                    </Navbar>
                </div>
            </div>
        </div >
    )
}
export default Information