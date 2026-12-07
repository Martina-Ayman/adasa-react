import "./Hero.css";
import { Link } from 'react-router';
import { ArrowRight , CircleExclamationPoint , Newspaper ,Users ,FolderOpen ,PenTool } from 'lucide-react'

export default function Hero() {
  return <>
  <section className=" relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0a]">
    <div className=" absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
    <div className=" absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl blob"></div>
    <div className=" absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl blob"></div>
    <div className=" absolute top-1/2 left-1/2 translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl"></div>
    <div className=" relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
            <div className="section-lab inline-flex items-center gap-2 mb-8">
                <span className=" relative flex h-2 w-2">
                    <span className=" animate-ping absolute inline-flex h-full w-full bg-orange-500 opacity-75 rounded-full"></span>
                    <span className=" relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span className="text-sm font-medium text-neutral-300">مرحباً بك في عدسة</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                اكتشف <span className="grandient-text">فن</span>
            <br />
            التصوير الفوتوغرافي
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
            <div className=" flex flex-col sm:flex-row justify-center gap-4 mb-16">
                <Link to="/blog" className="btn-hero-primary inline-flex items-center justify-center gap-2 group">
                <span>استكشف المقالات</span>
                <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform rotate-180"/>
                </Link>
                <Link to="/about" className="btn-hero-secondary inline-flex items-center justify-center gap-2 group">
                <CircleExclamationPoint className="w-5 h-5"/>
                <span>اعرف المزيد</span>
                </Link>
            </div>
            <div className=" grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                <div className="glass-card text-center p-4 hover:scale-105 transition-transform duration-300" 
                style={{animationDelay: "0ms"}}>
                    <Newspaper className="block w-7 h-7 mx-auto text-orange-500 mb-1" />
                    <p className="text-2xl font-bold grandient-text">+50</p>
                    <p className="text-neutral-500 text-sm">مقالة</p>
                </div>
                <div className="glass-card text-center p-4 hover:scale-105 transition-transform duration-300" 
                style={{animationDelay: "100ms"}}>
                    <Users className="block w-7 h-7 mx-auto text-orange-500 fill-orange-500 mb-1" />
                    <p className="text-2xl font-bold grandient-text">+10ألف</p>
                    <p className="text-neutral-500 text-sm">قارئ</p>
                </div>
                <div className="glass-card text-center p-4 hover:scale-105 transition-transform duration-300" 
                style={{animationDelay: "200ms"}}>
                    <FolderOpen className="block w-7 h-7 mx-auto text-orange-500  mb-1" />
                    <p className="text-2xl font-bold grandient-text">4</p>
                    <p className="text-neutral-500 text-sm">تصنيفات</p>
                </div>
                <div className="glass-card text-center p-4 hover:scale-105 transition-transform duration-300" 
                style={{animationDelay: "300ms"}}>
                    <PenTool className="block w-7 h-7 mx-auto text-orange-500  rotate-265  mb-1" />
                    <p className="text-2xl font-bold grandient-text">6</p>
                    <p className="text-neutral-500 text-sm">كاتب</p>
                </div>
            </div>
        </div>
    </div>
  </section>
  </>
}
