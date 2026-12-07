import { Search } from "lucide-react"

export default function BlogFilters({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery
})  {
  return <>
    <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <input
              placeholder="ابحث في المقالات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="  transition-all duration-300 bg-[#161616] border border-[#262626] focus:outline-none focus:border-orange-500 focus:ring-[3px] focus:ring-[#f973161a] rounded-xl w-full px-5 py-4 text-white"
              type="text"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            <button
            onClick={() => setSelectedCategory("الكل")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              selectedCategory ==="الكل"
              ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
            : " bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
            }`}>
              جميع المقالات
            </button>

            <button
            onClick={() => setSelectedCategory("إضاءة")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
            ${
              selectedCategory === "إضاءة"
              ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
              :"bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
            }`}>
              إضاءة
            </button>

              <button
            onClick={() => setSelectedCategory("بورتريه")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
            ${
              selectedCategory === "بورتريه"
              ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
              :"bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
            }`}>
              بورتريه
            </button>

              <button
            onClick={() => setSelectedCategory("مناظر طبيعية")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
            ${
              selectedCategory === "مناظر طبيعية"
              ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
              :"bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
            }`}>
              مناظر طبيعية
            </button>

            <button
            onClick={() => setSelectedCategory("تقنيات")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
            ${
              selectedCategory === "تقنيات"
              ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
              :"bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
            }`}>
            تقنيات 
            </button>

            <button
            onClick={() => setSelectedCategory("معدات")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
            ${
              selectedCategory === "معدات"
              ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
              :"bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
            }`}>
            معدات 
            </button>

          </div>

        </div>
      </div>
    </div>
  </>
}
