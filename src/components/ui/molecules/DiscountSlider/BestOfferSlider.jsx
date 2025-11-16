/**
 * The `BestOfferSlider` function in JavaScript React renders a component that displays special offers
 * with a slider and related UI elements.
 * @returns The `BestOfferSlider` component is being returned. It consists of JSX elements that render
 * a section for displaying special offers. The component uses Redux's `useSelector` hook to access
 * product data from the store. It then renders a title for the section, a button to view all offers,
 * and a slider component (`SliderChild`) to display the offer items passed as props (`Data`).
 */
import { useSelector } from "react-redux"
import P from "../../atoms/Text/P"
import SliderChild from "./SliderChild"
import Icon from "../../atoms/Icon/Icon"
export function BestOfferSlider({Data ,id}) {
        const data = useSelector(state => state.Products.Products)
    console.log(data)
    return (
        <>
            <div className=" w-[100%]    flex  flex-col">
                <div className=" text-[2vw]  dark:text-[#a5a5a5]  w-[100%] mx-auto  justify-center  translate-y-[-50%] items-center flex flex-col   ">
                    <P >تخفیفات ویژه</P>

                </div>
                <div className=" flex  gap-2 w-[17%]  dark:text-[#a5a5a5]  text-[#032340] text-[1.2vw] justify-end items-end ">
                    <P>مشاهده همه</P>
                    <Icon Icons={"moshahede"} />
                </div>
                <div className="flex  w-[100%]  py-1  ">
                    <SliderChild  items={Data} id={id} />
                </div>
            </div>
        </>
    )
}