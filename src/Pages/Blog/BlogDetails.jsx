import { useParams } from "react-router";
import data from '../../data/posts.json';
import DetailsHero from "../../Component/Blog/BlogDetails/DetailsHero";
import DetailsContent from "../../Component/Blog/BlogDetails/DetailsContent";
import DetailsTags from "../../Component/Blog/BlogDetails/DetailsTags";
import DetailsShare from "../../Component/Blog/BlogDetails/DetailsShare";
import DetailsAuthor from "../../Component/Blog/BlogDetails/DetailsAuthor";
import DetailsSidebar from "../../Component/Blog/BlogDetails/DetailsSidebar";
import RelatedPosts from "../../Component/Blog/BlogDetails/RelatedPosts";
export default function BlogDetails() {
    const {slug} = useParams()
    const post = data.posts.find((post) => post.slug === slug);
    if(!post){
        return <h1>المقال غير موجود</h1>;
    }
  return <>
  <main className=" grow pt-20">
    <article className="bg-[#0a0a0a] min-h-screen text-white">
        <DetailsHero post={post}/>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
        <div>
          <DetailsContent post={post} />
          <DetailsTags post={post}/>
          <DetailsShare post={post} />
          <DetailsAuthor post={post}/>
        </div>

        <DetailsSidebar post={post}/>
      </div>
      <RelatedPosts post={post}/>
    </div>
    


    </article>


  </main>
  
  
  </>
}
