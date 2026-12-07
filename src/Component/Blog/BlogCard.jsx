import { Link } from "react-router"
import { Clock , Calendar , ArrowRight } from "lucide-react"

export default function BlogCard({ post, viewMode }) {
  return <>
  <article className={
    viewMode === "grid" 
    ?"group transition-all duration-500 rounded-3xl bg-[#161616] border border-[#262626] hover:border-orange-500/30 overflow-hidden"
    :"group bg-[#161616] border border-[#262626] rounded-3xl hover:border-orange-500/30 transition-all duration-500 overflow-hidden"
  }>
    <Link to={`/blog/${post.slug}`} 
    className={
      viewMode === "grid"
      ?"block" :"flex flex-col md:flex-row"
    }>
      <div className={
        viewMode === "grid"
        ?"relative h-52 overflow-hidden"
        :"relative w-full md:w-72 lg:w-80 h-52 md:h-auto shrink-0 overflow-hidden"
      }>
        <img src={post.image} alt={post.title} className={`w-full h-full object-cover transition-transform
        ${
          viewMode === "grid"
          ?"group-hover:scale-110 duration-700 ease-out"
          :"group-hover:scale-105 duration-500"
        }
        `}/>
        <div className={
          viewMode === "grid"
          ?"absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          :"absolute inset-0 bg-linear-to-t from-[#161616]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        }>
        </div>
        {viewMode === "grid" && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop:blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">{post.category}</span>
          </div>
        )}
      </div>
      <div className={
        viewMode === "grid"
        ?"p-6"
        :"flex-1 p-6 flex-col justify-center"
      }>
        <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
          
          {viewMode === "list" && (
            <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
              {post.category} </span> 
            )}
            
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime} دقائق للقراءة
              </span>
              
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString("ar-EG", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  })}
                </span>
                
            </div>
            <h2 className={`font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 ${
              viewMode === "grid"
              ?"text-xl leading-tight"
              :"text-xl lg:text-2xl"
            }`}>{post.title}
            </h2>
            <p className={`text-neutral-400 line-clamp-2 leading-relaxed ${
              viewMode === "grid" 
              ?"mb-5 text-sm"
              :"mb-4"
            } `
            }>{post.excerpt}</p>

            <div className={
              viewMode === "grid"
              ? "flex items-center justify-between pt-4 border-t border-[#262626]"
              : "flex items-center justify-between mt-auto"
              }>
            <div className="flex items-center gap-3">
              <img src={post.author.avatar} alt={post.author.name} className={`rounded-full object-cover ring-2 ring-[#262626] ${
                viewMode === "grid"
                ?"w-9 h-9" :"w-10 h-10"
              }`}/>
              <div>
                <p className={`text-white ${
                  viewMode === "grid" ? "text-sm font-medium" : "text-sm font-semibold"
                  }`}> 
                  {post.author.name} </p>
                  
                  <p className="text-xs text-neutral-500">
                    {post.author.role} </p>
                  </div>

            </div>
            {viewMode === "grid" ? (
              <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                <ArrowRight className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300 rotate-180" />
                </div>
                ) : (
                <span className="hidden sm:inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                  اقرأ المقال
                  <ArrowRight className="w-5 h-5 rotate-180" />
                  </span>
                )}
            </div>
      </div>
    </Link>
    
  </article>
  
  </>
}
