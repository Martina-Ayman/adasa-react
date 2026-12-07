import {Link} from "react-router"
import {House,Newspaper} from "lucide-react"

export default function NotFoundActions() {
  return <>
  <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
    <Link to="/" className="btn-hero-primary inline-flex items-center justify-center gap-2">
    <House className="w-5 h-5"/>
    الذهاب للرئيسية
    </Link>
    <Link to="/blog" className="btn-hero-secondary inline-flex items-center justify-center gap-2">
    <Newspaper className="w-5 h-5"/>
    تصفح المقالات
    </Link>
  </div>
  </>
}
