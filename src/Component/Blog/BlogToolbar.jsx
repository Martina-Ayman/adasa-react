
import { LayoutGrid ,TextAlignJustify ,  X  } from "lucide-react"
export default function BlogToolbar({viewMode, setViewMode, totalPosts, resetFilters, hasFilters}) {
  return <>
  <div className="mb-8 flex items-center justify-between">
    <p className="text-neutral-400">عرض <span className="text-white font-bold"> {totalPosts} </span>
   مقالات </p>
   <div className=" flex items-center gap-2">
    <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
      <button
        onClick={() => setViewMode("grid")}
        className={`p-2 rounded-lg transition-all duration-300 ${
          viewMode === "grid"
          ? "bg-orange-500 text-white"
          : "text-neutral-400 hover:text-white"
          }`} title="عرض شبكي">
            <LayoutGrid className="w-5 h-5" />
            </button>
            
            <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-all duration-300 ${
              viewMode === "list"
              ? "bg-orange-500 text-white"
              : "text-neutral-400 hover:text-white"
            }`} title="عرض قائمة">
              <TextAlignJustify className="w-5 h-5" />
              </button>
    </div>
            {hasFilters && (
            <button
            onClick={resetFilters}
            className="text-sm text-neutral-500 hover:text-orange-500 flex items-center gap-1 transition-colors">
              <X className="w-4 h-4" />
              مسح الفلاتر
              </button>)}
   </div>
  </div>
  
  </>
}
