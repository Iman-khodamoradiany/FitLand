import { useEffect, useState } from "react";
import Button from "../../atoms/Button/Button";
import P from "../../atoms/Text/P";
import './Sorting.css'
import PersianNumber from "../../atoms/PersianNumber/PersianNumber";
import { useDispatch } from "react-redux";
import { ViewProducts } from "../../../../core/features/FilterProducts";
import api from "../../../../services/GetApi";
function SortingBar() {
    const [active, setActive] = useState();
    const [LengthProducts, setLengthProducts] = useState();
    const Filters = ['ارزان ترین', 'گران ترین', 'پرفروش ترین', 'جدیدترین', 'پربازدیدترین']
    const dispatch = useDispatch();

    useEffect(() => {
        const request = async () => {
            const GetProduct = api.get('/Product')
            setLengthProducts((await GetProduct).data.length)
        }
        request()
    }, [])

    const HandelButton = (index) => {
        setActive(index)
        dispatch(ViewProducts())
    }
    return (
        <div className="flex justify-between items-center w-full ">
            <div className="flex justify-center items-center text-[#ADADAD]">
                <P className={'mr-1'}>کالا</P>
                <PersianNumber Number={LengthProducts} />
            </div>
            <div className="flex justify-center dark:text-[#a5a5a5]  items-center gap-8 text-[#404040]">
                {Filters.map((item, index) => (
                    <Button onClick={(() => HandelButton(index))} className={`${active === index ? 'Active' : 'BTN'} text-[1vw]`}>{item}</Button>
                ))}
            </div>
        </div>
    )
}

export default SortingBar;