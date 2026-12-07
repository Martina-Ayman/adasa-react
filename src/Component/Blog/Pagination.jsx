import { ChevronLeft,ChevronRight } from "lucide-react"

export default function Pagination({ currentPage,
  totalPages,
  setCurrentPage}) {
  return <>
  <div className="flex justify-center items-center gap-2 mt-12">
    <button 
    disabled={currentPage === 1} 
    onClick={()=> setCurrentPage(currentPage - 1)}
    className="p-3 rounded-xl border transition-all duration-300 bg-[#161616] 
    border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a] disabled:bg-[#0a0a0a] disabled:text-neutral-600 disabled:cursor-not-allowed">
      <ChevronLeft className="w-5 h-5 rotate-180"/>
    </button>
    <div className="flex items-center gap-1">
      {Array.from({length:totalPages} , (_, index) => {
        const page = index + 1;
        return (
          <button key={page} onClick={()=> setCurrentPage(page)} className={`min-w-[44px] h-11 rounded-xl text-sm font-medium transition-all duration-300 ${
        currentPage === page 
        ?"bg-linear-to-r from-orange-500 to-orange-600 text-white"
        :"bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"}`}> {page}</button>
        )
      })}
    </div>
    <button 
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage(currentPage + 1)}
    className="p-3 rounded-xl border transition-all duration-300 bg-[#161616] 
    border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a] 
    disabled:bg-[#0a0a0a] disabled:text-neutral-600 disabled:cursor-not-allowed">
      <ChevronRight className="w-5 h-5 rotate-180"/>
    </button>
  </div>
  <p className="text-center text-neutral-500 mt-4 text-sm">
    صفحة {currentPage} من {totalPages}  </p>
  </>
  
}

