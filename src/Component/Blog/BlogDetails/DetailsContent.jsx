
import ReactMarkdown from "react-markdown";
import { Camera } from "lucide-react";

export default function DetailsContent({ post }) {
  return (
    <>
      <div className="order-2 lg:order-1">
        <div className="p-6 bg-linear-to-r from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20 mb-10">
          <p className="text-lg text-neutral-200 leading-relaxed italic">
            {post.excerpt}
          </p>
        </div>

        <div className="prose-custom">
          <ReactMarkdown
            components={{
              p: ({ children }) => (
                <p className="text-neutral-300 leading-relaxed mb-6 text-lg">
                  {children}
                </p>
              ),

              h2: ({ children }) => {
                const title = String(children);
                const id = title.trim().replace(/\s+/g, "-");

                return (
                  <h2
                    id={id}
                    className="text-2xl md:text-3xl font-bold text-white mt-14 mb-6 flex items-center gap-4 scroll-mt-24"
                  >
                    <span className="flex items-center justify-center w-10 h-10 bg-orange-500/10 rounded-xl border border-orange-500/30">
                      <Camera className="w-8 h-8 fill-orange-500 stroke-orange-500 [&>circle]:fill-[#1a0d05] [&>circle]:stroke-[#1a0d05] [&>circle]:[transform-origin:center]" />
                    </span>

                    {children}
                  </h2>
                );
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </div>
    </>
  );
}
