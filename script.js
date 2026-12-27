(() => {
  const currentPage =
    document.body.dataset.nav ||
    window.location.pathname.split('/').pop() ||
    'index.html';

  // 1. Shared Navbar (#site-header)
  const headerSlot = document.getElementById('site-header');
  if (headerSlot) {
    headerSlot.innerHTML = `
      <nav class="navbar">
        <div class="nav-container">
          <a href="index.html" class="logo">Harshad.dev</a>
          <button type="button" class="nav-toggle" id="navToggle" aria-label="Toggle menu">☰</button>
          <ul class="nav-menu" id="navMenu">
            <li><a href="index.html" class="nav-link">Home</a></li>
            <li><a href="about.html" class="nav-link">About</a></li>
            <li><a href="skills.html" class="nav-link">Skills</a></li>
            <li><a href="projects.html" class="nav-link">Projects</a></li>
            <li><a href="experience.html" class="nav-link">Experience</a></li>
            <li><a href="contact.html" class="nav-link">Contact</a></li>
            <li class="dropdown" id="moreDropdown">
              <button type="button" class="nav-link" id="moreBtn">More ▾</button>
              <ul class="dropdown-menu">
                <li><a href="services.html" class="nav-link">Services</a></li>
                <li><a href="blog.html" class="nav-link">Blog</a></li>
                <li><a href="resume.html" class="nav-link">Resume</a></li>
              </ul>
            </li>
            <li><button type="button" class="theme-btn" id="themeBtn" aria-label="Toggle theme">🌙</button></li>
          </ul>
        </div>
      </nav>
    `;
  }

  // 2. Shared Footer (#site-footer)
  const footerSlot = document.getElementById('site-footer');
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer class="footer">
        <div class="f-grid">
          <div>
            <h4>Gorinta Harshad</h4>
            <p>Web Developer &amp; Full Stack Developer</p>
            <div class="socials">
              <a href="https://github.com/harshadgorinta01-design" target="_blank" rel="noopener">GitHub</a>
              <a href="https://www.linkedin.com/in/gorinta-harshad/" target="_blank" rel="noopener">LinkedIn</a>
              <a href="mailto:23q71a0545@aietta.ac.in">Email</a>
            </div>
          </div>
          <div>
            <h4>Quick links</h4>
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="skills.html">Skills</a>
            <a href="projects.html">Projects</a>
            <a href="experience.html">Experience</a>
            <a href="contact.html">Contact</a>
            <a href="services.html">Services</a>
            <a href="blog.html">Blog</a>
            <a href="resume.html">Resume</a>
          </div>
          <div>
            <h4>Newsletter</h4>
            <form class="news" id="newsletterForm">
              <input type="email" placeholder="you@example.com" required>
              <button type="submit" class="btn sm">Join</button>
            </form>
          </div>
        </div>
        <p class="f-note">© 2026 Gorinta Harshad. All rights reserved.</p>
      </footer>
    `;
  }

  // 3. Highlight active nav link
  document.querySelectorAll('.nav-link[href]').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === currentPage);
  });

  // 4. Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // 5. "More ▾" dropdown click toggle
  const moreDropdown = document.getElementById('moreDropdown');
  const moreBtn = document.getElementById('moreBtn');
  if (moreDropdown && moreBtn) {
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      moreDropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => {
      moreDropdown.classList.remove('open');
    });
  }

  // 6. Dark / Light theme toggle
  const themeBtn = document.getElementById('themeBtn');
  const applyThemeIcon = () => {
    if (!themeBtn) return;
    themeBtn.textContent =
      document.documentElement.dataset.theme === 'light' ? '☀️' : '🌙';
  };
  applyThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next =
        document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('theme', next);
      applyThemeIcon();
    });
  }

  // 7. Homepage Typing Tagline (#typed)
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    const phrases = [
      'Web Developer',
      'Full Stack Developer',
      'Computer Science Student',
    ];
    let p = 0;
    let c = 0;
    let deleting = false;
    const tick = () => {
      const word = phrases[p];
      typedEl.textContent = deleting
        ? word.slice(0, --c)
        : word.slice(0, ++c);
      if (!deleting && c === word.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
      if (deleting && c === 0) {
        deleting = false;
        p = (p + 1) % phrases.length;
      }
      setTimeout(tick, deleting ? 55 : 95);
    };
    tick();
  }

  // 8. Homepage Dynamic Content
  const nowEl = document.getElementById('now');
  if (nowEl) {
    nowEl.textContent = 'Full Stack Portfolio & Java/SQL Applications';
  }

  const badgesEl = document.getElementById('badges');
  if (badgesEl) {
    const skills = ['HTML', 'CSS', 'JavaScript', 'Java', 'Python', 'SQL', 'MySQL', 'MongoDB', 'Git & GitHub'];
    badgesEl.innerHTML = skills.map((s) => `<span class="badge">${s}</span>`).join('');
  }

  const featuredEl = document.getElementById('featured');
  if (featuredEl) {
    const projects = [
      { title: 'Project 1', desc: 'A responsive frontend project built with HTML, CSS and JavaScript.', tags: ['HTML', 'CSS', 'JavaScript'] },
      { title: 'Project 2', desc: 'A Java and SQL backend application with database design.', tags: ['Java', 'SQL'] },
      { title: 'Project 3', desc: 'A full-stack application connecting a web UI to a database.', tags: ['HTML', 'JavaScript', 'Java', 'SQL'] },
    ];
    featuredEl.innerHTML = projects
      .map(
        (p) => `
        <article class="card">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <div class="btns" style="justify-content:flex-start">
            <a class="btn sm" href="projects.html">Details</a>
            <a class="btn outline sm" href="https://github.com/harshadgorinta01-design" target="_blank" rel="noopener">GitHub</a>
          </div>
        </article>`
      )
      .join('');
  }

  const latestPostsEl = document.getElementById('latestPosts');
  if (latestPostsEl) {
    const posts = [
      { title: 'Getting Started with Responsive CSS', desc: 'Tips for building clean mobile-first layouts with Flexbox and Grid.' },
      { title: 'Connecting Java to SQL Databases', desc: 'A beginner-friendly overview of database schema design and queries.' },
    ];
    latestPostsEl.innerHTML = posts
      .map(
        (post) => `
        <article class="card">
          <h3>${post.title}</h3>
          <p>${post.desc}</p>
          <a class="btn outline sm" href="blog.html">Read More</a>
        </article>`
      )
      .join('');
  }

  const testimonialsEl = document.getElementById('testimonials');
  if (testimonialsEl) {
    testimonialsEl.innerHTML = `
      <div class="t-slide on">
        <blockquote>"Harshad builds clean, responsive websites and learns new technologies quickly."</blockquote>
        <cite>— Project Collaborator</cite>
      </div>
    `;
  }

  // 9. Animate stats counters ([data-count])
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 20));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = `${target}${suffix}`;
        clearInterval(timer);
      } else {
        el.textContent = `${current}${suffix}`;
      }
    }, 40);
  });

  // 10. Animate skill progress bars (.progress-fill[data-width])
  document.querySelectorAll('.progress-fill').forEach((bar) => {
    const width = bar.dataset.width || bar.style.width;
    if (width) {
      requestAnimationFrame(() => {
        bar.style.width = width;
      });
    }
  });

  // 11. Project category filters (.filters button)
  const filterBtns = document.querySelectorAll('.filters button');
  const projectCards = document.querySelectorAll('[data-category]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter || 'all';
      projectCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // 12. Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thanks for subscribing!');
      newsletterForm.reset();
    });
  }

  // 13. Contact form character counter & validation
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const charCount = document.getElementById('charCount');
  const formStatus = document.getElementById('formStatus');

  if (messageInput && charCount) {
    const maxLength = Number(messageInput.getAttribute('maxlength')) || 500;
    const updateCount = () => {
      charCount.textContent = `${messageInput.value.length}/${maxLength}`;
    };
    messageInput.addEventListener('input', updateCount);
    updateCount();
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const subjectError = document.getElementById('subjectError');
      const messageError = document.getElementById('messageError');

      [nameError, emailError, subjectError, messageError].forEach((el) => {
        if (el) el.textContent = '';
      });
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.className = 'status';
      }

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameInput && !nameInput.value.trim()) {
        if (nameError) nameError.textContent = 'Please enter your full name.';
        isValid = false;
      }
      if (emailInput && !emailPattern.test(emailInput.value.trim())) {
        if (emailError) emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
      }
      if (subjectInput && !subjectInput.value.trim()) {
        if (subjectError) subjectError.textContent = 'Please enter a subject.';
        isValid = false;
      }
      if (messageInput && !messageInput.value.trim()) {
        if (messageError) messageError.textContent = 'Please enter a message.';
        isValid = false;
      }

      if (!isValid) {
        if (formStatus) {
          formStatus.textContent = 'Please fix the highlighted fields.';
          formStatus.classList.add('err');
        }
        return;
      }

      if (formStatus) {
        formStatus.textContent =
          'Contact form is not connected yet. Please email me at 23q71a0545@aietta.ac.in.';
      }
    });
  }

  // 14. Back-to-top button
  const backToTopBtn = document.getElementById('backToTop');
  const onScroll = () => {
    if (backToTopBtn) {
      backToTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
