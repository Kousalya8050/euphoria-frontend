import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import Modal from 'react-modal';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaPlay, FaCirclePlay, FaMobileScreenButton, FaArrowDown, FaArrowRight, FaListUl } from 'react-icons/fa6';
import './VideoLessonsPage.css';
import './VideoLessonsModern.css';
import Footer from "./Footer_page";
import banner from './assets/homepage/banner_for_landing.jpg';

Modal.setAppElement('#root');

const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";

const VideoLessons = () => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allVideos, setAllVideos] = useState([]);
  const [activeTab, setActiveTab] = useState('lessons'); // 'lessons' (Videos) or 'shorts'


  // Format ISO duration (e.g. PT5M30S -> 5:30)
  const formatDuration = (isoDuration) => {
    if (!isoDuration) return '';
    const match = isoDuration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!match) return '';
    
    const hours = match[1] ? parseInt(match[1]) : 0;
    const minutes = match[2] ? parseInt(match[2]) : 0;
    const seconds = match[3] ? parseInt(match[3]) : 0;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const fetchVideos = useCallback(async () => {
    setLoading(true);
    try {
      // Endpoint matches the backend type ('lessons' or 'shorts')
      const res = await axios.get(`${API_URL}/api/youtube/${activeTab}`);
      const all = res.data.data || [];

      setAllVideos(all);
      setVideos(all.slice(0, 12)); // Initial load of 12 items
    } catch (error) {
      console.error("Error loading videos", error);
    }
    setLoading(false);
  }, [activeTab]);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleLoadMore = () => {
    const currentCount = videos.length;
    const nextItems = allVideos.slice(currentCount, currentCount + 12);
    setVideos(prev => [...prev, ...nextItems]);
  };

  return (
    <div className="video-lessons-container vl-page">
      <Helmet>
        <title>MindWork360 Video Lessons | Mental Health & Psychology Videos</title>
        <meta name="description" content="Watch mental health and psychology video lessons covering emotional well-being, relationships, personal growth, and practical everyday life skills." />
        <link rel="canonical" href="https://mindwork360.com/videolessons" />
      </Helmet>
      <h1 className="seo-only">Video Lessons | Mental Health Videos | MindWork360</h1>
      <h2 className="seo-only">Watch Mental Health & Psychology Video Lessons</h2>
      <section className="vl-hero">
        <div className="lessons-hero-banner vl-hero__media">
          <img src={banner} alt="Video Lessons Banner" title="Video Lessons — MindWork360" className="lessons-hero-bg" />
          <div className="lessons-hero-overlay"></div>
        </div>
        <div className="vl-hero__inner">
          <span className="vl-eyebrow">Watch &amp; learn</span>
          <h3 className="video_heading_h3 vl-hero__title">Video <em>Lessons</em></h3>
          <p className="vl-hero__lead">
            Mental health and psychology lessons on emotional well-being, relationships, personal growth and
            practical everyday life skills.
          </p>
          <div className="vl-hero__bar">
            <div className="tab-buttons vl-tabs">
              <button
                className={activeTab === 'lessons' ? 'active-tab' : ''}
                onClick={() => setActiveTab('lessons')}
              >
                <FaCirclePlay aria-hidden="true" className="vl-tabs__icon" />
                Videos
              </button>
              <button
                className={activeTab === 'shorts' ? 'active-tab' : ''}
                onClick={() => setActiveTab('shorts')}
              >
                <FaMobileScreenButton aria-hidden="true" className="vl-tabs__icon" />
                Shorts
              </button>
            </div>
            <Link to="/lifelessons" className="vl-hero__link">
              <FaListUl aria-hidden="true" /> Browse Playlists <FaArrowRight aria-hidden="true" className="vl-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="loading-state">Loading {activeTab}...</div>
      ) : (
        <>
          <div className="vl-head">
            <div>
              <span className="vl-eyebrow vl-eyebrow--dark">{activeTab === 'shorts' ? 'Quick watches' : 'Full lessons'}</span>
              <h2 className="vl-head__title">{activeTab === 'shorts' ? 'Shorts' : 'Videos'}</h2>
            </div>
            {allVideos.length > 0 && (
              <p className="vl-head__count">Showing {videos.length} of {allVideos.length}</p>
            )}
          </div>
          <div className={`video-grid ${activeTab === 'shorts' ? 'shorts-grid' : ''}`}>
            {videos.length === 0 && (
              <p style={{ fontSize: "18px", color: "#777", gridColumn: "1 / -1", textAlign: "center" }}>
                No videos available.
              </p>
            )}
            {videos.map((item, index) => {
              // IMPORTANT: Extract ID correctly. Playlist items hide the VideoID here:
              const videoId = item.snippet?.resourceId?.videoId || item.id;
              // The big first lesson plays by itself. It must start muted (browsers block
              // autoplay with sound) and is removed while the modal player is open.
              const autoPlays = activeTab === 'lessons' && index === 0 && !selectedVideo;

              return (
                <div
                  key={item.id}
                  className="video-card"
                  onClick={() => setSelectedVideo(videoId)}
                >
                  <div className="thumbnail-wrapper">
                    <img
                      src={item.snippet?.thumbnails?.standard?.url || item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.medium?.url}
                      alt={item.snippet?.title}
                      title={item.snippet?.title}
                    />
                    <span className="vl-play" aria-hidden="true"><FaPlay /></span>
                    <span className="video-duration">
                      {activeTab === "shorts" ? "Short" : formatDuration(item.contentDetails?.duration)}
                    </span>
                    {autoPlays && (
                      <iframe
                        className="vl-featured-player"
                        title={item.snippet?.title || 'Featured video'}
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>
                  <div className="video-title">{item.snippet?.title || 'Untitled'}</div>
                </div>
              );
            })}
          </div>

          <div className="load-more-container">
            {videos.length < allVideos.length && (
              <button className="load-more-btn" onClick={handleLoadMore}>
                Load More <FaArrowDown aria-hidden="true" className="vl-more-icon" />
              </button>
            )}
          </div>

          <section className="vl-cta">
            <div className="vl-cta__inner">
              <div>
                <span className="vl-eyebrow">Keep exploring</span>
                <h2 className="vl-cta__title mw-exact-case">Prefer to <em>Read</em> or Follow A Guided Series?</h2>
              </div>
              <div className="vl-cta__actions">
                <Link to="/lifelessons" className="vl-btn vl-btn--gold">
                  Life Lessons Playlists <FaArrowRight aria-hidden="true" className="vl-arrow" />
                </Link>
                <Link to="/blogs" className="vl-btn vl-btn--light">
                  Read the Blogs <FaArrowRight aria-hidden="true" className="vl-arrow" />
                </Link>
              </div>
            </div>
          </section>
          <Footer />
        </>
      )}

      <Modal
        isOpen={!!selectedVideo}
        onRequestClose={() => setSelectedVideo(null)}
        className="video-modal"
        overlayClassName="video-overlay"
      >
        {selectedVideo && (
          <div className="modal-player-wrapper">
            <button className="close-modal-btn" onClick={() => setSelectedVideo(null)}>×</button>
            <iframe
              title="YouTube Player"
              src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default VideoLessons;