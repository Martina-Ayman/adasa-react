
import { useState, useRef } from "react";
import { useSearchParams } from "react-router";
import data from "../../data/posts.json";
import BlogFilters from "../../Component/Blog/BlogFilters";
import BlogHeader from "../../Component/Blog/BlogHeader";
import BlogPosts from "../../Component/Blog/BlogPosts";
import BlogToolbar from "../../Component/Blog/BlogToolbar";
import Pagination from "../../Component/Blog/Pagination";

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "الكل";

  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const postsRef = useRef(null);

  const scrollToPosts = () => {
    postsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const filteredPosts = data.posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "الكل" ||
      post.category === selectedCategory;

    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const resetFilters = () => {
    setSearchParams({});
    setSearchQuery("");
    setCurrentPage(1);
  };

  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;

  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  const handleCategoryChange = (category) => {
    if (category === "الكل") {
      setSearchParams({});
    } else {
      setSearchParams({ category: category });
    }

    setCurrentPage(1);
    scrollToPosts();
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    scrollToPosts();
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-20">
      <BlogHeader />

      <BlogFilters
        selectedCategory={selectedCategory}
        setSelectedCategory={handleCategoryChange}
        searchQuery={searchQuery}
        setSearchQuery={handleSearchChange}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <BlogToolbar
          viewMode={viewMode}
          setViewMode={setViewMode}
          totalPosts={filteredPosts.length}
          resetFilters={resetFilters}
          hasFilters={
            selectedCategory !== "الكل" ||
            searchQuery.trim() !== ""
          }
        />

        <div ref={postsRef} className="scroll-mt-40">
          <BlogPosts
            posts={currentPosts}
            viewMode={viewMode}
            resetFilters={resetFilters}
          />
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={handlePageChange}
          />
        )}
      </div>
    </main>
  );
}
