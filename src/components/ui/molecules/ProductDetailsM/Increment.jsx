
import React, { useState, useEffect } from 'react'
import Icon from "../../atoms/Icon/Icon"
import Button from "../../atoms/Button/Button"
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { fetchProducts } from "../../../../core/features/FilterProducts"
import { addtoCart, PluseCount } from "../../../../core/features/CartSlice"

function Increment({ Size, color }) {
    const cart = useSelector(state => state.cart.cart)
    const [number, SetNumber] = useState(0)
    const Dispatch = useDispatch();
    const { id } = useParams();
    const Data = JSON.parse(localStorage.getItem("Products"))
    const FindHome = Data.find((item) => item.id == id);

    const HandelAddCart = (item) => {
        const FG = cart.find(PR => PR.id == item.SelectProduct.id)
        if (FG) {
            Dispatch(PluseCount(item))
        } else {
            Dispatch(addtoCart(item))
        }
    }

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
        count: number,
    }

    useEffect(() => {
        Dispatch(fetchProducts())
    }, [])

    return (
        <div className="flex w-full sm:w-[90%] rounded-[8px] p-3 sm:py-3.5 
                        dark:p-4 dark:bg-[#2f2f2f] dark:border-none 
                        bg-slate-50 border-2 gap-4 justify-center items-center 
                        border-[#FA541C]">
            <div className="flex justify-center items-center">
                <Button
                    type="button"
                    onClick={() => SetNumber(number > 0 ? number - 1 : 0)}
                    style={{
                        borderRadius: "30px",
                        backgroundColor: "rgb(235, 233, 233)",
                        border: 0,
                    }}
                >
                    <Icon Icons="-" />
                </Button>
            </div>

            <h1 className="text-[#FA541C] flex justify-center items-center ">
                {number}
            </h1>

            <div className="flex justify-center items-center">
                <Button
                    onClick={() => {
                        SetNumber(number + 1)
                        HandelAddCart({ SelectProduct })
                    }}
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
    )
}

export default Increment
