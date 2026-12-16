import React, { useState, useEffect }  from 'react';
import { useNavigate, useSearchParams } from "react-router-dom";
import { Helmet } from 'react-helmet-async';


import './BlogPage.css';
import './Disclaimer.css';
import './BlogPageModern.css';
import { Link } from "react-router-dom";
import { FaArrowRight, FaLayerGroup, FaCirclePlay, FaRss } from "react-icons/fa6";
import Footer from "./Footer_page";
import { withLocalImage } from "./HomeShared";

// Import your assets - you will need to add these images to your project


// --- Data for the page (can be replaced with API data later) ---
// const tags = [
//   'Abnormal Psychology', 'Abuse', 'Academic', 'Addiction', 'Ambiverts', 'Animal Behavior', 'Announcements',
//   'Antisocial Personality Disorder', 'Anxiety', 'Autism', 'Behavior', 'Behavioural Psychology', 'Blog',
//   'Body Dysmorphia', 'Book reviews', 'Business', 'Casual', 'Cognitive Psychology', 'Community Submission',
//   'Creativity', 'Depression', 'Dreams', 'Counselling Psychology', 'Entrepreneurship', 'Eating Disorder', 'Family',
//   'Entertainment', 'Extroversion', 'Featured', 'Food', 'Friends', 'Friendships', 'Funny', 'Grief', 'Happiness',
//   'Interviews-Team', 'Intelligence', 'Interviews', 'Interesting Facts'
// ];


  // IMPORTANT: Replace placeholder icon paths with your actual icon image files.
  // These should ideally be white icons, possibly within a light circle as suggested by the image.
 
  

// const blogPosts = [
//   {
//     id: 1,
//     image: postImage1,
//     title: 'How Relationships Reveal Our True Selves',
//     excerpt: 'Ever wondered who’s behind the stories and advice here at Psych2Go? Meet our amazing team of writers! They’re the ones who dive deep into topics...',
//     author: 'Kelly',
//     date: 'October 29, 2024'
//   },
//   {
//     id: 2,
//     image: postImage2,
//     title: 'Navigating Love with Different Attachment Styles',
//     excerpt: 'Ever wondered who’s behind the stories and advice here at Psych2Go? Meet our amazing team of writers! They’re the ones who dive deep into topics...',
//     author: 'Kelly',
//     date: 'October 29, 2024'
//   },
//   {
//     id: 3,
//     image: postImage2, // Using same image for demo
//     title: 'The Psychology of First Impressions',
//     excerpt: 'Ever wondered who’s behind the stories and advice here at Psych2Go? Meet our amazing team of writers! They’re the ones who dive deep into topics...',
//     author: 'Alex',
//     date: 'October 28, 2024'
//   },
//   {
//     id: 4,
//     image: postImage1, // Using same image for demo
//     title: 'Understanding Imposter Syndrome in the Workplace',
//     excerpt: 'Ever wondered who’s behind the stories and advice here at Psych2Go? Meet our amazing team of writers! They’re the ones who dive deep into topics...',
//     author: 'Jordan',
//     date: 'October 27, 2024'
//   },
//   {
//     id: 5,
//     image: postImage1, // Using same image for demo
//     title: 'Understanding Imposter Syndrome in the Workplace',
//     excerpt: 'Ever wondered who’s behind the stories and advice here at Psych2Go? Meet our amazing team of writers! They’re the ones who dive deep into topics...',
//     author: 'Jordan',
//     date: 'October 27, 2024'
//   },
//   {
//     id: 6,
//     image: postImage2, // Using same image for demo
//     title: 'Understanding Imposter Syndrome in the Workplace',
//     excerpt: 'Ever wondered who’s behind the stories and advice here at Psych2Go? Meet our amazing team of writers! They’re the ones who dive deep into topics...',
//     author: 'Jordan',
//     date: 'October 27, 2024'
//   }
// ];



// --- Sub-component for a single blog post card ---
const BlogPostCard = ({ post }) => {

  const getSafeImageUrl = (imagePath) => {
    if (!imagePath || imagePath === "null") return "https://via.placeholder.com/400x300?text=No+Image";
  
    // 1. If the URL is already broken (contains two https), try to extract the second one
    if (imagePath.includes("https://") && imagePath.lastIndexOf("https://") > 0) {
      return imagePath.substring(imagePath.lastIndexOf("https://"));
    }
  
    // 2. If it's already a full URL, return as is
    if (imagePath.startsWith("http")) return imagePath;

    // 2b. Images bundled with the site (e.g. /static/media/...) or data URLs
    if (imagePath.startsWith("/static/") || imagePath.startsWith("data:")) return imagePath;
  
    // 3. Otherwise, it's an old local relative path
    const API_URL = window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : "https://euphoria-backend-oii0.onrender.com";
  
    return `${API_URL}/${imagePath}`;
  };
  const navigate = useNavigate();

  const handleReadMore = () => {
    if (!post.slug) return;
    navigate(`/blogs/${post.slug}`);
  };

  return (
    <div className="post-card bp-card">
      <div
        className="post-card-image-wrapper"
        style={{ "--bp-img": `url("${getSafeImageUrl(post.image)}")` }}
      >
        {post.category && <span className="bp-card__pill">{post.category}</span>}
        <img
          src={getSafeImageUrl(post.image)}
          alt={post.title || "Blog image"}
          title={post.title || "MindWork360 Blog"}
          className="post-card-image"
        />
      </div>

      <div className="post-card-content">
        <h3 className="post-card-title">
          {post.title || "Untitled Blog"}
        </h3>

        <p
          className="post-card-excerpt"
          dangerouslySetInnerHTML={{
            __html: post.excerpt || ""
          }}
        />

        <div className="post-card-meta">
        <a
          href="/blog"
          className="read-more-link"
          onClick={(e) => {
            e.preventDefault();
            handleReadMore();
          }}
        >
          Read More <FaArrowRight className="bp-card__arrow" aria-hidden="true" />
        </a>

          <span className="post-card-author-date">
            Admin &nbsp;·&nbsp;
            {post.created_at
              ? new Date(post.created_at).toLocaleDateString()
              : post.date || ""}
          </span>
        </div>
      </div>
    </div>
  );
};
// --- Main Blog Page Component ---
const BlogPage = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [tags, setTags] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleExploreMore = () => setShowPopup(true);
  const handleClosePopup = () => setShowPopup(false);
  
  // Detect if mobile/tablet
  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth <= 992);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  // Show all tags for desktop, limited for mobile
  const visibleTags = isMobile ? tags.slice(0, 10) : tags;



  useEffect(() => {
    const API_URL =
    window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : "https://euphoria-backend-oii0.onrender.com";
      
    fetch(`${API_URL}/api/blog-categories`)
      .then(res => res.json())
      .then(data => {
        setTags(["All", ...data]); 
      })
      .catch(err => console.log(err));
  
      fetch(`${API_URL}/api/blogs_listing?status=approved`)
      .then(async (res) => {
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`HTTP ${res.status}: ${txt}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("API /api/blogs returned:", data);
        // common API shapes:
        // 1) data = [ {...}, ... ]
        // 2) data = { success: true, data: [ ... ] }
        // 3) data = { rows: [ ... ] }
        if (Array.isArray(data)) {
          setBlogPosts(data);
        } else if (data && Array.isArray(data.data)) {
          setBlogPosts(data.data);
        } else if (data && Array.isArray(data.rows)) {
          setBlogPosts(data.rows);
        } else {
          // fallback: empty array
          console.warn("Unexpected /api/blogs response shape — using empty array");
          setBlogPosts([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load blogs:", err);
        setBlogPosts([]); // keep UI safe
        setLoading(false);
      });
  }, []);


  const [visibleCount, setVisibleCount] = useState(6);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const handleCategoryClick = (category) => {
    // ALL
    if (category === "All") {
      setSelectedCategory(null);
      navigate("/blogs"); // clear query param
      return;
    }
  
    setSelectedCategory(category);
    navigate(`/blogs?category=${encodeURIComponent(category)}`);
  };
  const filteredPosts = selectedCategory
  ? blogPosts.filter(
      post =>
        String(post.category).trim() === String(selectedCategory).trim()
    )
  : blogPosts;
  const [searchParams] = useSearchParams();
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
  
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    } else {
      setSelectedCategory(null);
    }
  }, [searchParams]);
  
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    setSelectedCategory(categoryFromUrl || null);
    setVisibleCount(6);
  }, [searchParams]);








  return (
    <div className="blog-page-container bp-page">
      <Helmet>
        <title>MindWork360 Blog | Mental Health & Psychology Articles</title>
        <meta name="description" content="Explore the MindWork360 blog for expert insights on mental health, psychology, relationships, personal growth, and emotional well-being." />
        <link rel="canonical" href="https://mindwork360.com/blogs" />
      </Helmet>

      <main className="blog-content">
        <h1 className="seo-only">Blogs | Psychology & Mental Health Articles | MindWork360</h1>
        <h2 className="seo-only">Psychology & Mental Health Articles — MindWork360 Blog</h2>
        <header className="blog-header bp-hero">
          <div className="bp-hero__inner">
            <p className="blog-subtitle">Blogs</p>
            <h1 className="blog-main-title mw-exact-case">A Community To Learn, Heal and <em>Grow</em></h1>
            <p className="bp-hero__lead">
              Articles on psychology, mental health, relationships and personal growth,
              written to help you understand yourself and the people around you.
            </p>
          </div>
        </header>

        {/* ✅ TAGS SECTION */}
        <section className="tags-section-wrapper bp-filter">
          <div className="bp-filter__label">
            <span className="bp-filter__icon"><FaLayerGroup aria-hidden="true" /></span>
            <span>Browse by topic</span>
          </div>
          <div className="tags-container">
            {(tags.length > 0 ? visibleTags : []).map((tag, index) => (
             <button
             key={index}
             className={`tag-button ${
               (selectedCategory === null && tag === "All") ||
               selectedCategory === tag
                 ? "tag-button--active"
                 : ""
             }`}
             onClick={() => handleCategoryClick(tag)}
           >
             {tag}
           </button>
            ))}
          </div>

          {isMobile && (
            <button className="explore-more-btn" onClick={handleExploreMore}>
              Explore More
            </button>
          )}

          {showPopup && (
            <div className="tags-popup">
              <div className="popup-header">
                <h4>Select Category</h4>
                <button className="popup-close-btn" onClick={handleClosePopup}>×</button>
              </div>
              <div className="popup-tags-container">
                {tags.map((tag, index) => (
                 <button
                 key={index}
                 className={`tag-button ${
                   (selectedCategory === null && tag === "All") ||
                   selectedCategory === tag
                     ? "tag-button--active"
                     : ""
                 }`}
                 onClick={() => {
                   handleCategoryClick(tag);
                   handleClosePopup();
                 }}
               >
                 {tag}
               </button>
                ))}
              </div>
            </div>
          )}
        </section>


        {loading ? (
          <p style={{ fontSize: "18px", color: "#777", textAlign: "center", margin: "40px 0", minHeight: "25vh" }}>
            Loading...
          </p>
        ) : filteredPosts.length === 0 ? (
          <p style={{ fontSize: "18px", color: "#777", textAlign: "center", margin: "40px 0", minHeight: "25vh" }}>
            No blogs available for this category.
          </p>
        ) : (
        <section className={`posts-grid bp-grid${selectedCategory === null ? " bp-grid--all" : ""}`}>
          {(Array.isArray(filteredPosts) ? filteredPosts : []).slice(0, visibleCount).map((post, i) => (
            <BlogPostCard key={post.id} post={withLocalImage(post)} />
          ))}
        </section>
        )}

        {filteredPosts.length > visibleCount && (
          <div className="load-more-wrapper">
            <button
              className="load-more-blogs-btn"
              onClick={() => setVisibleCount(c => c + 6)}
            >
              Load More
            </button>
          </div>
        )}
         {/* --- FOOTER SECTION --- */}
                      {/* <footer className="euphoria-footer">
                      <div
                        className="euphoria-footer-wave-bg"
                        style={{ backgroundImage: `url(${footerWaveImage})` }}
                      >
                        <div className="euphoria-footer-content">
                          <div className="euphoria-footer-logo">
                            Euphoria
                          </div>
                
                          <div className="euphoria-nav-and-socials-container">
                            <nav className="euphoria-footer-nav">
                              {navLinks.map((link) => (
                                <a
                                  key={link.name}
                                  href={link.path}
                                  style={{ marginLeft: link.marginLeft }}
                                >
                                  {link.name}
                                </a>
                              ))}
                            </nav>
                
                            <div className="euphoria-footer-socials">
                              {socialLinks.map((social) => (
                                <a key={social.name} href={social.path} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                                  <img src={social.icon} alt={social.name} title={social.name} />
                                </a>
                              ))}
                            </div>
                            </div>
                        </div>
                      </div>
                      
                    </footer> */}
                    <section className="bp-cta">
                      <div className="bp-cta__text">
                        <span className="bp-cta__eyebrow">Keep exploring</span>
                        <h2 className="bp-cta__title mw-exact-case">Prefer to <em>Watch</em> or Catch Up on the Latest Research?</h2>
                        <p>Explore our video lessons, or browse the latest mental health research and news.</p>
                      </div>
                      <div className="bp-cta__actions">
                        <Link to="/videolessons" className="bp-btn bp-btn--gold">
                          <FaCirclePlay aria-hidden="true" /> Video Lessons
                        </Link>
                        <Link to="/rss_feeds" className="bp-btn bp-btn--light">
                          <FaRss aria-hidden="true" /> News &amp; Updates
                        </Link>
                      </div>
                    </section>
                    <div className="disclaimer-section">
                      <h2 className="disclaimer-heading">Disclaimer</h2>
                      <p className="disclaimer-text">
                        MindWork360 is a community and educational platform and does not provide medical advice,
                        diagnosis, or emergency services. If you're in immediate danger or think you may harm
                        yourself or someone else, please contact your local mental health emergency number right
                        now or reach out to a crisis hotline in your country of residence. You can find such
                        resources on our website at <a href="https://www.mindwork360.com" target="_blank" rel="noopener noreferrer">www.mindwork360.com</a>
                      </p>
                    </div>
                    <Footer />
      </main>
    </div>
  );
};

export default BlogPage;