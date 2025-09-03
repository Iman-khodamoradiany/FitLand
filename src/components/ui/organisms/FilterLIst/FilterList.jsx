import Button from "../../atoms/Button/Button"
import P from "../../atoms/Text/P"
import FilterCheked from "../../molecules/FilterCheked/FilterCheked"
import FilterColor from "../../molecules/FilterColor/FilterColor"
import FilterPrice from "../../molecules/FilterPrice/FilterPrice"
import FilterSize from "../../molecules/FilterSize/FilterSize"

function FilterList(){
    return(
        <div className="w-[35%] flex justify-start items-end flex-col gap-3 mt-2 rounded-[15px] border py-3 px-4 font-bold text-[1vw]">
            <div className="flex justify-between items-center w-full">
                <Button className={'text-[#868686]'}>حذف فیلترها</Button>
                <P>فیلترها</P>
            </div>
            <div className="flex justify-center items-center flex-col gap-2 w-full mt-7 text-[#000306]">
                <FilterCheked title={'محصولات موجود '} />
                <FilterCheked title={'محصولات تخفیف دار  '} />   
            </div>
            <div className="w-full mt-6 flex justify-start items-start flex-col gap-5">
                <FilterPrice />
                <FilterColor />
                <FilterSize />
            </div>
        </div>
    )
}

export default FilterList