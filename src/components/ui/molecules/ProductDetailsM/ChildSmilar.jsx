import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import ProductsCard from "../ProductCard/ProductsCard";
import { CardSmilar } from "./CardSmilar";

export function ChildSmilar({ items = [], Show = 4 }) {
    const prevClass = useRef(null);
    const nextClass = useRef(null);
    return (
        <>

            <div className="relative w-full">
                <Swiper
                    modules={[Navigation]}
                    spaceBetween={20}
                    loop={true}
                    slidesPerView={Show}
                    navigation={{
                        prevEl: prevClass.current,
                        nextEl: nextClass.current,
                    }}

                    className="flex  w-[100%] py-10"
                >
                    {items.map((item, index) => (
                        <SwiperSlide key={index}>
                            <CardSmilar item={item} />
                        </SwiperSlide>
                    ))}
                </Swiper>


            </div>

        </>
    )
}