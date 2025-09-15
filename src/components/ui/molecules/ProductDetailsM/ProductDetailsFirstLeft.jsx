/**
 * The `ProductDetailsFirstLeft` component in JavaScript React handles displaying product details,
 * allowing users to select size and color, add items to the cart, and provides a toast notification
 * upon successful addition to the cart.
 */
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { useEffect, useState } from "react"
import P from "../../atoms/Text/P"
import Icon from "../../atoms/Icon/Icon"
import Button from "../../atoms/Button/Button"
import { useDispatch, useSelector } from "react-redux"
import { addtoCart, PluseCount } from "../../../../core/features/CartSlice"
import { useParams } from "react-router-dom"
import { fetchProducts } from "../../../../core/features/FilterProducts"
import SizeProduct from "../../molecules/ProductDetailsM/SizeProduct"
import Offer from "../../molecules/ProductDetailsM/Offer"
import Color from "../../molecules/ProductDetailsM/Color"
import Increment from "./Increment"

function ProductDetailsFirstLeft() {

    const cart = useSelector(state => state.cart.cart)

    const [color, setcolor] = useState("")
    const [number, SetNumber] = useState(0)
    const [Size, setSize] = useState("")
    const Dispatch = useDispatch();
    const { id } = useParams();
    const Data = JSON.parse(localStorage.getItem("Products"))
    const FindHome = Data.find((item) => item.id == id);

    const SelectProduct = {
        id: FindHome.id,
        title: FindHome.title,
        category: "",
        img: FindHome.img,
        Price: FindHome.Price,
        Offer: FindHome.Offer,
        size: Size,
        Colors: color,
        Description: FindHome.Description,
        icon: "",
        count: 0,
    }

    useEffect(() => {
        Dispatch(fetchProducts())
    }, [])

    const HandelAddCart = (item) => {
        const FG = cart.find(PR => PR.id == item.SelectProduct.id)
        if (FG) {
            Dispatch(PluseCount(item))
        } else {
            Dispatch(addtoCart(item))
        }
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
                    <div className="w-[50%] sm:w-[40%] rounded-sm h-6 m-1 dark:bg-[#3d3d3d] dark:text-[#a5a5a5] bg-[#FFF7F4]">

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
                            <P className=" text-[#000306] dark:text-[#cec8c8]  text-lg sm:text-xl md:text-[1.5vw]  ">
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
                            className="text-[#032340] dark:text-[#096ccf] text-xl sm:text-2xl md:text-[1.9vw]"
                        >
                            {FindHome.Price} تومان
                        </P>
                    )}
                </div>

                <div className="flex justify-end gap-4 sm:gap-9 items-center w-full flex-wrap">
                    <Offer />
                </div>
            </div>

            <div className="w-full sm:w-[70%] md:w-[50%]">
                <SizeProduct setSize={setSize} />
            </div>

            <Color setcolor={setcolor} />

            <div className="sm:flex flex    sm:items-center      sm:w-full sm:justify-between gap-4">

                <div className="w-[30%] sm:w-[25%] flex justify-start m-1 gap-3 items-end ">
                    <Icon Icons="ghalb" />
                    <Button>
                        <Icon Icons="shareit" />
                    </Button>
                </div>
                <div
                    onClick={notify}
                    className="rounded-sm w-full sm:w-[55%] sm:flex sm:justify-center sm:items-center  ">

                    <Button
                        onClick={() => Dispatch(HandelAddCart({ SelectProduct, id }))}

                        className="rounded-[10px] dark:bg-[#2f2f2f] dark:text-[#FA541C] text-sm sm:text-base md:text-[1.1vw] flex justify-center items-center gap-2 p-3 sm:p-4 w-full text-white bg-[#FA541C]"
                    >
                        <P>افزودن به سبد خرید</P>
                        <Icon Icons="basket" />
                    </Button>
                    <ToastContainer />
                </div>
                <div className="w-[55%] sm:w-[20%] flex justify-center  items-end z-40 ">
                    <Increment Size={Size} color={color} />
                </div>

            </div>

        </div>
    )
}

export default ProductDetailsFirstLeft

