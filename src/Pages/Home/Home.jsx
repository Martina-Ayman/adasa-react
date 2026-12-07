import Categories from "../../Component/Home/Categories";
import FeaturedArticles from "../../Component/Home/FeaturedArticles";
import Hero from "../../Component/Home/Hero";
import LatestArticles from "../../Component/Home/LatestArticles";
import Newsletter from "../../Component/Home/Newsletter";


export default function Home() {
  return(
  <main className=" min-h-screen pt-20">
    <Hero/>
    <FeaturedArticles/>
    <Categories/>
    <LatestArticles/>
    <Newsletter/>

  </main>
  )
}
