import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { div, span } from "framer-motion/client"
import { useEffect, useState } from "react"
import P from "../../atoms/Text/P"
import Icon from "../../atoms/Icon/Icon"
import Filter from "./Filter"
import Button from "../../atoms/Button/Button"
import { useDispatch, useSelector } from "react-redux"
import { addtoCart, PluseCount } from "../../../../core/features/CartSlice"
import { Link } from "react-router-dom"
import { useParams } from "react-router-dom"
import { fetchProducts } from "../../../../core/features/FilterProducts"
function ProductDetailsFirstLeft() {
    const cart = useSelector(state => state.cart.cart)
    console.log(cart)
    const [active, setActive] = useState(null)
    const [color, setcolor] = useState("")
    const [number, SetNumber] = useState(0)
    const Dispatch = useDispatch();

    const { id } = useParams();

    useEffect(() => {
        Dispatch(fetchProducts())
    }, [])

    const HandelAddCart = (item) => {
        const FG = cart.find(PR => PR.id == item.SelectProduct.id)
        console.log(FG)
        if (FG) {
            Dispatch(PluseCount(item))
        } else {
            Dispatch(addtoCart(item))
        }
    }


    const Data = JSON.parse(localStorage.getItem("Products"))
    const FindHome = Data.find((item) => item.id == id);



    const SelectProduct = {
        id: FindHome.id,
        title: FindHome.title,
        category: "",
        img: FindHome.img,
        Price: FindHome.Price,
        Offer: FindHome.Offer,
        size: FindHome.size,
        Colors: color,
        Description: FindHome.Description,
        icon: "",
        count: 0,
    }

    function HandleButton(id, item) {
        setcolor(item);
        console.log(id);
        setActive(id)

    }
    console.log(SelectProduct);


    function Increase() {
        SetNumber(number + 1)
    }
    function Decrease() {
        SetNumber(number > 0 ? number - 1 : 0)
    }

    function notifyInfo(message = "اطلاعات بیشتر") {
        toast.info(` ${message}`, {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: true,
            theme: "light",
            style: {
                background: "#0082c8",
                color: "#fff",
                fontSize: "14px",
                fontWeight: "500",
                borderRadius: "12px",
                padding: "12px 18px",
                textAlign: "right",
            },
        })
    }




    function notify() {

        toast.success("محصول با موفقیت به سبد خرید اضافه شد  ", {

            position: "bottom-right",
            autoClose: 2500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: false,
            theme: "light",
            style: {
                background: "#45a247",
                color: "#fff",
                fontSize: "1vw",
                fontWeight: "700",
                borderRadius: "12px",
                padding: "12px 18px",
                textAlign: "right",
            },
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 50 50">
                    <path d="M25 2C12.3 2 2 12.3 2 25s10.3 23 23 23 23-10.3 23-23S37.7 2 25 2zm0 2c11.6 0 21 9.4 21 21s-9.4 21-21 21S4 36.6 4 25 13.4 4 25 4zm9.99 10.99a1 1 0 0 0-.82.45L23.97 30.48l-7.29-6.77a1 1 0 1 0-1.36 1.47l9 8.35 11.51-16.96a1 1 0 0 0-1.84-.58z" />
                </svg>
            ),


        })
    }


    return (
        <div className="flex w-full flex-col gap-6 items-end px-2 sm:px-4">
            <div className="w-full flex justify-between items-start flex-wrap">
                <div className="flex w-[30%] sm:w-[25%] md:w-[20%]">
                    <div className="w-[50%] sm:w-[40%] rounded-sm h-6 m-1 bg-[#FFF7F4]">

                        {Data && (
                            <>

                                {console.log(FindHome.title)}
                            </>
                        )}

                        {Data && (

                            <div className="flex justify-center items-center gap-1">
                                <P className="text-xs sm:text-sm md:text-base">{FindHome.star}</P>
                                <Icon Icons="setare" />
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col   justify-end items-end w-[70%] sm:w-[75%] md:w-[80%]">
                    {Data && (
                        <div className="flex justify-end flex-col gap-4 items-end text-right">
                            <P className=" text-[#000306]  text-lg sm:text-xl md:text-[1.5vw]  ">
                                {FindHome.Description}
                            </P>
                            <P className=" text-[#868686] text-sm sm:text-base ">
                                {FindHome.title}
                            </P>
                        </div>
                    )}
                </div>
            </div>

            <div className="w-full flex flex-col py-1 gap-6  items-end">
                <div className="w-full flex  justify-end">
                    {Data && (
                        <P
                            dir="rtl"
                            className="text-[#032340] text-xl sm:text-2xl md:text-[1.9vw]"
                        >
                            {FindHome.Price} تومان
                        </P>
                    )}
                </div>

                <div className="flex justify-end gap-4 sm:gap-9 items-center w-full flex-wrap">
                    {FindHome?.Offer ? (
                        <div className="bg-[#FA541C] rounded-[12px] text-white flex justify-center p-2 items-center w-[12%]">
                            <P className="text-sm sm:text-base">{FindHome.Offer}%</P>
                        </div>
                    ) : null}

                    {FindHome?.Offer ? (
                        <strike className="text-[#ADADAD] line-through pt-1 text-lg sm:text-xl md:text-[1.9vw]">
                            120000
                        </strike>
                    ) : (
                        <div className="w-full flex line-through justify-end items-end py-1 text-[#ed1c1cc5]">
                            <P className="text-xs sm:text-sm md:text-base">
                                این محصول تخفیفی ندارد
                            </P>
                        </div>
                    )}
                </div>
            </div>

            <div className="w-full sm:w-[70%] md:w-[50%]">
                <Filter />
            </div>

            {FindHome && (
                <div className="w-full flex-col flex justify-end items-end">
                    <P className="text-lg sm:text-xl md:text-[1.6vw]">رنگ</P>
                    <div>
                        <div className="flex justify-end gap-2 sm:gap-4 flex-wrap">
                            {FindHome.Colors?.map((color, index) => (
                                <Button
                                    key={index}
                                    onClick={() => HandleButton(index, color)}
                                    className={`${active === index ? "not" : "but"} flex gap-1 items-center px-2 py-1 hover:scale-105 transition-transform duration-200`}
                                >
                                    <span className="text-xs sm:text-sm md:text-[0.9vw] mt-1 text-[#404040]">
                                        {color}
                                    </span>
                                    <div
                                        className="p-3 rounded-full border shadow"
                                        style={{ backgroundColor: color }}
                                    ></div>
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
            )}


            <div className="sm:flex flex    sm:items-center      sm:w-full sm:justify-between gap-4">

                <div className="w-[30%] sm:w-[25%] flex justify-start m-1 gap-3 items-end ">
                    <Icon Icons="ghalb" />
                    <Button
                        onClick={() => notifyInfo("لینک محصول برای شما کپی شد")}
                    >


                        <Icon Icons="shareit" />
                    </Button>
                </div>
                <div
                    onClick={notify}
                    className="rounded-sm w-full sm:w-[55%] sm:flex sm:justify-center sm:items-center  ">

                    <Button
                        

                        onClick={() => Dispatch(HandelAddCart({ SelectProduct,id }))}

                        className="rounded-[10px] text-sm sm:text-base md:text-[1.1vw] flex justify-center items-center gap-2 p-3 sm:p-4 w-full text-white bg-[#FA541C]"
                    >

                        <P>افزودن به سبد خرید</P>
                        <Icon Icons="basket" />
                    </Button>




                    <ToastContainer />
                </div>
                <div className="w-[55%] sm:w-[20%] flex justify-center  items-end z-40 ">
                    <div className="flex w-full sm:w-[90%] rounded-[8px] p-3 sm:py-3.5 bg-slate-50 border-2 gap-4 justify-center items-center border-[#FA541C]">
                        <div className="flex justify-center items-center">
                            <Button
                                type="button"
                                onClick={Decrease}
                                style={{
                                    borderRadius: "30px",
                                    backgroundColor: "rgb(235, 233, 233)",
                                    border: 0,
                                }}
                            >
                                <Icon Icons="-" />
                            </Button>
                        </div>
                        <div>

                            <h1 className="text-[#FA541C] flex justify-center items-center ">{number}</h1>
                        </div>

                        <div
                            onClick={Increase}
                            className="flex justify-center items-center"
                        >

                            <Button
                                onClick={() => HandelAddCart({ SelectProduct })}

                                style={{
                                    borderRadius: "30px",
                                    backgroundColor: "rgb(235, 233, 233)",
                                    border: 0,
                                }}
                            >
                                <Icon Icons="+" />
                            </Button>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default ProductDetailsFirstLeft

