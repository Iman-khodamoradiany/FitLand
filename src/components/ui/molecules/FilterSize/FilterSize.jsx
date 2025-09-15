import { AnimatePresence, motion } from "framer-motion";
import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import { useContext, useEffect, useState } from "react";
import { SizeList } from "../../../../core/array/SizeList";
import { DeleteFilterContext } from "../../organisms/FilterLIst/FilterList";
import { useDispatch } from "react-redux";
import { ProductFilterSize } from "../../../../core/features/FilterProducts";
function FilterSize() {
    const [isOpen, setIsOpen] = useState(false)
    const [Active, setActive] = useState();
    const {DeleteFilter, setDeleteFilter} = useContext(DeleteFilterContext)
    const dispatch = useDispatch();

    useEffect(() => {
        DeleteFilter === false ? setActive('') : ''
    } , [DeleteFilter])

    const HandelButton = (index , item) => {
        setActive(index)
        setDeleteFilter(true)
        dispatch(ProductFilterSize(item))
    }

    return (
        <div className="w-full">
            <Button onClick={() => setIsOpen(!isOpen)} className={'flex justify-between items-center w-full'}>
                <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Icon Icons={'BottomArrow'} />
                </motion.div>
                <P>سایز</P>

            </Button>
            <AnimatePresence>
                {isOpen &&
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5 }}
                        className="grid dark:text-[#353535] dark:rounded-lg grid-cols-3  gap-5 mt-3"
                        dir="rtl">
                        {SizeList.map((item , index) => (
                            <Button onClick={() => HandelButton(index , item)}
                             className={`bg-[#EDEDED] dark:bg-[#3d3d3d] dark:text-[#acaaaa] flex justify-center items-center ${Active === index ? 'bg-white border dark:border-[#2f2f2f] dark:bg-[#076da0] duration-500' : ''} rounded-md h-[25px] font-normal`}>{item}</Button>
                        ))}
                    </motion.div>
                }
            </AnimatePresence>
        </div>
    )
}

export default FilterSize;