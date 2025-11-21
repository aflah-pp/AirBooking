import { Swiper, SwiperSlide } from 'swiper/react'
import { sliderData } from '../constants/data'
import { EffectFade, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-fade'

const HeroSlider = () => {
  return (
    <Swiper
      modules={[EffectFade, Autoplay]}
      effect="fade"
      loop={true}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      className="heroSlider relative w-full h-[500px] sm:h-[600px] lg:h-[860px]"
    >
      {sliderData.map(({ id, title, bg, btnNext, align = 'center' }) => (
        <SwiperSlide
          key={id}
          className="relative w-full h-full flex justify-center items-center"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={bg}
              alt={title}
              className="w-full h-full object-cover brightness-90 transition-transform duration-700 scale-105 hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Content */}
          <div
            className={`relative z-20 px-4 top-2/4 max-w-4xl ${
              align === 'left'
                ? 'text-left self-start ml-6 lg:ml-16'
                : 'text-center mx-auto'
            }`}
          >
            <div className="uppercase font-tertiary tracking-[6px] text-white text-sm sm:text-base md:text-lg mb-3 drop-shadow-md">
              Just Enjoy & Relax
            </div>

            <h1 className="font-primary text-[28px] sm:text-[36px] md:text-[52px] lg:text-[68px] text-white leading-tight md:leading-[1.1] drop-shadow-xl mb-6">
              {title}
            </h1>

            <button
              className={`btn btn-lg btn-primary text-white px-6 py-3 sm:px-8 sm:py-4 font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 ${
                align === 'left' ? '' : 'mx-auto'
              }`}
            >
              {btnNext}
            </button>
          </div>

          {/* Decorative Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/30 via-transparent to-black/50"></div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default HeroSlider
