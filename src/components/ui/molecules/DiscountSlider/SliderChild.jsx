import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import ProductsCard from "../ProductCard/ProductsCard";
import Icon from "../../atoms/Icon/Icon";
import Button from "../../atoms/Button/Button";

export default function SliderChild({ items = [], Show = 3, id }) {
  return (
    <div className="relative w-full">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        loop={true}
        slidesPerView={Show}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
<<<<<<< HEAD
        className="flex w-[85%] py-10"
=======
        className="flex justify-center items-center w-[85%] py-10"
>>>>>>> 00f58637ffb0afc6c2e366dae30dd6e3f0d6c41b
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>
            <ProductsCard item={item} id={id} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="w-[90%] left-1/2 absolute flex justify-between top-1/2 -translate-x-1/2 translate-y-1/2">
        <Button className="custom-prev z-50">
          <Icon Icons={"SmallLeftArrow"} />
        </Button>
        <Button className="custom-next z-50">
          <Icon Icons={"SmallRightArroe"} />
        </Button>
      </div>
    </div>
  );
}

