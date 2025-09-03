import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"
import { ColorList } from "../../../../core/array/ColorLIst"
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

function FilterColor() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-full relative">
            <Button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full"
            >
                <motion.div
                    className="flex justify-between items-center"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Icon Icons={"BottomArrow"} />
                </motion.div>
                <div>
                    <P>رنگ</P>
                </div>
            </Button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="colors"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="flex justify-end items-center mt-2 gap-2 overflow-hidden relative z-20"
                    >
                        {ColorList.map((item, idx) => (
                            <Button
                                key={idx}
                                className="w-[25px] h-[25px] rounded-full cursor-pointer"
                                style={{ backgroundColor: item }}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default FilterColor;
