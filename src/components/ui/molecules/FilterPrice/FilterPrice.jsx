import { useContext, useEffect, useState } from "react";
import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import InputPrice from "../InputPrice/InputPrice";
import RangePrice from "../RangePrice/RangePrice";
import SuperSimple from "../RangePrice/RangePrice";
import { AnimatePresence, motion } from "framer-motion";
import { DeleteFilterContext } from "../../organisms/FilterLIst/FilterList";
import { useDispatch } from "react-redux";
import { ProductsFilterPriceMin, ProductsFiltlerPriceMax } from "../../../../core/features/FilterProducts";


function FilterPrice() {
    const { DeleteFilter, setDeleteFilter } = useContext(DeleteFilterContext);


    const [isOpen, setIsOpen] = useState(false)
    const [minPriceValue, setMinPriceValue] = useState(0);
    const [maxPriceValue, setMaxPriceValue] = useState(500000)
    const dispatch = useDispatch();

    useEffect(() => {
        setDeleteFilter(true)
        dispatch(ProductsFilterPriceMin(minPriceValue))
        dispatch(ProductsFiltlerPriceMax(maxPriceValue))
    }, [minPriceValue, maxPriceValue])

    useEffect(() => {
        setMinPriceValue(0)
        setMaxPriceValue(500000)
    }, [DeleteFilter])
    return (
        <div className="w-full">
            <Button onClick={() => setIsOpen(!isOpen)} className={"flex justify-between items-center w-full"}>
                <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                    <Icon Icons={"BottomArrow"} />
                </motion.div>
                <P>قیمت</P>
            </Button>
            <AnimatePresence initial={false}>
                {isOpen &&
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5 }}
                        className={`w-full flex justify-start items-center flex-col  gap-3 mt-5`}>
                        <InputPrice PriceValue1={{ maxPriceValue, setMaxPriceValue, minPriceValue, setMinPriceValue }} title="بیشترین" />
                        <InputPrice PriceValue1={{ maxPriceValue, setMaxPriceValue, minPriceValue, setMinPriceValue }} title="کمترین" />
                        <RangePrice PriceValue1={{ maxPriceValue, setMaxPriceValue, minPriceValue, setMinPriceValue }} />
                        <div className="w-full flex justify-between items-center font-serif  dark:text-[#98a1aa] font-normal">
                            <P>Min</P>
                            <P>Max</P>
                        </div>
                    </motion.div>
                }

            </AnimatePresence>
        </div>
    )
}

export default FilterPrice