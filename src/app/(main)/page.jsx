import BestSelling from '@/components/home/BestSelling'
import Category from '@/components/home/Category'
import ExploreProducts from '@/components/home/ExploreProducts'
import Featured from '@/components/home/Featured'
import FlashSales from '@/components/home/FlashSales'
import Hero from '@/components/home/Hero'
import MusicExperience from '@/components/home/MusicExperience'
import Services from '@/components/home/Services'

const Homepage = () => {
  return (
    <>
     <Hero />
    <FlashSales />
    <Category />
    <BestSelling />
    <MusicExperience />
    <ExploreProducts />
    <Featured />
    <Services />
    </>
  )
}

export default Homepage
