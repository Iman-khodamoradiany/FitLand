/* The code you provided is a React component named `OptionMolecules`. */
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"

function OptionMolecules() {
    return (
        <>
            <div className=" flex justify-center items-center gap-1  " >
                <div dir="rtl" className=" w-[40%] text-[2.4vw] dark:text-[#3fa9f5] text-[#032340]    flex justify-end items-end ">
                    <P>با بیش از ده سال سابقه فروش لوازم ورزشی و لباس های ورزشی</P>

                </div>
                <div className=" w-[40%] flex justify-center items-center gap-6">
                    
                        <Icon Icons={"Home"} />
                        <Icon Icons={"aghsat"} />
                        <Icon Icons={"bar"} />

                 
                </div>
            </div>
        </>
    )
}
export default OptionMolecules