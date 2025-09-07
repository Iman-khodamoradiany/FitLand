import PersianNumber from "../../atoms/PersianNumber/PersianNumber"
import P from "../../atoms/Text/P"
import RatingStar from "../RatingStar/RatingStar"

function PenddingProducts() {
    const test = ['','','','','','']
    return (
        <div className="grid grid-cols-[1fr_1fr_1fr] w-full gap-5 " dir="rtl">
            {test.slice(0 , 6).map(() => (
                <div className="flex justify-start items-start flex-col text-right animate-pulse bg-[#F9F9F9] rounded-[15px_15px_0_0] overflow-hidden">
                    <div className={`w-full h-[250px] bg-no-repeat bg-cover bg-center bg-[#EDEDED]`}></div>
                    <div className="w-full flex justify-start items-start flex-col gap-3 p-3 text-[1vw]">
                        <div className="flex justify-between item-center w-full bg-[#868686] h-[20px] rounded-sm"></div>
                        <div className="w-1/2 h-[20px] bg-[#868686] line-clamp-1 rounded-sm"></div>
                        <div className="w-[100px] h-[20px] bg-[#868686] rounded-sm"></div>
                        <div className="flex justify-center items-center colors w-[70px] bg-[#868686] rounded-sm h-[20px]"></div>
                    </div>
                </div>

            ))}
        </div>
    )
}

export default PenddingProducts