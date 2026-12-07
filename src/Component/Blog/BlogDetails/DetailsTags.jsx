import { Tags } from "lucide-react"
export default function DetailsTags({post}) {
  return <>
  <div className="mt-14 p-6 bg-[#111111] rounded-2xl border border-[#262626]">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/30">
      <Tags className=" w-5 h-5 fill-orange-500 text-black  "/>
      </div>
      <h3 className=" font-bold text-white">الوسوم</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {post.tags.map((tag) => (
          <span
            key={tag}
            className="px-4 py-2 bg-[#1a1a1a] text-neutral-400 text-sm rounded-full border border-[#262626] hover:border-orange-500/50 hover:text-orange-500 transition-colors cursor-pointer"
          >
            #{tag}
          </span>
        ))}

    </div>
  </div>
  </>
}
