import React from 'react'
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import P from '../../atoms/Text/P';
function Offer() {
    const { id } = useParams();
    const Data = JSON.parse(localStorage.getItem("Products"))
    const FindHome = Data.find((item) => item.id == id);
    const [color, setcolor] = useState("")
    const [Size, setSize] = useState("")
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
    return (
        <>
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
        </>
    )
}

export default Offer
