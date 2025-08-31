import { useState } from "react";
import Input from "../../atoms/Input/Input";
import P from "../../atoms/Text/P";
import './InputPrice.css'
import { ToPersianNumber } from "topersiannumber";

function InputPrice({title}){
    return(
        <div className="flex justify-start items-center w-full text-[0.9vw] h-[40px] gap-3">
            <Input onChange={(e) => setToPersian.To(e.target.value)}  type={'number'} className={'w-[200px]  rounded-xl h-full text-right bg-[#EDEDED] px-3 placeholder:text-[#868686] placeholder:text-[0.8vw] flex justify-center items-center outline-none'} placeholder={'وارد کنید'}/>
            <P className={'text-[#000306]'}>{title}</P>
        </div>
    )
}

export default InputPrice;