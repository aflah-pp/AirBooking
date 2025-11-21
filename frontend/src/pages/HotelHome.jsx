import { HotelHeroSlider, ScrollToTop, Hotels } from '../components'

const HotelHome = () => {
  return (
    <div>
      <ScrollToTop />

      <HotelHeroSlider />

      <div className="container mx-auto relative">
        <div className="bg-accent/20 mt-4 p-4">
          <Hotels />
        </div>
      </div>
    </div>
  )
}

export default HotelHome
