import React from 'react'
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import Button from '../../atoms/Button/Button';
import P from '../../atoms/Text/P';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
function Color({ setcolor }) {
    const cart = useSelector(state => state.cart.cart)
    const [active, setActive] = useState()
    // const [color, setcolor] = useState("")


    const Dispatch = useDispatch();
    const { id } = useParams();
    const Data = JSON.parse(localStorage.getItem("Products"))
    const FindHome = Data.find((item) => item.id == id);


    function HandleButton(id, item) {
        setcolor(item);
        console.log(id);
        setActive(id)
    }


    return (
        <>
            {FindHome && (
                <div className="w-full flex-col flex justify-end items-end">
                    <P className="text-lg sm:text-xl dark:text-[#a5a5a5] md:text-[1.6vw]">رنگ</P>
                    <div>
                        <div className="flex justify-end gap-2 sm:gap-4 flex-wrap">
                            {FindHome.Colors?.map((color, index) => (
                                <Button
                                    key={index}
                                    onClick={() => HandleButton(index, color)}
                                    className={`${active === index ? "mt-[20px] bg-[#ededed] border border-[#ffffff] dark:border-none  dark:bg-[#3682f4] rounded-[4px] text-[white]" : "mt-[20px] dark:bg-[#3d3d3d]   rounded-[4px] bg-[#ffffff] flex justify-center"} flex gap-1 items-center  px-2 py-1 hover:scale-105 transition-transform duration-200`}
                                >
                                    <span className="text-xs sm:text-sm md:text-[0.9vw] mt-1 text-[#404040] dark:text-[#cccaca]">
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
        </>
    )
}

export default Color
