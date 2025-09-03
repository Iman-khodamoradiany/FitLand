import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import ProductsCard from "../ProductCard/ProductsCard";
import Icon from "../../atoms/Icon/Icon";
import Button from "../../atoms/Button/Button";

export default function SliderChild({ items = [], Show = 3 }) {
  const prevClass = useRef(null);
  const nextClass = useRef(null);

  return (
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
        
        className="flex justify-center items-center w-[85%] py-10"
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>
            <ProductsCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="w-[90%] left-1/2 absolute flex justify-between top-1/2 -translate-x-1/2 translate-y-1/2 z-30">
        <Button ref={prevClass}>
          <Icon Icons={"SmallLeftArrow"} />
        </Button>
        <Button ref={nextClass}>
          <Icon Icons={"SmallRightArroe"} />
        </Button>
      </div>
    </div>
  );
}
