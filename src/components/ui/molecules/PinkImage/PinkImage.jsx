/* The code snippet you provided is a React component named `PinkImage`. This component is rendering a
section of content with a pink-themed design. Here's a breakdown of what the code is doing: */
import P from "../../atoms/Text/P"
import Navbar from "../Navbar"
import Icon from "../../atoms/Icon/Icon"
import Button from "../../atoms/Button/Button"
function PinkImage() {
  
    return (
        <>
            <div className="w-[40%]  p-1 h-3/5 flex justify-center items-end ">
                <div dir="rtl" className="w-[100%] flex  py-4 items-end  justify-center flex-col gap-2 ">
                    <div >
                        <P className="text-[#01070D] text-[1.8vw]">برای حال خوب</P>
                        <P className="text-[#01070D] text-[2vw] font-semibold">لوازم ایروبیک و تناسب اندام بگیر</P>
                    </div>


                    <div className="w-[65%] rounded-sm  pt-4 flex justify-start items-start  ">
                        <Button

                            className=" rounded-[10px]  dark:bg-[#3fa9f5]  text-[1.4vw]  hidden sm:flex justify-center items-center gap-2 p-3  w-[80%] text-[#FFFFFF] bg-[#032340]">
                            <Icon Icons={"flash1"} />
                            <P>مشاهده  محصولات </P>
                        </Button>
                    </div>

                </div>
            </div>
        </>
    )
}
export default PinkImage