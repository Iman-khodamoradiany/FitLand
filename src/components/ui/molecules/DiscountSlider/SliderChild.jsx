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

        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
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
        className="flex w-[85%] py-10"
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


//  import React from "react";
//  import { Swiper, SwiperSlide } from "swiper/react";
//  import { Navigation } from "swiper/modules";
//  import "swiper/css";
//  import ProductsCard from "../ProductCard/ProductsCard";
//  import Icon from "../../atoms/Icon/Icon";
//  import Button from "../../atoms/Button/Button";

//  export default function SliderChild({ items = [], Show = 3, id }) {

{/* <Swiper
  modules={[Navigation]}
  spaceBetween={20}
  loop={true}
  navigation={{
    prevEl: ".custom-prev",
    nextEl: ".custom-next",
  }}
  breakpoints={{
    0: {
      slidesPerView: 1, // موبایل
    },
    640: {
      slidesPerView: 2, // تبلت
    },
    1024: {
      slidesPerView: Show, // دسکتاپ
    },
  }}
  className="flex w-[85%] py-10"
>
  {items.map((item, index) => (
    <SwiperSlide key={index}>
      <ProductsCard item={item} id={id} />
    </SwiperSlide>
  ))}
</Swiper>
 } */}