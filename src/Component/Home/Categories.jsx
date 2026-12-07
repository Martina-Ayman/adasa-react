import data from "../../data/posts.json"
import { Link } from "react-router";
import { Sun, User, Mountain, SlidersHorizontal, Camera, ChevronRight } from "lucide-react"
export default function Categories() {
    const icons = {
        "إضاءة": Sun,
        "بورتريه": User,
        "مناظر طبيعية": Mountain,
        "تقنيات": SlidersHorizontal,
        "معدات": Camera,
    };
    const categories = data.categories;
    

  return <>
  <section className="py-24 bg-[#111111] relative border-y border-[#262626]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <span className="section-lab mb-4 inline-flex items-center gap-2">
                <span className=" relative flex h-2 w-2 ml-2">
                    <span className=" animate-ping absolute inline-flex h-full w-full bg-orange-500 opacity-75 rounded-full"></span>
                    <span className=" relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                التصنيفات
            </span>
            <h2 className="text-white text-4xl font-bold md:text-5xl lg:text-6xl">استكشف حسب الموضوع</h2>
            <p className="mt-4 font-xl leading-relaxed max-w-lg mx-auto">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => {
                const Icon = icons[category.name];
            return (
            <Link
                to={`/blog?category=${encodeURIComponent(category.name)}`}
                key={category.name}
                className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1">
                    <div className="absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                    <Icon className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1">
                        {category.name}
                    </h3>
                    <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
                        {category.count} مقالة
                    </p>
                    <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
                    <ChevronRight className="w-4 h-4 rotate-180 text-white" />
                    </div>
                </div>
            </Link>
            );
            })}
        </div>
    </div>
  </section>
  </>
}
