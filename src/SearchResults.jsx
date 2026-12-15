import { useEffect, useState } from "react";
import {  useNavigate, useSearchParams } from "react-router-dom";
import { Helmet } from 'react-helmet-async';
import axios from "axios";
import Modal from "react-modal";
import "./SearchResults.css";
import "./BlogPage.css";
import "./SearchResultsModern.css";
import { FaMagnifyingGlass, FaCirclePlay, FaRegNewspaper, FaPlay, FaArrowRight } from "react-icons/fa6";
import Footer from "./Footer_page";

Modal.setAppElement("#root");

const BlogPostCard = ({ post }) => {
  const navigate = useNavigate();
  const handleReadMore = () => {
    if (!post.slug) return;
    navigate(`/blogs/${post.slug}`);
  };
  const getSafeImageUrl = (imagePath) => {
    if (!imagePath || imagePath === "null") return "https://via.placeholder.com/400x250";

    // If the URL is already broken (contains two https), try to extract the second one
    if (imagePath.includes("https://") && imagePath.lastIndexOf("https://") > 0) {
      return imagePath.substring(imagePath.lastIndexOf("https://"));
    }

    // If it's already a full URL, return as is
    if (imagePath.startsWith("http")) return imagePath;

    // Otherwise, it's an old local relative path
    const API_URL =
      window.location.hostname === "localhost"
        ? "http://localhost:3000"
        : "https://euphoria-backend-oii0.onrender.com";

    return `${API_URL}/${imagePath.replace(/\\/g, '/')}`;
  };

  const imageUrl = getSafeImageUrl(post.banner_image);

  return (
    <div className="post-card1">
      <div className="post-card1-image-wrapper">
        <img src={imageUrl} alt={post.blog_title} title={post.blog_title} className="post-card1-image" />
      </div>
      <div className="post-card1-content">
        <h3 className="post-card1-title">{post.blog_title}</h3>
        <p
          className="post-card1-excerpt"
          dangerouslySetInnerHTML={{ __html: post.blog_content1_text?.substring(0, 120) + "..." }}
        />
        <div className="post-card1-meta">
          <a href="/blogs" className="read-more1-link" onClick={(e) => { e.preventDefault(); handleReadMore(); }}>
            Read More <FaArrowRight className="sr-card__arrow" aria-hidden="true" />
          </a>
          <span className="post-card1-author-date">
           {new Date(post.created_at || Date.now()).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function SearchResults() {
  
  const [searchParams] = useSearchParams();

  const query = searchParams.get("query") || "";
  const typeParam = searchParams.get("type"); 
  const srcParam = searchParams.get("src"); // New param to check if it's a category
  const isCategory = srcParam === "category";

  const [loading, setLoading] = useState(false);
  const [videos, setVideos] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [activeTab, setActiveTab] = useState("videos");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {

  
    const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";
    if (!query) return;
    setLoading(true);
    axios.get(`${API_URL}/api/search-all?q=${query}`)
      .then((res) => {
        // Backend merges several YouTube caches, so the same video can appear more than once
        const vids = (res.data.videos || []).filter(
          (v, i, arr) => arr.findIndex(x => (x.id?.videoId || x.id) === (v.id?.videoId || v.id)) === i
        );
        // only approved posts are public
        const blgs = (res.data.blogs || []).filter((b) => !b.status || b.status === "approved");
        
        setVideos(vids);
        setBlogs(blgs);
        setLoading(false);
        setCurrentPage(1);

        // --- AUTO-DETECT TAB LOGIC ---
        // 1. If we have videos but no blogs, show videos
        if (vids.length > 0 && blgs.length === 0) {
          setActiveTab("videos");
        } 
        // 2. If we have blogs but no videos, show blogs
        else if (blgs.length > 0 && vids.length === 0) {
          setActiveTab("blogs");
        } 
        // 3. If both or neither have data, check if URL forced a type
        else if (typeParam) {
          setActiveTab(typeParam === "blog" ? "blogs" : "videos");
        }
        // 4. Default fallback
        else {
          setActiveTab("videos");
        }
      })
      .catch(() => setLoading(false));
  
}, [query, typeParam]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [query, typeParam]);
  
  const currentData = activeTab === "videos" ? videos : blogs;
  const totalPages = Math.ceil(currentData.length / itemsPerPage);
  const paginatedData = currentData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getPageNumbers = () => {
    const maxVisiblePages = 10;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    if (endPage - startPage + 1 < maxVisiblePages) startPage = Math.max(1, endPage - maxVisiblePages + 1);
    const pages = [];
    for (let i = startPage; i <= endPage; i++) pages.push(i);
    return pages;
  };

  const formatDuration = (iso) => {
    if (!iso) return "";
    let m = iso.match(/(\d+)M/)?.[1] || 0;
    let s = iso.match(/(\d+)S/)?.[1] || 0;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <>
      <Helmet>
        <title>{query ? `${query} | Search Results | MindWork360` : 'Search Results | MindWork360'}</title>
        <meta name="description" content={query ? `Search results for "${query}" on MindWork360 — mental health blogs, videos, and resources.` : 'Search MindWork360 for mental health articles, videos, and resources.'} />
      </Helmet>
      <div className="blog-page-container_s sr-page">
        <main className="blog-content_s">
        <h1 className="seo-only">Search Results | MindWork360</h1>
        <h2 className="seo-only">Find Mental Health Blogs, Videos & Resources</h2>
          <header className="blog-header_s sr-hero">
            <span className="sr-hero__icon" aria-hidden="true"><FaMagnifyingGlass /></span>
            {/* --- DYNAMIC HEADER LABELS --- */}
            <p className="blog-subtitle_s">
              {isCategory ? "Categories" : "Search Results"}
            </p>
            <h1 className="blog-main-title_s">
              {isCategory ? "Category: " : "Results for: "} &ldquo;<em>{query}</em>&rdquo;
            </h1>
            <p className="sr-hero__lead">
              {isCategory
                ? "Videos and articles from MindWork360 in this category."
                : "Videos and articles from MindWork360 that match your search."}
            </p>
          </header>

          <div className="search-tabs-container sr-tabs">
            <button
              className={`search-tab ${activeTab === "videos" ? "active" : ""}`}
              onClick={() => { setActiveTab("videos"); setCurrentPage(1); }}
            >
              <FaCirclePlay className="sr-tab__icon" aria-hidden="true" />
              Videos <span className="sr-tab__count">({videos.length})</span>
            </button>
            <button
              className={`search-tab ${activeTab === "blogs" ? "active" : ""}`}
              onClick={() => { setActiveTab("blogs"); setCurrentPage(1); }}
            >
              <FaRegNewspaper className="sr-tab__icon" aria-hidden="true" />
              Blogs <span className="sr-tab__count">({blogs.length})</span>
            </button>
          </div>

          {loading ? (
            <div className="skeleton">Loading...</div>
          ) : (
            <>
              {activeTab === "videos" ? (
                <div className="video-grid_s">
                  {paginatedData.map((video) => (
                    <div className="video-card_s" key={video.id} onClick={() => setSelectedVideo(video.id)} 
                    >
                      <div className="thumbnail-wrapper_s">
                        <img src={video.snippet?.thumbnails?.medium?.url} alt={video.snippet?.title} title={video.snippet?.title} />
                        <span className="sr-play" aria-hidden="true"><FaPlay /></span>
                        <span className="duration-tag_s">{formatDuration(video.contentDetails?.duration)}</span>
                      </div>
                      <h4>{video.snippet?.title}</h4>
                    </div>
                  ))}
                  {videos.length === 0 && <p className="no-results-msg">No videos found for this category.</p>}
                </div>
              ) : (
                <section className="posts-grid1">
                  {paginatedData.map(blog => (
                    <BlogPostCard key={blog.id} post={blog} />
                  ))}
                  {blogs.length === 0 && <p className="no-results-msg">No blogs found for this category.</p>}
                </section>
              )}

              {totalPages > 1 && (
                <div className="pagination_s">
                  <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
                  {getPageNumbers().map(num => (
                    <button key={num} className={currentPage === num ? "active-page" : ""} onClick={() => setCurrentPage(num)}>
                      {num}
                    </button>
                  ))}
                  <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
                </div>
              )}
            </>
          )}
        </main>

        <Footer />

        <Modal isOpen={!!selectedVideo} onRequestClose={() => setSelectedVideo(null)} className="video-modal" overlayClassName="video-overlay">
          {selectedVideo && (
            <div className="modal-player-wrapper">
               <button className="close-btn" onClick={() => setSelectedVideo(null)}>✖</button>
               <iframe title="YT" src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`} frameBorder="0" allowFullScreen />
            </div>
          )}
        </Modal>
      </div>
    </>
  );
}