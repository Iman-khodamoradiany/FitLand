import { useState } from "react";
import Button from "../../atoms/Button/Button";
import P from "../../atoms/Text/P";
import './Sorting.css'
import PersianNumber from "../../atoms/PersianNumber/PersianNumber";
function SortingBar() {
    const [active, setActive] = useState();
    const Filters = ['ارزان ترین', 'گران ترین', 'پرفروش ترین', 'جدیدترین', 'پربازدیدترین']
    return (
        <div className="flex justify-between items-center border w-full ">
            <div className="flex justify-center items-center text-[#ADADAD]">
                <P className={'mr-1'}>کالا</P>
                <PersianNumber Number={2751}/>
            </div>
            <div className="flex justify-center items-center gap-8 text-[#404040]">
                {Filters.map((item, index) => (
                    <Button onClick={(() => setActive(index))} className={`${active === index ? 'Active' : 'BTN'} text-[1vw]`}>{item}</Button>
                ))}
            </div>
        </div>
    )
}

export default SortingBar;