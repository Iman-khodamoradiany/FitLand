import { createContext, useState } from "react"
import Button from "../../atoms/Button/Button"
import P from "../../atoms/Text/P"
import FilterCheked from "../../molecules/FilterCheked/FilterCheked"
import FilterColor from "../../molecules/FilterColor/FilterColor"
import FilterPrice from "../../molecules/FilterPrice/FilterPrice"
import FilterSize from "../../molecules/FilterSize/FilterSize"
import { useDispatch } from "react-redux"
import { RemoveFilter } from "../../../../core/features/FilterProducts"

export const DeleteFilterContext  = createContext()

function FilterList() {
    const dispatch = useDispatch();
    const [DeleteFilter, setDeleteFilter] = useState(false)
    
    const HandelButton = () => {
        setDeleteFilter(false)
        dispatch(RemoveFilter())
    }

    return (
        <DeleteFilterContext.Provider value={{DeleteFilter , setDeleteFilter}}>
            <div className="w-[35%] flex justify-start items-end flex-col gap-3 mt-2 rounded-[15px]  dark:border-none dark:shadow-2xl dark:bg-[#2a2a2a] border py-3 px-4 font-bold text-[1vw]">
                <div className="flex justify-between items-center w-full">
                    <Button onClick={HandelButton} className={'text-[#868686] dark:text-[#a5a5a5] '}>حذف فیلترها</Button>
                    <P className="dark:text-[#a5a5a5]">فیلترها</P>
                </div>
                <div className="flex justify-center items-center flex-col gap-2 w-full mt-7 text-[#000306] dark:text-[#98a1aa]">
                    <FilterCheked CheckButtonDelete={{ DeleteFilter, setDeleteFilter }} title={'محصولات موجود'} />
                    <FilterCheked CheckButtonDelete={{ DeleteFilter, setDeleteFilter }} title={'محصولات تخفیف دار'} />
                </div>
                <div className="w-full mt-6 flex justify-start dark:text-[#a5a5a5]  items-start flex-col gap-5">
                    <FilterPrice />
                    <FilterColor />
                    <FilterSize />
                </div>
            </div>
        </DeleteFilterContext.Provider >
    )
}

export default FilterList