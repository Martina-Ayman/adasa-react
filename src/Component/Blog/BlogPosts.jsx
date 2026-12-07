import BlogCard from "./BlogCard"
import {FaceSlightlyFrowning , RefreshCw } from "lucide-react"
export default function BlogPosts({posts , viewMode , resetFilters}) {
  return <>
   {posts.length > 0 ? (
        <div
          className={
            viewMode === "grid"
              ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              : "flex flex-col gap-6"
          }
        >
          {posts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              viewMode={viewMode}
            />
          ))}
        </div>
      ) :(
        <div className="text-center p-20">
          <div className="w-24 h-24 bg-[#161616] border border-[#262626] rounded-full flex items-center justify-center mx-auto mb-6">
            <FaceSlightlyFrowning className="w-12 h-12 text-neutral-500"/>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">لا توجد مقالات</h3>
          <p className="text-neutral-400 mb-6">حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.</p>
          <button onClick={resetFilters} className="btn-hero-primary gap-2">
            <RefreshCw  className="w-5 h-5"/>
            إعادة تعيين الفلاتر

          </button>


        </div>
      )}
  </>
}
