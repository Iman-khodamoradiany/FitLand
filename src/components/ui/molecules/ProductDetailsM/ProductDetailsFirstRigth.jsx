/* The code you provided is a React component named `ProductDetailsFirstRigth`. This component takes a
prop named `Data` and renders a section of product details. */
import { useEffect } from "react"
import { useState } from "react"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import Img from "../../atoms/Img/Img"
import P from "../../atoms/Text/P"
import { useSelector } from "react-redux"

function ProductDetailsFirstRigth({ Data }) {
    const data = useSelector(state => state.Products.Products)



    const [getimage, setgetimage] = useState(0)

    const [nextSlice, setNext] = useState(4)
    const [open, setOpen] = useState(false)

    function HandleMore() {
        if (nextSlice < Data.img.length - 1) {
            setNext(Data.img.length - 1)
        } else {
            setNext(4)
        }
    }


    function Handleimg(img) {
        setgetimage(img)
    }

    return (
        <>
            <div className="flex flex-col gap-3 w-full">
                <div>
                    {Data && <Img className="w-[100%] h-[55vh] dark:rounded-xl  " src={getimage ? getimage : Data.img} />}
                </div>

                <div className=" flex   justify-between gap-2 items-end w-full">

                    <div
                        className="w-[40%] sm:w-[10%] md:w-[15%] flex flex-col gap-2 items-center justify-center 
                                py-6  rounded-[8px] border-2 border-[#CBCBCB] bg-[#EDEDED] flex-shrink-0">
                        <Icon Icons={"gallery"} />

                        <div

                            dir="rtl"
                            className="w-full text-[1.7vw]   md:text-[0.8vw] flex justify-center items-center rounded-md"
                        >

                            {Data && (
                                <>
                                    {nextSlice < Data.img.length > 4 ? "yyy" :""}
                                    < Button
                                        onClick={HandleMore}
                                    >

                                        {nextSlice < Data.img.length - 1 ? "تصاویر بیشتر" : "تصاویر کمتر"}
                                    </Button>
                                </>

                            )}


                        </div>
                    </div>


                    {Data && (
                        <div className=" w-full  flex items-end dark:bg justify-around gap-1 
                          overflow-x-auto md:overflow-visible md:flex-nowrap 
                          scrollbar-hide">

                            {Data.img.slice(0, nextSlice).map((item, index) => (



                                <Button
                                    onClick={() => Handleimg(item)}
                                    className="w-[70%] sm:w-[10%] md:w-[19%] h-full  ">
                                    <Img src={item}
                                        className=" w-[100%] h-full    rounded-[8px] border-2 border-[#CBCBCB] flex-shrink-0"
                                    />
                                </Button>

                            ))}
                        </div>
                    )}
                </div>




            </div >
        </>
    )
}

export default ProductDetailsFirstRigth
