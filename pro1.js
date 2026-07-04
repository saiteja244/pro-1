// script.js - Editkaro Portfolio
(function() {
  // ---------- video catalog with user-provided links ----------
  const videos = [
    { 
      id: 1, 
      title: "Short-form Reel", 
      category: "short", 
      embed: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
      duration: "0:15",
      views: "2.3k"
    },
    { 
      id: 2, 
      title: "Nature Documentary", 
      category: "documentary", 
      embed: "https://www.youtube.com/embed/EYJm7hIYLSU",
      thumbnail: "https://img.youtube.com/vi/EYJm7hIYLSU/hqdefault.jpg",
      duration: "12:42",
      views: "1.8k"
    },
    { 
      id: 3, 
      title: "Gaming Highlights", 
      category: "gaming", 
      embed: "https://www.youtube.com/embed/yd_6mWFm-Go",
      thumbnail: "https://img.youtube.com/vi/yd_6mWFm-Go/hqdefault.jpg",
      duration: "8:20",
      views: "5.1k"
    },
    { 
      id: 4, 
      title: "Football Skills", 
      category: "football", 
      embed: "https://www.youtube.com/embed/is6DUTtXJvw",
      thumbnail: "https://img.youtube.com/vi/is6DUTtXJvw/hqdefault.jpg",
      duration: "2:45",
      views: "3.7k"
    },
    { 
      id: 5, 
      title: "eCommerce Ad", 
      category: "ecommerce", 
      embed: "https://www.youtube.com/embed/5O0YDHiosD0",
      thumbnail: "https://img.youtube.com/vi/5O0YDHiosD0/hqdefault.jpg",
      duration: "0:30",
      views: "4.2k"
    },
    { 
      id: 6, 
      title: "Color Grading Reel", 
      category: "color", 
      embed: "https://www.youtube.com/embed/pAh83khT1no",
      thumbnail: "https://img.youtube.com/vi/pAh83khT1no/hqdefault.jpg",
      duration: "1:50",
      views: "1.5k"
    },
    { 
      id: 7, 
      title: "Anime Tribute", 
      category: "anime", 
      embed: "https://www.youtube.com/embed/F5tSoaJ93ac",
      thumbnail: "https://img.youtube.com/vi/F5tSoaJ93ac/hqdefault.jpg",
      duration: "4:15",
      views: "6.8k"
    },
    { 
      id: 8, 
      title: "Social Ad", 
      category: "ads", 
      embed: "https://www.youtube.com/embed/M7lc1UVf-VE",
      thumbnail: "https://img.youtube.com/vi/M7lc1UVf-VE/hqdefault.jpg",
      duration: "0:30",
      views: "2.9k"
    },
    { 
      id: 9, 
      title: "Long-form Interview", 
      category: "long", 
      embed: "https://www.youtube.com/embed/6Dh-RL__uN4",
      thumbnail: "https://img.youtube.com/vi/6Dh-RL__uN4/hqdefault.jpg",
      duration: "22:10",
      views: "980"
    },
    { 
      id: 10, 
      title: "Gaming Montage", 
      category: "gaming", 
      embed: "https://www.youtube.com/embed/vQqU0F8vTOE",
      thumbnail: "https://img.youtube.com/vi/vQqU0F8vTOE/hqdefault.jpg",
      duration: "5:30",
      views: "3.2k"
    },
    { 
      id: 11, 
      title: "Wildlife Documentary", 
      category: "documentary", 
      embed: "https://www.youtube.com/embed/9bZkp7q19f0",
      thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
      duration: "12:05",
      views: "1.2k"
    },
    { 
      id: 12, 
      title: "Football Ad", 
      category: "football", 
      embed: "https://www.youtube.com/embed/01aV_PbiT30",
      thumbnail: "https://img.youtube.com/vi/01aV_PbiT30/hqdefault.jpg",
      duration: "0:45",
      views: "2.1k"
    },
  ];

  // category label map
  const categoryLabels = {
    short: 'Short-form', long: 'Long-form', gaming: 'Gaming',
    football: 'Football', ecommerce: 'eCommerce', documentary: 'Documentary',
    color: 'Color grading', anime: 'Anime', ads: 'Ads'
  };

  const grid = document.getElementById('videoGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const lightbox = document.getElementById('lightbox');
  const lightboxIframe = document.getElementById('lightboxIframe');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const closeBtn = document.getElementById('lightboxClose');

  let activeFilter = 'all';

  // render cards based on filter
  function renderVideos(filter) {
    const filtered = filter === 'all' 
      ? videos 
      : videos.filter(v => v.category === filter);

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem 0; color:#4a6b7e;"><i class="fas fa-video-slash" style="font-size:2rem; opacity:0.3; display:block; margin-bottom:0.6rem;"></i> No videos in this category</div>`;
      return;
    }

    grid.innerHTML = filtered.map(v => {
      const catLabel = categoryLabels[v.category] || v.category;
      return `
        <div class="video-card" data-category="${v.category}">
          <div class="video-thumb" data-embed="${v.embed}" data-title="${v.title}">
            <img 
              src="${v.thumbnail}" 
              alt="${v.title}" 
              loading="lazy"
              onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(145deg, #2d4a5e, #1d3b4b)';"
            />
            <div class="play-overlay">
              <i class="fas fa-play-circle"></i>
            </div>
            <span class="duration-badge"><i class="far fa-clock"></i> ${v.duration}</span>
          </div>
          <div class="video-info">
            <span class="category-tag">${catLabel}</span>
            <h3>${v.title}</h3>
            <div class="meta">
              <span><i class="far fa-eye"></i> ${v.views} views</span>
              <span><i class="far fa-clock"></i> ${v.duration}</span>
            </div>
            <button class="btn-lightbox" data-embed="${v.embed}" data-title="${v.title}">
              <i class="fas fa-expand"></i> Preview
            </button>
          </div>
        </div>
      `;
    }).join('');

    // attach lightbox triggers
    document.querySelectorAll('.video-thumb, .btn-lightbox').forEach(el => {
      el.addEventListener('click', function(e) {
        e.stopPropagation();
        let embed, title;
        if (this.classList.contains('btn-lightbox')) {
          embed = this.dataset.embed;
          title = this.dataset.title;
        } else {
          embed = this.dataset.embed;
          title = this.dataset.title;
        }
        if (embed) openLightbox(embed, title || 'Video preview');
      });
    });
  }

  // ----- lightbox controls -----
  function openLightbox(embed, title) {
    lightboxIframe.src = embed + '?autoplay=1&rel=0&modestbranding=1';
    lightboxTitle.textContent = title || 'Editkaro · preview';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxIframe.src = '';
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeLightbox();
  });

  // ----- filter logic -----
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      activeFilter = this.dataset.filter;
      renderVideos(activeFilter);
    });
  });

  // initial render
  renderVideos('all');
})();