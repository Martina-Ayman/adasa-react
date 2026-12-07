import NotFoundActions from "./NotFoundActions";
import NotFoundLinks from "./NotFoundLinks";
import {FaceSlightlyFrowning} from "lucide-react"


export default function NotFoundHero() {
  return <>
  <main className="grow pt-20">
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center flex-col relative overflow-hidden bg-[#0a0a0a]">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
    <div className="absolute inset-0 opacity-40"></div>

    <div className="relative text-center px-4 max-w-lg mx-auto">
        <div className="relative mb-6">
            <h1 className="text-[140px] md:text-[180px] font-black text-transparent bg-clip-text bg-linear-to-r from-orange-500 via-yellow-500 to-orange-500 leading-none select-none">
                404
            </h1>
            <div className="absolute inset-0 text-[140px] md:text-[180px] font-black text-orange-500/20 blur-2xl leading-none select-none pointer-events-none">
                404
            </div>
        </div>
        <div className=" relative w-28 h-28 mx-auto mb-8">
            <div className="absolute inset-0 bg-linear-to-br from-orange-500/20 to-yellow-500/20 rounded-full border border-orange-500/30"></div>
            <div className="flex items-center justify-center absolute inset-0">
                <FaceSlightlyFrowning className="w-14 h-14 text-orange-500" 
                strokeWidth={1.5}/>
            </div>
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-orange-500 rounded-lg rotate-12 animate-bounce"></div>
            <div className="absolute -bottom-1 -left-3 w-4 h-4 bg-yellow-500 rounded-full animate-pulse"></div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            عفواً! الصفحة غير موجودة
        </h2>
        <p className="text-neutral-400 mb-8 text-lg">
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        <NotFoundActions />
        <NotFoundLinks />

    </div>
</div>
  </main>
  
  
  






  </>
}
