/* The code snippet provided is a React component named `DiscountSliderM`. */
import P from "../../atoms/Text/P"
import SliderChild from "./SliderChild"
function DiscountSliderM() {
    return (
        <>
            <div className=" w-[100%] subtract   flex  flex-col">
                <div className=" text-[1.8vw]  w-[100%] mx-auto  justify-center  translate-y-[-50%] items-center flex flex-col   ">
                    <P >تخفیفات ویژه</P>

                </div>
                <div className="flex justify-center   items-center w-[100%] bg-slate-500">
                    <SliderChild />
                </div>
            </div>
        </>
    )
}
export default DiscountSliderM