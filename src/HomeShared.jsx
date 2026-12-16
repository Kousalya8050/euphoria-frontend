// Shared building blocks for the two home pages ("/" → HomePageNew, "/home" → HomePage).
// All styles live in HomeModern.css and are scoped under .mw-home so they never
// leak onto the category pages that still use the older global class names.
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Modal from "react-modal";
import "./HomeModern.css";

import banner from "./assets/homepage/banner_for_landing.jpg";
import quote1 from "./assets/homepage/h5.jpg";
import quote2 from "./assets/homepage/h2.jpeg";
import quote3 from "./assets/homepage/h3.jpg";
import quote4 from "./assets/homepage/h6.jpg";
import quote5 from "./assets/homepage/autumn-maple-avenue.jpg";
import quote6 from "./assets/homepage/autumn-forest-steps.jpg";
import quote7 from "./assets/homepage/autumn-tree-tunnel.jpg";
import videoIcon from "./assets/homepage/video3.png";
import blogIcon from "./assets/homepage/blog4.png";
import leadBlogImage from "./assets/homepage/mindwork-blog.jpg";

// Sharper artwork for specific posts, by slug (the stored images are low-resolution).
const POST_IMAGES = {
  "why-do-i-feel-empty-all-the-time": leadBlogImage,
  "why-contempt-predicts-divorce": leadBlogImage,
};
export const withLocalImage = (post) =>
  post && POST_IMAGES[post.slug] ? { ...post, image: POST_IMAGES[post.slug] } : post;
export const withLeadImage = withLocalImage;

// REACT_APP_API_URL (optional, e.g. in .env.local) lets local dev point at another backend.
export const API_URL =
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com");

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ---------- Icons (inline so they inherit currentColor) ---------- */
export const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="currentColor">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);

/* ---------- Hero ---------- */
const POPULAR_TOPICS = ["Anxiety", "Relationships", "Habits", "Self-Esteem", "Stress"];

const PopularTopics = () => {
  const navigate = useNavigate();
  return (
    <div className="mw-chips">
      <span className="mw-chips__label">Popular:</span>
      {POPULAR_TOPICS.map((t) => (
        <button
          type="button"
          key={t}
          className="mw-chip"
          onClick={() => navigate(`/search?query=${encodeURIComponent(t)}&type=video`)}
        >
          {t}
        </button>
      ))}
    </div>
  );
};

export const HomeHero = ({ eyebrow, title, children, actions, search }) => (
  <section className="mw-hero">
    <img src={banner} alt="" role="presentation" className="mw-hero__bg" />
    <div className="mw-hero__shade" />
    <Butterflies preset="hero" motes />
    <div className="mw-container mw-hero__inner">
      {eyebrow && <span className="mw-eyebrow mw-eyebrow--light">{eyebrow}</span>}
      <h1 className="mw-hero__title">{title}</h1>
      <div className="mw-hero__text">{children}</div>
      {search && (
        <div className="mw-hero__search">
          {search}
          <PopularTopics />
        </div>
      )}
      {actions && <div className="mw-hero__actions">{actions}</div>}
    </div>
  </section>
);

const EmptyState = ({ text, cta, to }) => {
  const navigate = useNavigate();
  return (
    <div className="mw-empty">
      <p>{text}</p>
      {cta && (
        <button type="button" className="mw-link" onClick={() => navigate(to)}>
          {cta} <ArrowIcon />
        </button>
      )}
    </div>
  );
};

/* ---------- Section heading ---------- */
export const SectionHeading = ({ eyebrow, title, subtitle, as: Tag = "h2", align = "center" }) => (
  <header className={`mw-heading mw-heading--${align}`}>
    {eyebrow && <span className="mw-eyebrow">{eyebrow}</span>}
    <Tag className="mw-heading__title">{title}</Tag>
    {subtitle && <p className="mw-heading__subtitle">{subtitle}</p>}
  </header>
);

/* ---------- Quote gallery: 4-up grid on desktop, swipeable carousel on mobile ---------- */
const QUOTES = [
  { src: quote1, text: "There is a way to be happy: if you don’t expect anything, you don’t get disappointed." },
  { src: quote5, text: "Autumn shows us how beautiful it is to let things go." },
  { src: quote2, text: "A smile is the beauty of the soul." },
  { src: quote6, text: "Small steps every day add up to big change." },
  { src: quote3, text: "Happiness is a habit — cultivate it." },
  { src: quote7, text: "Be patient with yourself. Nothing in nature blooms all year." },
  { src: quote4, text: "You will be exactly as happy as you decide to be." },
];

export const QuoteGallery = () => {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const slideStep = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!first) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const onScroll = () => setActive(Math.round(track.scrollLeft / slideStep()));
    track.addEventListener("scroll", onScroll, { passive: true });

    // Autoplay only when the track actually scrolls (mobile) and motion is allowed.
    let timer;
    if (!prefersReducedMotion()) {
      timer = setInterval(() => {
        if (track.scrollWidth <= track.clientWidth + 4) return;
        const step = slideStep();
        const last = Math.round((track.scrollWidth - track.clientWidth) / step);
        const current = Math.round(track.scrollLeft / step);
        const next = current >= last ? 0 : current + 1;
        track.scrollTo({ left: next * step, behavior: "smooth" });
      }, 4000);
    }

    return () => {
      track.removeEventListener("scroll", onScroll);
      clearInterval(timer);
    };
  }, []);

  const goTo = (i) => trackRef.current?.scrollTo({ left: i * slideStep(), behavior: "smooth" });

  return (
    <section className="mw-quotes mw-container" aria-label="Inspirational quotes">
      <div className="mw-quotes__track" ref={trackRef}>
        {QUOTES.map((q, i) => (
          <figure className="mw-quote" key={i}>
            <img src={q.src} alt={q.text} title={q.text} loading={i === 0 ? "eager" : "lazy"} />
            <figcaption>{q.text}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mw-quotes__dots">
        {QUOTES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`mw-dot ${i === active ? "is-active" : ""}`}
            aria-label={`Show quote ${i + 1}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
};

/* ---------- Search with live suggestions ---------- */
export const HomeSearch = ({ placeholder = "Search articles and videos…" }) => {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [text, setText] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const q = text.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return undefined;
    }
    let cancelled = false;
    const t = setTimeout(() => {
      axios
        .get(`${API_URL}/api/search-all?q=${encodeURIComponent(q)}`)
        .then((res) => {
          if (cancelled) return;
          const videos = (res.data.videos || [])
            .filter((v, i, arr) => arr.findIndex((x) => (x.id?.videoId || x.id) === (v.id?.videoId || v.id)) === i)
            .map((v) => ({ ...v, type: "video" }));
          const blogs = (res.data.blogs || []).map((b) => ({ ...b, type: "blog" }));
          setSuggestions([...videos, ...blogs]);
        })
        .catch(() => !cancelled && setSuggestions([]));
    }, 200);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [text]);

  useEffect(() => {
    const onClick = (e) => {
      if (!wrapperRef.current?.contains(e.target)) setSuggestions([]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    navigate(`/search?query=${encodeURIComponent(text.trim())}&type=video`);
  };

  return (
    <div className="mw-search" ref={wrapperRef}>
      <form className="mw-search__form" role="search" onSubmit={submit}>
        <span className="mw-search__icon"><SearchIcon /></span>
        <input
          id="search"
          name="search"
          type="text"
          autoComplete="off"
          placeholder={placeholder}
          aria-label="Search MindWork360"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setSuggestions([])}
        />
        <button type="submit" className="mw-btn mw-btn--primary mw-search__submit">Search</button>
      </form>

      {suggestions.length > 0 && (
        <ul className="mw-search__list">
          {suggestions.map((item, i) => {
            const title = item.type === "video" ? item.snippet?.title : item.blog_title;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/search?query=${encodeURIComponent(title || "")}&type=${item.type}`);
                    setSuggestions([]);
                  }}
                >
                  <img src={item.type === "video" ? videoIcon : blogIcon} alt="" />
                  <span className="mw-search__title">{title}</span>
                  <span className="mw-search__type">{item.type === "video" ? "Video" : "Article"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

/* ---------- Latest articles ---------- */
export const useRecentPosts = (limit = 6) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/blogs_listing?status=approved`)
      .then((res) => res.json())
      .then((data) => {
        const blogs = Array.isArray(data) ? data : data?.data || data?.rows || [];
        setPosts(blogs.slice(0, limit));
      })
      .catch((err) => console.error("Failed to load blogs:", err))
      .finally(() => setLoading(false));
  }, [limit]);

  return { posts, loading };
};

export const ArticleCard = ({ post }) => {
  const navigate = useNavigate();
  const open = () => post.slug && navigate(`/blogs/${post.slug}`);
  const date =
    post.date ||
    (post.created_at
      ? new Date(post.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
      : "");

  return (
    <article className="mw-card mw-article" onClick={open}>
      <div className="mw-article__media">
        <img src={post.image} alt={post.title || "Blog image"} title={post.title || "MindWork360 Blog"} loading="lazy" />
      </div>
      <div className="mw-article__body">
        <div className="mw-article__meta-row">
          <span className="mw-article__meta">{post.category || "Article"}</span>
          {date && <span className="mw-article__date">{date}</span>}
        </div>
        <h3 className="mw-article__title">{post.title || "Untitled Blog"}</h3>
        <p className="mw-article__excerpt" dangerouslySetInnerHTML={{ __html: post.excerpt || "" }} />
        <a
          href={post.slug ? `/blogs/${post.slug}` : "/blogs"}
          className="mw-link"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            open();
          }}
        >
          Read Article <ArrowIcon />
        </a>
      </div>
    </article>
  );
};

export const ArticleGrid = ({ posts, loading, count = 3, featured = false }) => {
  const gridClass = featured ? "mw-grid mw-grid--featured" : "mw-grid mw-grid--3";
  if (loading) {
    return (
      <div className="mw-grid mw-grid--3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="mw-card mw-skeleton" />
        ))}
      </div>
    );
  }
  if (posts.length === 0) {
    return <EmptyState text="New articles are on their way." cta="Browse the blog" to="/blogs" />;
  }
  return (
    <div className={gridClass}>
      {posts.map((post) => (
        <ArticleCard key={post.id} post={withLocalImage(post)} />
      ))}
    </div>
  );
};

/* ---------- Compact articles: lead card + row list (side-by-side layout) ---------- */
const ArticleRow = ({ post }) => {
  const navigate = useNavigate();
  const open = () => post.slug && navigate(`/blogs/${post.slug}`);
  const date =
    post.date ||
    (post.created_at
      ? new Date(post.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
      : "");
  return (
    <article className="mw-arow" onClick={open}>
      <div className="mw-arow__media">
        <img src={post.image} alt={post.title || "Blog image"} loading="lazy" />
      </div>
      <div className="mw-arow__body">
        <div className="mw-article__meta-row">
          <span className="mw-article__meta">{post.category || "Article"}</span>
          {date && <span className="mw-article__date">{date}</span>}
        </div>
        <h3 className="mw-arow__title">
          <a
            href={post.slug ? `/blogs/${post.slug}` : "/blogs"}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              open();
            }}
          >
            {post.title || "Untitled Blog"}
          </a>
        </h3>
      </div>
    </article>
  );
};

export const ArticleList = ({ posts, loading }) => {
  if (loading) {
    return (
      <div className="mw-alist">
        <div className="mw-card mw-skeleton" />
        <div className="mw-alist__rows">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="mw-card mw-skeleton mw-skeleton--row" />
          ))}
        </div>
      </div>
    );
  }
  if (posts.length === 0) {
    return <EmptyState text="New articles are on their way." cta="Browse the blog" to="/blogs" />;
  }
  const [lead, ...rest] = posts;
  return (
    <div className="mw-alist">
      <ArticleCard post={withLeadImage(lead)} />
      {rest.length > 0 && (
        <div className="mw-alist__rows">
          {rest.map((p) => (
            <ArticleRow key={p.id} post={withLocalImage(p)} />
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Videos ---------- */
const formatDuration = (iso) => {
  const m = iso?.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
  if (!m) return "";
  const h = parseInt(m[1] || 0, 10);
  const min = parseInt(m[2] || 0, 10);
  const s = parseInt(m[3] || 0, 10);
  const pad = (n) => n.toString().padStart(2, "0");
  return h > 0 ? `${h}:${pad(min)}:${pad(s)}` : `${min}:${pad(s)}`;
};

// layout="grid": 4-up cards. layout="stack": one large featured video + compact rows.
export const VideoGrid = ({ limit = 4, layout = "grid" }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/youtube/lessons`)
      .then((res) => setVideos((res.data.data || []).slice(0, limit)))
      .catch((err) => console.error("Error loading videos", err))
      .finally(() => setLoading(false));
  }, [limit]);

  return (
    <>
      {loading ? (
        <div className="mw-grid mw-grid--4">
          {Array.from({ length: limit }).map((_, i) => (
            <div key={i} className="mw-card mw-skeleton mw-skeleton--video" />
          ))}
        </div>
      ) : videos.length === 0 ? (
        <EmptyState text="New videos are on their way." cta="Visit video lessons" to="/videolessons" />
      ) : layout === "stack" ? (
        <div className="mw-vstack">
          {videos.map((item, i) => {
            const videoId = item.snippet?.resourceId?.videoId || item.id;
            const thumb = item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.medium?.url;
            return (
              <button
                type="button"
                key={item.id}
                className={i === 0 ? "mw-vlead" : "mw-vrow"}
                onClick={() => setSelected(videoId)}
              >
                <span className="mw-video__thumb">
                  <img src={thumb} alt={item.snippet?.title} title={item.snippet?.title} loading="lazy" />
                  <span className="mw-video__play"><PlayIcon /></span>
                  {item.contentDetails?.duration && (
                    <span className="mw-video__duration">{formatDuration(item.contentDetails.duration)}</span>
                  )}
                </span>
                <span className="mw-video__title">{item.snippet?.title || "Untitled"}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mw-grid mw-grid--4">
          {videos.map((item) => {
            const videoId = item.snippet?.resourceId?.videoId || item.id;
            const thumb = item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.medium?.url;
            return (
              <button type="button" key={item.id} className="mw-card mw-video" onClick={() => setSelected(videoId)}>
                <span className="mw-video__thumb">
                  <img src={thumb} alt={item.snippet?.title} title={item.snippet?.title} loading="lazy" />
                  <span className="mw-video__play"><PlayIcon /></span>
                  {item.contentDetails?.duration && (
                    <span className="mw-video__duration">{formatDuration(item.contentDetails.duration)}</span>
                  )}
                </span>
                <span className="mw-video__title">{item.snippet?.title || "Untitled"}</span>
              </button>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={!!selected}
        onRequestClose={() => setSelected(null)}
        className="mw-modal"
        overlayClassName="mw-modal-overlay"
        ariaHideApp={false}
      >
        {selected && (
          <div className="mw-modal__player">
            <button type="button" className="mw-modal__close" aria-label="Close video" onClick={() => setSelected(null)}>×</button>
            <iframe
              title="YouTube Player"
              src={`https://www.youtube.com/embed/${selected}?autoplay=1`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </Modal>
    </>
  );
};

/* ---------- FAQ accordion ---------- */
const FaqItem = ({ item, open }) => (
  <details className="mw-faq__item" open={open}>
    <summary>
      <span>{item.question}</span>
      <span className="mw-faq__icon" aria-hidden="true" />
    </summary>
    <p>{item.answer}</p>
  </details>
);

// columns > 1 splits the list into independent columns (first half left, rest right,
// so the reading order stays 1, 2, 3… when they stack on small screens) and opens
// the top question in each column.
export const FaqList = ({ items, columns = 1 }) => {
  if (columns <= 1) {
    return (
      <div className="mw-faq">
        {items.map((item, i) => (
          <FaqItem key={i} item={item} open={i === 0} />
        ))}
      </div>
    );
  }
  // One grid, items in reading order: each is placed into its column/row via CSS
  // vars so the cards line up row by row on wide screens and stack 1, 2, 3… on small.
  const perColumn = Math.ceil(items.length / columns);
  return (
    <div className="mw-faq mw-faq--grid" style={{ "--mw-faq-rows": perColumn }}>
      {items.map((item, i) => {
        const col = Math.floor(i / perColumn);
        const row = i % perColumn;
        return (
          <div className="mw-faq__cell" key={i} style={{ "--c": col + 1, "--r": row + 1 }}>
            <FaqItem item={item} open={row === 0} />
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Moving topics ticker ---------- */
// items: [{ label, to?, img? }]. A fixed tag sits on the left while picture chips
// glide past. The list is rendered twice so the loop is seamless; the copy is
// hidden from screen readers and keyboard focus.
const TICKER_TINTS = ['#2f8f2a', '#e07a00', '#d23a74', '#1f72d0', '#6a46c2', '#0f8a7a'];

export const Marquee = ({ items, title = 'Topics', kicker = 'Explore', speed = 45, reverse = false }) => {
  const navigate = useNavigate();
  const renderSet = (copy) =>
    items.map((item, i) => {
      const inner = (
        <>
          {item.img ? (
            <img className="mw-ticker__img" src={item.img} alt="" />
          ) : (
            <span className="mw-ticker__img mw-ticker__img--dot" aria-hidden="true">
              {item.label.charAt(0)}
            </span>
          )}
          <span className="mw-ticker__label">{item.label}</span>
          {item.to && <ArrowIcon />}
        </>
      );
      const style = { '--tint': TICKER_TINTS[i % TICKER_TINTS.length] };
      return item.to ? (
        <a
          key={`${copy}-${i}`}
          className="mw-ticker__chip"
          style={style}
          href={item.to}
          tabIndex={copy ? -1 : undefined}
          onClick={(e) => {
            e.preventDefault();
            navigate(item.to);
          }}
        >
          {inner}
        </a>
      ) : (
        <span key={`${copy}-${i}`} className="mw-ticker__chip" style={style}>
          {inner}
        </span>
      );
    });
  return (
    <section className="mw-ticker" aria-label={`${kicker} ${title}`}>
      <div className="mw-ticker__tag">
        <em>{kicker}</em>
        <span>{title}</span>
      </div>
      <div
        className="mw-ticker__viewport"
        style={{ '--mw-ticker-speed': `${speed}s`, '--mw-ticker-dir': reverse ? 'reverse' : 'normal' }}
      >
        <div className="mw-ticker__track">
          <div className="mw-ticker__set">{renderSet(0)}</div>
          <div className="mw-ticker__set" aria-hidden="true">{renderSet(1)}</div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Scroll reveal ---------- */
const REVEAL_SELECTOR = [
  ".mw-heading",
  ".mw-prose",
  ".mw-actions",
  ".mw-question",
  ".mw-topic",
  ".mw-cat",
  ".mw-feature",
  ".mw-quote",
  ".mw-article",
  ".mw-arow",
  ".mw-vlead",
  ".mw-vrow",
  ".mw-duo__more",
  ".mw-center",
  ".mw-callout",
  ".mw-faq__item",
].join(",");

// Adds a rise-in animation to cards and headings as they scroll into view.
// A MutationObserver picks up content that arrives later (articles, videos).
export const useScrollReveal = (rootRef) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion() || !("IntersectionObserver" in window)) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    const prepare = () => {
      root.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (el.classList.contains("mw-reveal")) return;
        // Stagger siblings slightly
        const index = Array.prototype.indexOf.call(el.parentElement?.children || [], el);
        el.style.setProperty("--mw-reveal-delay", `${Math.min(Math.max(index, 0), 6) * 80}ms`);
        el.classList.add("mw-reveal");
        io.observe(el);
      });
    };

    prepare();
    const mo = new MutationObserver(prepare);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [rootRef]);
};

/* ---------- Decorative butterflies (psyche) ---------- */
// Purely decorative: aria-hidden, no pointer events, switched off for reduced motion.
// x/y = start position in % of the section, s = scale, d = flight loop (s),
// f = wing beat (s), path = flight pattern a|b|c, c1/c2 = wing gradient.
const FLUTTER_PRESETS = {
  footer: [
    { x: 30, y: 22, s: 0.8, d: 26, f: 0.44, delay: -3, path: "a", c1: "#fff4d6", c2: "#d4b06a" },
    { x: 68, y: 58, s: 0.65, d: 30, f: 0.5, delay: -12, path: "b", c1: "#d8f0b8", c2: "#7cc24a" },
    { x: 88, y: 16, s: 0.7, d: 24, f: 0.4, delay: -7, path: "c", c1: "#ffffff", c2: "#e3cd9f" },
    { x: 12, y: 70, s: 0.6, d: 28, f: 0.46, delay: -18, path: "b", c1: "#ffe1ec", c2: "#e48aa8" },
  ],
  hero: [
    { x: 64, y: 20, s: 1.25, d: 24, f: 0.42, delay: 0, path: "a", c1: "#fff4d6", c2: "#d4b06a" },
    { x: 84, y: 52, s: 0.95, d: 28, f: 0.5, delay: -9, path: "b", c1: "#ffffff", c2: "#e3cd9f" },
    { x: 56, y: 66, s: 0.72, d: 21, f: 0.38, delay: -5, path: "c", c1: "#d8f0b8", c2: "#7cc24a" },
    { x: 90, y: 16, s: 0.6, d: 26, f: 0.46, delay: -14, path: "b", c1: "#ffe2bd", c2: "#e0a458" },
  ],
  menuTop: [
    { x: 50, y: 14, s: 0.95, d: 18, f: 0.4, delay: -3, path: "a", c1: "#ffd27a", c2: "#e07a00" },
    { x: 66, y: 26, s: 0.8, d: 21, f: 0.46, delay: -9, path: "b", c1: "#ffb3d0", c2: "#d23a74" },
  ],
  menuGarden: [
    { x: 3, y: 22, s: 0.85, d: 20, f: 0.42, delay: -2, path: "a", c1: "#ffb3d0", c2: "#d23a74" },
    { x: 88, y: 2, s: 0.8, d: 22, f: 0.45, delay: -13, path: "b", c1: "#ffd27a", c2: "#e07a00" },
  ],
  light: [
    { x: 4, y: 14, s: 0.95, d: 22, f: 0.44, delay: -3, path: "a", c1: "#ffd27a", c2: "#e07a00" },
    { x: 90, y: 58, s: 0.8, d: 26, f: 0.5, delay: -10, path: "b", c1: "#ffb3d0", c2: "#d23a74" },
    { x: 46, y: 6, s: 0.6, d: 20, f: 0.4, delay: -6, path: "c", c1: "#a8d4ff", c2: "#1f72d0" },
  ],
  gold: [
    { x: 4, y: 64, s: 0.85, d: 23, f: 0.45, delay: -2, path: "c", c1: "#fff4d6", c2: "#d4b06a" },
    { x: 91, y: 10, s: 0.7, d: 27, f: 0.5, delay: -11, path: "c", c1: "#ffffff", c2: "#e3cd9f" },
  ],
};

const MOTES = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  size: 2 + ((i * 7) % 4),
  d: 11 + ((i * 5) % 9),
  delay: -((i * 13) % 17),
}));

const ButterflySvg = ({ id, c1, c2 }) => (
  <svg viewBox="-26 -22 52 44" width="52" height="44" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={id} x1="0" y1="-1" x2="1" y2="1">
        <stop offset="0%" stopColor={c1} />
        <stop offset="100%" stopColor={c2} />
      </linearGradient>
    </defs>
    {[1, -1].map((dir) => (
      <g className="mw-bfly__wing" key={dir}>
        <g transform={`scale(${dir},1)`}>
          <path
            d="M0 -1 C 4 -16, 22 -20, 23 -9 C 24 0, 12 2, 0 1 Z"
            fill={`url(#${id})`}
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="0.5"
          />
          <path d="M0 1 C 10 2, 18 10, 13 16 C 8 21, 2 11, 0 4 Z" fill={`url(#${id})`} opacity="0.88" />
          <circle cx="15" cy="-9" r="2.2" fill="rgba(255,255,255,0.55)" />
        </g>
      </g>
    ))}
    <ellipse cx="0" cy="2" rx="1.3" ry="8" fill="#3a2e1c" />
    <path d="M0 -5 C -2 -10, -4 -13, -6 -15 M0 -5 C 2 -10, 4 -13, 6 -15" stroke="#3a2e1c" strokeWidth="0.7" fill="none" />
  </svg>
);

export const Butterflies = ({ preset = "hero", motes = false }) => {
  const items = FLUTTER_PRESETS[preset] || FLUTTER_PRESETS.hero;
  return (
    <div className={`mw-flutter mw-flutter--${preset}`} aria-hidden="true">
      {motes &&
        MOTES.map((m, i) => (
          <span
            key={`m${i}`}
            className="mw-mote"
            style={{ left: `${m.x}%`, "--size": `${m.size}px`, "--d": `${m.d}s`, "--delay": `${m.delay}s` }}
          />
        ))}
      {items.map((b, i) => (
        <div
          key={i}
          className={`mw-bfly-path mw-bfly-path--${b.path}`}
          style={{ "--d": `${b.d}s`, "--delay": `${b.delay}s` }}
        >
          <div className="mw-bfly" style={{ left: `${b.x}%`, top: `${b.y}%`, "--s": b.s, "--f": `${b.f}s` }}>
            <ButterflySvg id={`mw-bfly-${preset}-${i}`} c1={b.c1} c2={b.c2} />
          </div>
        </div>
      ))}
    </div>
  );
};
