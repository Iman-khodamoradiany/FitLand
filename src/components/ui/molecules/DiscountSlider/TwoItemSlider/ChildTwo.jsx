import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import Icon from "../../../atoms/Icon/Icon";
import Button from "../../../atoms/Button/Button";
import { SliderTwoItemCard } from "../../ProductCard/SliderTwoItemCard";
export function ChildTwo({ items = [], Show = 2 }) {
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
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        640: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: Show,
                        },
                    }}
                    className="flex  w-[85%]    py-10"
                >
                    {items.map((item, index) => (
                        <SwiperSlide key={index}>
                            <SliderTwoItemCard item={item} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="w-[90%]  left-1/2 absolute flex justify-between top-1/2 -translate-x-1/2 translate-y-1/2 z-30">
                    <Button ref={prevClass}>
                        <Icon Icons={"SmallLeftArrow"} />
                    </Button>

                </div>
            </div>
        </>
    )
}