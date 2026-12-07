import { Link } from "react-router"

export default function NotFoundLinks() {
  return <>
  <div className="pt-8 border-t border-[#262626]">
    <p className="text-sm text-neutral-500 mb-4">قد تجد هذه مفيدة:</p>
    <div className="flex flex-wrap justify-center gap-4 text-sm">
      <Link to="/blog" className="text-orange-500 hover:text-orange-400 hover:underline font-medium">
      المدونة
      </Link>
      <span className="text-neutral-600">•</span>
      <Link to="/about" className="text-orange-500 hover:text-orange-400 hover:underline font-medium">
      من نحن
      </Link>
      <span className="text-neutral-600">•</span>
      <Link to="/privacy" className="text-orange-500 hover:text-orange-400 hover:underline font-medium">
      الخصوصية
      </Link>

    </div>
  </div>
  </>
}
