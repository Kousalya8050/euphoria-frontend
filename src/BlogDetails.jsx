import { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';
import { getBlogBySlug } from "./blogService";
import "./BlogDetails.css";
import "./BlogDetailsModern.css";
import { FaChevronRight, FaRegCalendar, FaFeather, FaListUl, FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import Footer from "./Footer_page";

const BlogDetails = () => {
  const [tocOpen, setTocOpen] = useState(false);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  // --- HELPER: Resolve Image URLs Safely ---
  const getSafeUrl = (path) => {
    if (!path || path === "null") return "";

    // 1. Fix Double URL if backend sent a "Frankenstein" link
    if (path.includes("https://") && path.lastIndexOf("https://") > 0) {
      return path.substring(path.lastIndexOf("https://"));
    }

    // 2. If it's already a Cloud URL, return it
    if (path.startsWith("http")) return path;

    // 3. If it's an old local relative path, add backend prefix
    const API_URL = window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : "https://euphoria-backend-oii0.onrender.com";
      
    return `${API_URL}/${path}`;
  };


  useEffect(() => {
    getBlogBySlug(slug).then(setBlog).catch(console.error);
  }, [slug]);

  useEffect(() => {
    const API_URL = window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : "https://euphoria-backend-oii0.onrender.com";
    fetch(`${API_URL}/api/blog-categories`)
      .then((res) => res.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  // Tidy the pasted (Google Docs) HTML of all five content blocks together:
  // drop stray <br>s and empty paragraphs that made the spacing uneven, and remove
  // paragraphs/headings repeated across blocks. Spacing itself comes from CSS.
  const sections = useMemo(() => {
    if (!blog) return ["", "", "", "", ""];
    const seen = new Set();
    const norm = (s) => s.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
    return [1, 2, 3, 4, 5].map((i) => {
      const html = blog[`blog_content${i}`];
      if (!html) return "";
      const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
      const root = doc.body.firstElementChild;
      // unwrap Google Docs' <b id="docs-internal-guid-..."> wrapper
      root.querySelectorAll('b[id^="docs-internal-guid"]').forEach((b) => b.replaceWith(...b.childNodes));
      const isBlank = (el) => !el.querySelector("img, iframe, video") && !norm(el.textContent);
      // line breaks between blocks, and empty paragraphs / divs
      root.querySelectorAll("br").forEach((br) => {
        if (!br.closest("p, li, h1, h2, h3, h4, h5, h6, td")) br.remove();
      });
      root.querySelectorAll("p, div, span, h2, h3, h4").forEach((el) => {
        if (el.isConnected && isBlank(el)) el.remove();
      });
      // trailing <br> inside a paragraph adds an extra blank line
      root.querySelectorAll("p, li").forEach((el) => {
        while (el.lastChild && (el.lastChild.nodeName === "BR" || (el.lastChild.nodeType === 3 && !el.lastChild.textContent.trim()))) el.lastChild.remove();
      });
      // repeated paragraphs / headings (exact same text already shown above)
      root.querySelectorAll("p, h2, h3, h4, li").forEach((el) => {
        if (!el.isConnected) return;
        const t = norm(el.textContent);
        if (t.length < 25) return; // short lines ("FAQs", "Why?") can repeat legitimately
        const key = el.tagName + "|" + t;
        if (seen.has(key)) el.remove();
        else seen.add(key);
      });
      root.querySelectorAll("ul, ol").forEach((el) => {
        if (!el.querySelector("li")) el.remove();
      });
      // headings left with nothing under them (their repeated content was removed)
      const level = (el) => (/^H[1-6]$/.test(el.tagName) ? +el.tagName[1] : 0);
      [...root.querySelectorAll("h2, h3, h4")].reverse().forEach((h) => {
        const next = h.nextElementSibling;
        if (!next || (level(next) && level(next) <= level(h))) h.remove();
      });
      // a paragraph that is entirely bold and short is a question / sub-heading (e.g. FAQs)
      root.querySelectorAll("p").forEach((p) => {
        const text = norm(p.textContent);
        if (!text || text.length > 160) return;
        const runs = [...p.querySelectorAll("span, b, strong")].filter((s) => norm(s.textContent));
        const bold = (el) =>
          el.tagName === "B" || el.tagName === "STRONG" || /font-weight:\s*(bold|[6-9]00)/i.test(el.getAttribute("style") || "");
        const allBold = runs.length > 0 && runs.every((s) => bold(s) || s.closest("b, strong"));
        if (allBold || (p.firstElementChild?.matches("b, strong") && norm(p.firstElementChild.textContent) === text)) {
          p.classList.add("bd-q");
        }
      });
      return root.innerHTML;
    });
  }, [blog]);

  const headings = useMemo(() => {
    if (!blog) return [];
    const seenText = new Set();
    const result = [];

    const addHeading = (text, tag) => {
      if (!text || text.trim() === "") return;
      // Headings never contain commas, so splitting on "," is safe for fields
      // where the admin stored multiple headings as "H1, H2, H3"
      const parts = text.split(",");
      parts.forEach(part => {
        const cleanText = part.trim();
        if (cleanText && !seenText.has(cleanText.toLowerCase())) {
          seenText.add(cleanText.toLowerCase());
          result.push({
            id: cleanText.replace(/\s+/g, "-").toLowerCase().replace(/[?.,!]/g, ""),
            text: cleanText,
            tag: tag.toUpperCase(),
          });
        }
      });
    };

    // Primary: HTML content h2/h3 tags in correct document order
    const container = document.createElement("div");
    container.innerHTML = [1, 2, 3, 4, 5].map(i => blog[`blog_content${i}`] || "").join("");
    container.querySelectorAll("h2, h3").forEach(el => addHeading(el.textContent, el.tagName));

    // Secondary: database heading fields — deduplicated against HTML above.
    // Useful for supplemental entries (e.g. FAQ h3 subheadings) not tagged in HTML.
    for (let i = 1; i <= 10; i++) {
      if (blog[`h2_${i}`]) addHeading(blog[`h2_${i}`], "H2");
      if (blog[`h3_${i}`]) addHeading(blog[`h3_${i}`], "H3");
    }

    return result;
  }, [blog]);

  useEffect(() => {
    if (!blog) return;
    const content = document.getElementById("content");
    if (!content) return;
    const headingEls = content.querySelectorAll("h2, h3");
    headingEls.forEach((h) => {
      const id = h.textContent.trim().replace(/\s+/g, "-").toLowerCase().replace(/[?.,!]/g, "");
      h.setAttribute("id", id);
    });
  }, [blog]);

  if (!blog) return <div className="loading">Loading...</div>;

  // Posts waiting for review (or rejected) are not public, even with a direct link
  if (blog.status && blog.status !== "approved") {
    return (
      <div className="loading" style={{ padding: "120px 24px", textAlign: "center" }}>
        <h2>This article isn't available.</h2>
        <p>
          <a href="/blogs">Browse all articles</a>
        </p>
      </div>
    );
  }

  return (
    <div className="blog-page bd-page">
      <Helmet>
        <title>{blog.blog_title ? `${blog.blog_title} | MindWork360` : 'Blog | MindWork360'}</title>
        <meta name="description" content={blog.excerpt ? blog.excerpt.replace(/<[^>]+>/g, '').substring(0, 160) : 'Read this article on MindWork360 — mental health and psychology insights.'} />
        <link rel="canonical" href={`https://mindwork360.com/blogs/${blog.slug}`} />
      </Helmet>
      <h1 className="seo-only">{blog.blog_title ? `${blog.blog_title} | MindWork360` : 'Blog | MindWork360'}</h1>
      <h2 className="seo-only">{blog.product_category ? `${blog.product_category} — MindWork360 Blog` : 'Mental Health & Psychology — MindWork360 Blog'}</h2>
      <header className={`bd-hero${blog.banner_image ? " bd-hero--cover" : ""}`}>
        <div className="bd-hero__inner">
          <nav className="bd-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <FaChevronRight className="bd-crumbs__sep" aria-hidden="true" />
            <Link to="/blogs">Blogs</Link>
            {blog.product_category && (
              <>
                <FaChevronRight className="bd-crumbs__sep" aria-hidden="true" />
                <Link to={`/blogs?category=${encodeURIComponent(blog.product_category)}`}>{blog.product_category}</Link>
              </>
            )}
          </nav>
          <p className="category bd-pill">{blog.product_category}</p>
          <h1 className="bd-title">{blog.blog_title}</h1>
          <div className="bd-meta">
            <span className="bd-meta__item"><FaFeather aria-hidden="true" /> MindWork360 Blog</span>
            {blog.created_at && (
              <span className="bd-meta__item">
                <FaRegCalendar aria-hidden="true" />
                {new Date(blog.created_at).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
              </span>
            )}
          </div>
        </div>
      </header>

      <section className="blog-banner">
        {blog.banner_image && (
          <img
            src={getSafeUrl(blog.banner_image)}
            alt={blog.blog_title || "Blog Banner"}
            title={blog.blog_title || "MindWork360 Blog"}
            className="banner-image"
          />
        )}
      </section>

      <section className="blog-layout">
        <aside className="toc">
          <div className="toc-header" onClick={() => setTocOpen(!tocOpen)}>
            <span className="bd-toc__icon"><FaListUl aria-hidden="true" /></span>
            <h4>Table of Contents</h4>
            <span className={`arrow ${tocOpen ? "open" : ""}`}>⌄</span>
          </div>

          <div className={`toc-body ${tocOpen ? "show" : ""}`}>
            <ul>
              {headings.map((h, i) => (
                <li key={i} className={h.tag === "H3" ? "sub" : ""}>
                  <a
                    href={`#${h.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(h.id);
                      if (el) {
                        const offset = 80;
                        const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
                        window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
                        window.history.pushState(null, "", `#${h.id}`);
                      }
                      setTocOpen(false);
                    }}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
            <hr className="toc-divider" />
            <h4 className="categories-title">Categories</h4>
            <div className="categories">
              {categories.map((cat, i) => (
                <span
                  key={i}
                  className={cat === blog.product_category ? "active" : ""}
                  onClick={() => navigate(`/blogs?category=${encodeURIComponent(cat)}`)}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <article className="content">
          <div id="content">
            <div dangerouslySetInnerHTML={{ __html: sections[0] }} />
            {blog.image1 && <img src={getSafeUrl(blog.image1)} alt={blog.blog_title || "Blog image"} title={blog.blog_title || "MindWork360 Blog"} className="blog-mid-img" />}
            
            <div dangerouslySetInnerHTML={{ __html: sections[1] }} />
            <div dangerouslySetInnerHTML={{ __html: sections[2] }} />
            
            {blog.image2 && <img src={getSafeUrl(blog.image2)} alt={blog.blog_title || "Blog image"} title={blog.blog_title || "MindWork360 Blog"} className="blog-mid-img" />}
            
            <div dangerouslySetInnerHTML={{ __html: sections[3] }} />
            
            {blog.image3 && <img src={getSafeUrl(blog.image3)} alt={blog.blog_title || "Blog image"} title={blog.blog_title || "MindWork360 Blog"} className="blog-mid-img" />}
            
            <div dangerouslySetInnerHTML={{ __html: sections[4] }} />
          </div>
        </article>
      </section>

      <section className="bd-cta">
        <div className="bd-cta__text">
          <span className="bd-cta__eyebrow">Keep reading</span>
          <p className="bd-cta__title">Find your <em>next</em> read</p>
          <p className="bd-cta__lead">Explore more articles on psychology, mental health, relationships and personal growth.</p>
        </div>
        <div className="bd-cta__actions">
          {blog.product_category && (
            <Link to={`/blogs?category=${encodeURIComponent(blog.product_category)}`} className="bd-btn bd-btn--gold">
              More in {blog.product_category} <FaArrowRight aria-hidden="true" />
            </Link>
          )}
          <Link to="/blogs" className="bd-btn bd-btn--light">
            <FaArrowLeft aria-hidden="true" /> All Articles
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BlogDetails;