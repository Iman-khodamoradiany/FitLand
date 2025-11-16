import { Leftitemjs } from "../../../../core/array/LeftItemsjs"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"

function LeftItems() {
    return (
        <>
            <div className="w-[75%] h-[60vh] flex flex-col justify-evenly items-center">
                {Leftitemjs.map((item) => (
                    <>
                        <div className="w-[100%]  py-4 flex gap-3  justify-end ">
                            <div  className="flex flex-col  justify-center items-end w-[100%] ">
                                <P className="text-[#0f3353]  dark:text-[#A5A5A5]  text-[1.7vw]">{item.number}</P>
                                <P className="text-[#404040] dark:text-[#A5A5A5] ">{item.text}</P>
                            </div>
                            <div>
                                <Icon Icons={item.icon} />
                            </div>
                            <div>

                            </div>
                        </div>
                    </>
                ))}
            </div>
        </>
    )
}
export default LeftItems