import { useSelector } from "react-redux"
import P from "../../../atoms/Text/P"
import SliderChild from "../SliderChild"
import Icon from "../../../atoms/Icon/Icon"
import { ChildTwo } from "./ChildTwo"
export function TwoItemSlider({Data ,id}) {
    const data = useSelector(state => state.Products.Products)
    console.log(data)
    return (
        <>
            <div className=" w-[100%]   flex  flex-col">
                <div className=" text-[2vw]  dark:text-[#a5a5a5]   w-[100%] mx-auto  justify-center  translate-y-[-50%] items-center flex flex-col   ">
                    <P > جدیدترین ها در اخبار ورزش</P>
                </div>
               
                <div className="flex  w-[100%]  py-1  ">
                    <ChildTwo items={Data} id={id} />
                </div>
            </div>
        </>
    )
}