import { useSelector } from "react-redux"
import P from "../../atoms/Text/P"
import SliderChild from "./SliderChild"
import Icon from "../../atoms/Icon/Icon"
function VarzeshSlider({Data ,id }) {
    const data = useSelector(state => state.Products.Products)
    console.log(data)

    return (
        <>
            <div className=" w-[100%]    flex  flex-col">
                <div className=" text-[2vw]   dark:text-[#a5a5a5] w-[100%] mx-auto  justify-center  translate-y-[-50%] items-center flex flex-col   ">
                    <P >جدید ترین کفش های ورزشی  </P>

                </div>
                <div className=" flex  gap-2  dark:text-[#a5a5a5] w-[17%]  text-[#032340] text-[1.2vw] justify-end items-end ">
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
export default VarzeshSlider