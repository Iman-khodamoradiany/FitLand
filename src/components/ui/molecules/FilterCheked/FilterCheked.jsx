import { useContext, useEffect, useState } from "react";
import Button from "../../atoms/Button/Button";
import P from "../../atoms/Text/P";
import './FilterCheked.css'
import { DeleteFilterContext } from "../../organisms/FilterLIst/FilterList";

function FilterCheked({ title, CheckButtonDelete }) {
    const { DeleteFilter, setDeleteFilter } = useContext(DeleteFilterContext);
    console.log(DeleteFilter)
    const [test, setTest] = useState(false)

    useEffect(() => {
        if(DeleteFilter == false){
            setTest(false)
        }
    } , [DeleteFilter])

    const HandelButton = () => {
        setTest(!test)
        setDeleteFilter(true)

    }

    return (
        <div className="flex justify-between w-full items-center cheked">
            <Button onClick={HandelButton} className={`${test ? 'active bg-[#032340]' : 'bg-[#CBCBCB]'}`}></Button>
            <P>{title}</P>
        </div>
    )
}

export default FilterCheked