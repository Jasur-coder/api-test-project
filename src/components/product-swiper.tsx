import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";
import { currencyFormatter } from "@/utils/helper";

interface ProductSwiperPropsI {
  thumbnail: string;
  images: string[];
  discountPercentage: number;
  price: number;
}

const ProductSwiper = ({ thumbnail, images, price, discountPercentage }: ProductSwiperPropsI) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<
    string | SwiperType | null | undefined
  >(null);

  const currency = currencyFormatter(price)

  return (
    <div className="mt-10">
      <Swiper
        loop={true}
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper2"
      >
        {images && images.length > 0 ? (
          images.map((img, index) => (
            <SwiperSlide key={index}>
              <img src={img} />
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide>
            <img src={thumbnail} />
          </SwiperSlide>
        )}
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        loop={true}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper mt-5"
      >
        {images && images.length > 0 ? (
          images.map((img, index) => (
            <SwiperSlide key={index}>
              <img src={img} />
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide>
            <img src={thumbnail} />
          </SwiperSlide>
        )}
      </Swiper>
      <div className="flex mt-5 flex-col items-center">
        <div className="px-1 py-0.5 bg-red-500 rounded-3xl"><span className="text-2xl text-gray-50 font-bold">-{discountPercentage}%</span></div>
        <span className="text-4xl font-bold">{currency}</span>
      </div>
    </div>
  );
};

export default ProductSwiper;
