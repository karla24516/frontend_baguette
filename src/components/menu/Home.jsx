import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

function Home() {
  return (
    <div className="w-full h-[500px]">

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 4500 }}
        spaceBetween={50}
        slidesPerView={1}
        loop={true}
      >

        {/* Slide 1 */}
        <SwiperSlide>
          <div
            className="h-[500px] bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: "url('/img/pan1.jpg')" }}
          >
            <div className="max-w-[90%] text-center px-4">
              <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold text-white">
                PAN FRESCO TODOS LOS DÍAS
              </h1>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div
            className="h-[500px] bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: "url('/img/pan2.jpg')" }}
          >
            <div className="max-w-[90%] text-center px-4">
              <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold text-white">
                BAGUETTES RECIÉN HORNEADAS
              </h1>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div
            className="h-[500px] bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: "url('/img/pan3.jpg')" }}
          >
            <div className="max-w-[90%] text-center px-4">
              <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold text-white">
                PRODUCTOS ARTESANALES
              </h1>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>

    </div>
  );
}

export default Home;