import { AnimatePresence, motion } from "framer-motion";
import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import { useState } from "react";
import { SizeList } from "../../../../core/array/SizeList";
function Filter() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <div className="w-full">
                <Button onClick={() => setIsOpen(!isOpen)} className={'flex justify-between items-center w-full'}>
                    <motion.div
                        initial={{ rotate: 0 }}
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Icon Icons={'BottomArrow'} />
                    </motion.div>
                    <div>

                    <P className="text-lg dark:text-[#a5a5a5] sm:text-xl md:text-[1.6vw]">سایز</P>
                    </div>

                </Button>
                <AnimatePresence>
                    {isOpen &&
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.5 }}
                            className="grid grid-cols-3 gap-5 mt-3"
                            dir="rtl">
                            {SizeList.map((item) => (
                                <Button className={'bg-[#EDEDED] flex justify-center items-center rounded-md h-[25px] font-normal'}>{item}</Button>
                            ))}
                        </motion.div>
                    }
                </AnimatePresence>
            </div>
        </>
    )
}
export default Filter