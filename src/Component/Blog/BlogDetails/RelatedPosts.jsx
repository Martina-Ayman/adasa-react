import data from '../../../data/posts.json'
import {Images,ArrowLeft} from "lucide-react"
import { Link } from 'react-router';
export default function RelatedPosts({post}) {
  const relatedPosts = data.posts.filter(
    (item) =>
      item.category === post.category &&
    item.id !== post.id
  )
  .slice(0 , 3);
  
  return <>
  <div className='mt-20 pt-12 border-t border-[#262626]'>
    <div className='flex items-center justify-between mb-10'>
      <div className='flex items-center gap-4'>
        <span className='w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center border border-orange-500/30'>
        <Images className='w-6 h-6 text-orange-500 text-xl'/>
        </span>
        <div>
          <h2 className='text-2xl font-bold text-white'>مقالات قد تعجبك</h2>
          <p className='text-neutral-500 text-sm'>استكشف المزيد من المحتوى المميز</p>
        </div>
      </div>
      <Link to="/blog" className=' hidden sm:flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors group'>
      عرض الكل
      <ArrowLeft className='w-4 h-4 group-hover:-translate-x-1 transition-transform'/>
      </Link>
    </div>
    <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
      {relatedPosts.map((item) => (
        <Link
        key={item.id}
        to={`/blog/${item.slug}`} 
        className='group relative bg-[#111111] rounded-2xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500'>
          <div className=' relative h-48 overflow-hidden'>
            <img src={item.image} alt={item.title} 
            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700' />
            <div className=' absolute inset-0 bg-linear-to-t from-[#111111] to-transparent'></div>
            <span className='absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full'>{item.category}</span>
          </div>
          <div className='p-5'>
            <h3 className='font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-3'>
              {item.title}
            </h3>
            <div className='flex items-center justify-between text-sm text-neutral-500'>
              <span className='flex items-center gap-2'>
                <img src={item.author.avatar} alt={item.author.name}  
                className='w-6 h-6 rounded-full'
                />
                {item.author.name}
              </span>
              <span>{item.readTime}</span>
            </div>
          </div>
        </Link>
      )
      
      )}
    </div>
  </div>
  </>
}
