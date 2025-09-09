import { useContext, useEffect, useState } from "react";
import Button from "../../atoms/Button/Button";
import P from "../../atoms/Text/P";
import './FilterCheked.css'
import { DeleteFilterContext } from "../../organisms/FilterLIst/FilterList";
import { useDispatch } from "react-redux";
import { ProductsOffer, RemoveFilter } from "../../../../core/features/FilterProducts";

function FilterCheked({ title, CheckButtonDelete }) {
    const { DeleteFilter, setDeleteFilter } = useContext(DeleteFilterContext);
    const [test, setTest] = useState(false)
    const dispatch = useDispatch();

    useEffect(() => {
        if (DeleteFilter == false) {
            setTest(false)
        }
    }, [DeleteFilter])

    const HandelButton = () => {
        setTest(!test)
        setDeleteFilter(true)
        if (title == 'محصولات تخفیف دار') {
            dispatch(ProductsOffer())
        }
        if (test == true) {
            dispatch(RemoveFilter())
        }
    }

    return (
        <div className="flex justify-between w-full items-center cheked">
            <Button onClick={HandelButton} className={`${test ? 'active bg-[#032340]' : 'bg-[#CBCBCB]'}`}></Button>
            <P>{title}</P>
        </div>
    )
}

export default FilterCheked