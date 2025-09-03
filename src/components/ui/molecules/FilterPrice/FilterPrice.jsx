import { useState } from "react";
import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import InputPrice from "../InputPrice/InputPrice";
import RangePrice from "../RangePrice/RangePrice";
import SuperSimple from "../RangePrice/RangePrice";
import { AnimatePresence, motion } from "framer-motion";

function FilterPrice() {
    const [isOpen, setIsOpen] = useState(false)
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
                        className={`w-full flex justify-start items-center flex-col gap-3 mt-5`}>
                        <InputPrice title={'بیشترین'} />
                        <InputPrice title={'کمترین'} />
                        <RangePrice />
                        <div className="w-full flex justify-between items-center font-serif font-normal">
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