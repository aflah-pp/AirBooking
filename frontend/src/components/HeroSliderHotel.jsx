import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectFade, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import { hotelSliderData } from '../constants/data'

const HotelHeroSlider = () => {
  return (
    <Swiper
      modules={[EffectFade, Autoplay]}
      effect="fade"
      loop={true}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      className="hotelHeroSlider relative w-full h-[420px] sm:h-[520px] md:h-[650px] lg:h-[780px]"
    >
      {hotelSliderData.map(({ id, title, subtitle, bg, btn, align }) => (
        <SwiperSlide
          key={id}
          className="relative w-full h-full flex justify-center items-center"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={bg}
              alt={title}
              className="w-full h-full object-cover brightness-75 transition-transform duration-700 scale-105 hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* Content */}
          <div
            className={`relative z-20 px-4 max-w-4xl ${
              align === 'left'
                ? 'text-left self-start ml-6 lg:ml-16 top-1/2 -translate-y-1/2'
                : 'text-center mx-auto top-1/2 -translate-y-1/2'
            }`}
          >
            <div className="uppercase tracking-[5px] text-white text-sm md:text-base mb-3 drop-shadow-md">
              Top Rated Hotels
            </div>

            <h1 className="font-primary text-[26px] sm:text-[34px] md:text-[50px] lg:text-[64px] text-white font-bold leading-tight mb-4 drop-shadow-xl">
              {title}
            </h1>

            <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl mb-6 drop-shadow">
              {subtitle}
            </p>

            <button
              className={`btn btn-lg btn-primary text-white px-6 py-3 sm:px-8 sm:py-4 font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 ${
                align === 'left' ? '' : 'mx-auto'
              }`}
            >
              {btn}
            </button>
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default HotelHeroSlider
