import React, { useState } from 'react';
import { articles as allArticles, articleCategories } from '../data/articleData';

const ArticlesScreen = ({ momName }) => {
  const [activeCategory, setActiveCategory] = useState('Kehamilan');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [bookmarked, setBookmarked] = useState([]);
  const [shareArticle, setShareArticle] = useState(null);

  const toggleBookmark = (id, e) => {
    e.stopPropagation();
    setBookmarked(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  };

  const filtered = allArticles.filter(a => {
    const matchCategory = activeCategory === 'Semua' || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const socialMediaList = [
    { id: 'whatsapp', name: 'WhatsApp', icon: 'ri-whatsapp-fill', color: '#25D366', getUrl: (title, url) => `https://wa.me/?text=${encodeURIComponent(title + '\n\n' + url)}` },
    { id: 'facebook', name: 'Facebook', icon: 'ri-facebook-fill', color: '#1877F2', getUrl: (title, url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}` },
    { id: 'instagram', name: 'Instagram', icon: 'ri-instagram-fill', color: '#E4405F', getUrl: (title, url) => null },
    { id: 'tiktok', name: 'TikTok', icon: 'ri-tiktok-fill', color: '#000000', darkColor: '#FFFFFF', getUrl: (title, url) => null },
    { id: 'threads', name: 'Threads', icon: 'ri-threads-fill', color: '#000000', darkColor: '#FFFFFF', getUrl: (title, url) => `https://www.threads.net/intent/post?text=${encodeURIComponent(title + '\n' + url)}` },
    { id: 'x', name: 'X', icon: 'ri-twitter-x-fill', color: '#000000', darkColor: '#FFFFFF', getUrl: (title, url) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}` },
  ];

  const handleShare = (article) => {
    setShareArticle(article);
  };

  const handleSocialShare = (social) => {
    const articleUrl = `https://tera-app.id/artikel/${shareArticle.id}`;
    const title = shareArticle.title;
    const url = social.getUrl(title, articleUrl);

    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    } else {
      // For Instagram/TikTok - copy link
      navigator.clipboard?.writeText(`${title}\n\n${articleUrl}`);
      alert(`Link artikel berhasil disalin!\n\nTempel di ${social.name} untuk membagikan.`);
    }
    setShareArticle(null);
  };

  const handleCopyLink = () => {
    const articleUrl = `https://tera-app.id/artikel/${shareArticle.id}`;
    navigator.clipboard?.writeText(articleUrl);
    alert('Link artikel berhasil disalin! 📋');
    setShareArticle(null);
  };

  return (
    <div className="screen" id="articles-screen">
      {/* Header */}
      <div className="articles-header">
        <h2>Artikel</h2>
      </div>

      {/* Greeting */}
      <div className="articles-greeting">
        <h3>Hai, {momName?.split(' ')[0] || 'Ibu'} mau baca apa hari ini?</h3>
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        <button
          className={`category-tab ${activeCategory === 'Semua' ? 'active' : ''}`}
          onClick={() => setActiveCategory('Semua')}
        >
          Semua
        </button>
        {articleCategories.map(cat => (
          <button
            key={cat}
            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="articles-search">
        <i className="ri-search-line"></i>
        <input
          type="text"
          placeholder="Cari artikel..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          id="articles-search-input"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '16px' }}>
            <i className="ri-close-circle-fill"></i>
          </button>
        )}
      </div>

      {/* Article List */}
      <div className="article-list">
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            <i className="ri-article-line" style={{ fontSize: '40px', display: 'block', marginBottom: '12px', opacity: 0.5 }}></i>
            <p style={{ fontWeight: 600 }}>Artikel tidak ditemukan</p>
            <p style={{ fontSize: '13px', marginTop: '4px' }}>Coba kata kunci lain atau ubah kategori</p>
          </div>
        )}
        {filtered.map(article => (
          <div
            key={article.id}
            className="article-card"
            onClick={() => setSelectedArticle(article)}
          >
            <div className="article-card-text">
              <div className="article-category">{article.category}</div>
              <h4>{article.title}</h4>
              <p>{article.excerpt}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <img src={article.image} alt={article.title} className="article-thumb" loading="lazy" />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={(e) => toggleBookmark(article.id, e)}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '16px', color: bookmarked.includes(article.id) ? 'var(--primary)' : 'var(--text-muted)' }}
                  aria-label="Tandai artikel"
                >
                  <i className={bookmarked.includes(article.id) ? 'ri-bookmark-fill' : 'ri-bookmark-line'}></i>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleShare(article); }}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '16px', color: 'var(--text-muted)' }}
                  aria-label="Bagikan artikel"
                >
                  <i className="ri-share-line"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Article Detail Overlay */}
      {selectedArticle && (
        <div className="article-detail-overlay" onClick={() => setSelectedArticle(null)}>
          <div className="article-detail-sheet" onClick={e => e.stopPropagation()}>
            <div style={{ position: 'relative' }}>
              <img src={selectedArticle.image} alt={selectedArticle.title} className="article-detail-image" />
              <button className="detail-close-btn" onClick={() => setSelectedArticle(null)}>
                <i className="ri-close-line"></i>
              </button>
            </div>
            <div className="article-detail-body">
              <div className="article-category">{selectedArticle.category}</div>
              <h2>{selectedArticle.title}</h2>
              <div className="article-detail-meta">
                <span><i className="ri-user-line"></i> {selectedArticle.author}</span>
                <span><i className="ri-calendar-line"></i> {selectedArticle.date}</span>
              </div>
              <div className="article-detail-content">
                {selectedArticle.content}
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button
                  onClick={() => toggleBookmark(selectedArticle.id, { stopPropagation: () => {} })}
                  className="article-action-btn"
                  style={{
                    flex: 1,
                    background: bookmarked.includes(selectedArticle.id) ? 'var(--primary-light)' : 'var(--surface)',
                    color: bookmarked.includes(selectedArticle.id) ? 'var(--primary-dark)' : 'var(--text-secondary)',
                  }}
                >
                  <i className={bookmarked.includes(selectedArticle.id) ? 'ri-bookmark-fill' : 'ri-bookmark-line'}></i>
                  {bookmarked.includes(selectedArticle.id) ? 'Tersimpan' : 'Simpan'}
                </button>
                <button
                  onClick={() => handleShare(selectedArticle)}
                  className="article-action-btn"
                  style={{
                    flex: 1,
                    background: 'var(--surface)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <i className="ri-share-line"></i> Bagikan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Sheet Overlay */}
      {shareArticle && (
        <div className="share-overlay" onClick={() => setShareArticle(null)}>
          <div className="share-sheet" onClick={e => e.stopPropagation()}>
            {/* Handle bar */}
            <div className="share-handle"></div>

            {/* Share header */}
            <div className="share-header">
              <h3>Bagikan Artikel</h3>
              <p className="share-article-title">{shareArticle.title}</p>
            </div>

            {/* Social media grid */}
            <div className="share-social-grid">
              {socialMediaList.map(social => (
                <button
                  key={social.id}
                  className="share-social-item"
                  onClick={() => handleSocialShare(social)}
                  title={social.name}
                >
                  <div className={`share-social-icon ${social.id}`}>
                    <i className={social.icon}></i>
                  </div>
                </button>
              ))}
            </div>

            {/* Copy link */}
            <button className="share-copy-link" onClick={handleCopyLink}>
              <div className="share-copy-icon">
                <i className="ri-link"></i>
              </div>
              <span>Salin Link</span>
              <i className="ri-arrow-right-s-line" style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}></i>
            </button>

            {/* Cancel */}
            <button className="share-cancel" onClick={() => setShareArticle(null)}>
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticlesScreen;
