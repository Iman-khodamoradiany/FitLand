import { useState } from "react";
import Button from "../../atoms/Button/Button";
import P from "../../atoms/Text/P";
import './FilterCheked.css'

function FilterCheked({title , setSave , Save}){
    const [test , setTest] = useState(false)
    return(
        <div className="flex justify-between w-full items-center cheked">
            <Button onClick={() => setTest(!test)} className={`${test ? 'active bg-[#032340]' : 'bg-[#CBCBCB]'}`}></Button>
            <P>{title}</P>
        </div>
    )
}

export default FilterCheked