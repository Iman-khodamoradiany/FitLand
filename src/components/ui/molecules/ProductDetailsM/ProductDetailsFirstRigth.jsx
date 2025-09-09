/* The code you provided is a React component named `ProductDetailsFirstRigth`. This component takes a
prop named `Data` and renders a section of product details. */

import { useState } from "react"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import Img from "../../atoms/Img/Img"
import P from "../../atoms/Text/P"

function ProductDetailsFirstRigth({ Data }) {
    const [getimage, setgetimage] = useState()

    function Handleimg(img) {
        setgetimage(img)
    }
    return (
        <>
            <div className="flex flex-col gap-3 w-full">
                <div>
                    {Data && <Img className="w-[100%] h-[55vh] " src={getimage ? getimage : Data.img} />}
                </div>

                {Data && (
                    <div className=" w-full flex items-center gap-1 
                          overflow-x-auto md:overflow-visible md:flex-nowrap 
                          scrollbar-hide">
                        <div className="w-[40%] sm:w-[10%] md:w-[15%] flex flex-col gap-2 items-center justify-center 
                         py-6  rounded-[8px] border-2 border-[#CBCBCB] bg-[#EDEDED] flex-shrink-0">
                            <Icon Icons={"gallery"} />
                            <div
                                dir="rtl"
                                className="w-full text-[1.7vw]  md:text-[0.8vw] flex justify-center items-center rounded-md"
                            >
                                <P>4+ تصاویر بیشتر</P>
                            </div>
                        </div>


                        <div className="  w-[100%]  h-[100px]  justify-between  flex  items-center">

                            {Data.img.map((item) => (
                                <Button 
                                onClick={() => Handleimg(item)}
                                className="w-[70%] sm:w-[10%] md:w-[19%] h-full  ">
                                    <Img src={item}
                                        className=" w-[100%] h-full    rounded-[8px] border-2 border-[#CBCBCB] flex-shrink-0"
                                    />
                                </Button>
                            ))}
                        </div>

                    </div>
                )}
            </div>
        </>
    )
}

export default ProductDetailsFirstRigth
