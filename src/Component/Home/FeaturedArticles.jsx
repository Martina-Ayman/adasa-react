import data from "../../data/posts.json"
import "./FeatureArticles.css"
import { Link } from "react-router"
import { ChevronRight }from "lucide-react"
import FeaturedCard from "./FeaturedCard"

export default function FeaturedArticles() {
const featuredPosts = data.posts.filter((post) => post.featured === true);
  return <>
  <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
    <div className=" absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-orange-500/5 to-transparent"></div>
    <div className=" relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className=" flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
                <span className="secation-feature mb-4">
                    <span className="relative flex h-2 w-2 ml-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>
                        مميز
                        </span>
                        <h2 className=" text-white text-4xl font-bold md:text-5xl lg:text-6xl">
                            مقالات مختارة
                        </h2>
                        <p className=" mt-4 font-xl leading-relaxed max-w-lg">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to="/blog" className="group inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5">
            عرض الكل
            <ChevronRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180"/>
            </Link>
        </div>
        <div className=" space-y-8">
            {featuredPosts.map((post) => (
                <FeaturedCard key={post.id} post={post} />
            ))}
        </div>
    </div>

  </section>
  </>
}

