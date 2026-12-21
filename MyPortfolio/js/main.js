/* ==========================================================================
   Aishwarya J M — Multi-Page Portfolio, Resume, Bio-data & Registration JS
   Built with jQuery + JavaScript (ES6+)
   ========================================================================== */

(function ($) {
  'use strict';

  var CERT_STORAGE_KEY = 'aishwarya_certificates_v2';

  // Verified certificates uploaded by Aishwarya J M
  var DEFAULT_CERTIFICATES = [
    {
      id: 'cert_automathon_2026',
      title: 'AUTOMATHON 2.0 – Building AI Agents!',
      issuer: 'Dept. of CSE (AI & ML), Malnad College of Engineering, Hassan (with Gemini & IIC)',
      category: 'ai',
      date: '2026-11-12',
      credentialId: 'MCE-AIML-2026',
      description: 'Certificate of Participation awarded to Aishwarya J M for successfully participating in AUTOMATHON 2.0 – Building AI Agents! held on 11-11-2026 and 12-11-2026.',
      imageData: 'assets/cert-automathon.jpg',
      credentialUrl: ''
    },
    {
      id: 'cert_codestorm_2026',
      title: 'CODESTORM-2026 (November Edition)',
      issuer: 'GDG on Campus • Dept. of CSE, Rajeev Institute of Technology, Hassan',
      category: 'hackathon',
      date: '2026-11-18',
      credentialId: 'CS26161',
      description: 'Certificate of Participation presented to Aishwarya J M (4RA24CS002) for participating in CODESTORM-2026 organized by GDG on Campus, RIT Hassan on 18 November 2026.',
      imageData: 'assets/cert-codestorm.jpg',
      credentialUrl: ''
    }
  ];

  $(document).ready(function () {
    initMobileMenu();
    initTypingEffect();
    initScrollReveal();
    initSkillBars();
    initFilterButtons();
    initProjectModal();
    initCertificatesPage();
    initPrintAndCopy();
    initFooterUtilities();
  });

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Menu (jQuery)
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    var $toggle = $('#nav-toggle');
    var $navLinks = $('#nav-links');
    if (!$toggle.length || !$navLinks.length) return;

    function closeMenu() {
      $toggle.removeClass('open').attr('aria-expanded', 'false');
      $navLinks.removeClass('open');
    }

    $toggle.on('click', function () {
      var isOpen = !$navLinks.hasClass('open');
      $navLinks.toggleClass('open', isOpen);
      $toggle.toggleClass('open', isOpen).attr('aria-expanded', String(isOpen));
    });

    $navLinks.find('a').on('click', closeMenu);

    $(document).on('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    $(document).on('click', function (e) {
      if (!$(e.target).closest('.site-header').length) closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Typing Animation (Home Page)
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    var $target = $('#typing-text');
    if (!$target.length) return;

    var phrases = [
      'CSE Student (5th Semester)',
      'EduPath Project Developer',
      'AI Chatbot & Adobe Firefly Explorer',
      'HTML, CSS, JS, jQuery & PHP Builder'
    ];

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      $target.text(phrases[0]);
      return;
    }

    var wordIdx = 0;
    var charIdx = 0;
    var deleting = false;

    function tick() {
      var current = phrases[wordIdx];
      charIdx = deleting ? charIdx - 1 : charIdx + 1;
      $target.text(current.substring(0, charIdx));

      var delay = deleting ? 45 : 80;
      if (!deleting && charIdx === current.length) {
        delay = 1600;
        deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % phrases.length;
        delay = 350;
      }
      window.setTimeout(tick, delay);
    }

    tick();
  }

  /* ------------------------------------------------------------------------
     3. Scroll-Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var $elements = $('.reveal');
    if (!$elements.length) return;

    if (!('IntersectionObserver' in window)) {
      $elements.addClass('visible');
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).addClass('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    $elements.each(function () {
      observer.observe(this);
    });
  }

  /* ------------------------------------------------------------------------
     4. Animated Skill Progress Bars (jQuery)
     ------------------------------------------------------------------------ */
  function initSkillBars() {
    var $bars = $('.skill-fill[data-progress]');
    if (!$bars.length) return;

    function animateBar(el) {
      var $bar = $(el);
      var target = Math.min(100, Math.max(0, Number($bar.data('progress')) || 0));
      $bar.css('width', target + '%');
      $bar.closest('.skill-item').find('.skill-percent').text(target + '%');
    }

    if (!('IntersectionObserver' in window)) {
      $bars.each(function () { animateBar(this); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateBar(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    $bars.each(function () {
      observer.observe(this);
    });
  }

  /* ------------------------------------------------------------------------
     5. Category Filter Buttons (Projects & Skills Pages via jQuery)
     ------------------------------------------------------------------------ */
  function initFilterButtons() {
    var $buttons = $('.filter-btn[data-filter]');
    var $items = $('.filterable-card');
    if (!$buttons.length || !$items.length) return;

    $buttons.on('click', function () {
      var $btn = $(this);
      var filter = String($btn.data('filter'));

      $buttons.removeClass('active').attr('aria-pressed', 'false');
      $btn.addClass('active').attr('aria-pressed', 'true');

      $items.each(function () {
        var $card = $(this);
        var categories = String($card.data('category') || '').split(/\s+/);
        var show = filter === 'all' || categories.indexOf(filter) !== -1;
        if (show) {
          $card.removeClass('hidden-item').hide().fadeIn(220);
        } else {
          $card.addClass('hidden-item');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Project Details Modal (Projects Page via jQuery)
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    var $overlay = $('#project-modal');
    var $triggers = $('[data-project-id]');
    if (!$overlay.length || !$triggers.length) return;

    var projects = {
      edupath: {
        title: 'EduPath — Student Career & Education Guidance System',
        category: 'GitHub Project • Web & Guidance System',
        summary:
          'EduPath is a student career and education guidance system that matches learner interests and skills with suitable degree streams, academic roadmaps, and higher-education options.',
        highlights: [
          'Matches student interests, strengths, and skill profiles to appropriate degree streams.',
          'Provides clear information on degree pathways, core subjects, and skill recommendations.',
          'Built with clean web technologies (HTML5, CSS3, JavaScript, jQuery) and structured logic.',
          'Designed to help school and undergraduate students make informed academic decisions.'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'GitHub'],
        githubUrl: 'https://github.com/Aishwarya813'
      },
      fireflyChatbot: {
        title: 'AI Chatbot — Powered with Adobe Firefly Creative AI',
        category: 'AI Chatbot • Adobe Firefly Tool',
        summary:
          'An interactive AI chatbot project paired with Adobe Firefly as an AI creative tool to assist users with conversational guidance, prompt refinement, and generative visual ideation.',
        highlights: [
          'Interactive conversational interface for user questions and guided prompt suggestions.',
          'Integrates Adobe Firefly workflows to transform user ideas into refined creative prompts and visual concepts.',
          'Responsive front-end design with smooth jQuery-powered chat interactions.',
          'Demonstrates practical application of modern generative AI tools in web projects.'
        ],
        tech: ['Adobe Firefly', 'AI Chatbot', 'HTML5', 'CSS3', 'JavaScript', 'jQuery'],
        githubUrl: ''
      }
    };

    var lastTrigger = null;

    function closeModal() {
      $overlay.removeClass('open');
      $('body').css('overflow', '');
      if (lastTrigger) $(lastTrigger).trigger('focus');
    }

    $triggers.on('click', function () {
      var id = $(this).data('project-id');
      var data = projects[id];
      if (!data) return;

      lastTrigger = this;
      $('#modal-category').text(data.category);
      $('#modal-title').text(data.title);
      $('#modal-summary').text(data.summary);

      var $list = $('#modal-highlights').empty();
      data.highlights.forEach(function (item) {
        $list.append($('<li>').text(item));
      });

      var $tags = $('#modal-tags').empty();
      data.tech.forEach(function (t) {
        $tags.append($('<span class="tag">').text(t));
      });

      $overlay.addClass('open');
      $('body').css('overflow', 'hidden');
      $('#modal-close').trigger('focus');
    });

    $('#modal-close').on('click', closeModal);
    $overlay.on('click', function (e) {
      if (e.target === $overlay[0]) closeModal();
    });
    $(document).on('keydown', function (e) {
      if (e.key === 'Escape' && $overlay.hasClass('open')) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     7. Certificates Gallery, Preview & Add Certificate (Certificates Page)
     ------------------------------------------------------------------------ */
  function initCertificatesPage() {
    var $grid = $('#certificates-grid');
    if (!$grid.length) return;

    var activeFilter = 'all';
    var lastTrigger = null;
    var categoryNames = {
      web: 'Web Dev',
      ai: 'AI & Agents',
      python: 'Python & SQL',
      hackathon: 'Hackathon',
      other: 'Other'
    };

    function loadCerts() {
      try {
        var raw = localStorage.getItem(CERT_STORAGE_KEY);
        if (!raw) {
          localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(DEFAULT_CERTIFICATES));
          return DEFAULT_CERTIFICATES.slice();
        }
        var parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : DEFAULT_CERTIFICATES.slice();
      } catch (err) {
        return DEFAULT_CERTIFICATES.slice();
      }
    }

    function saveCerts(list) {
      try {
        localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(list));
      } catch (err) {
        alert('Could not save certificate in browser storage (file may be too large).');
      }
    }

    function formatDate(str) {
      if (!str) return 'Completed';
      var d = new Date(str);
      if (isNaN(d.getTime())) return str;
      return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    }

    function render() {
      var all = loadCerts();
      var filtered = activeFilter === 'all'
        ? all
        : all.filter(function (c) { return c.category === activeFilter; });

      $grid.empty();
      $('#certificates-empty').toggle(filtered.length === 0);

      filtered.forEach(function (cert) {
        var $card = $('<article class="card cert-card reveal visible">');
        var $thumb = $('<div class="cert-thumb-wrap">');

        if (cert.imageData) {
          $thumb.append($('<img>').attr({ src: cert.imageData, alt: cert.title + ' certificate' }));
        } else {
          var icon = cert.category === 'ai' ? '✨' : cert.category === 'web' ? '🌐' : '🏅';
          $thumb.append(
            $('<div class="cert-badge-art">')
              .append($('<span class="cert-icon-lg" aria-hidden="true">').text(icon))
              .append($('<span class="cert-issuer-tag">').text(categoryNames[cert.category] || 'Certificate'))
          );
        }

        var $body = $('<div class="cert-body">');
        $body.append($('<p class="project-meta">').text((categoryNames[cert.category] || 'Certificate') + ' • ' + formatDate(cert.date)));
        $body.append($('<h3>').text(cert.title));
        $body.append($('<p>').text('Issued by ' + cert.issuer));

        var $tags = $('<div class="tag-list">');
        $tags.append($('<span class="tag">').text(categoryNames[cert.category] || 'Certificate'));
        if (cert.credentialId) {
          $tags.append($('<span class="tag tag-purple">').text('ID: ' + cert.credentialId));
        }

        var $footer = $('<div class="card-footer">');
        var $viewBtn = $('<button type="button" class="btn btn-primary btn-sm">View Certificate</button>');
        $viewBtn.on('click', function () {
          openCertModal(cert, this);
        });
        $footer.append($viewBtn);

        var $delBtn = $('<button type="button" class="btn btn-danger btn-sm">Remove</button>');
        $delBtn.on('click', function () {
          var updated = loadCerts().filter(function (c) { return c.id !== cert.id; });
          saveCerts(updated);
          render();
        });
        $footer.append($delBtn);

        $body.append($tags, $footer);
        $card.append($thumb, $body);
        $grid.append($card);
      });
    }

    function openCertModal(cert, triggerEl) {
      lastTrigger = triggerEl;
      $('#cert-modal-category').text(categoryNames[cert.category] || 'Certificate');
      $('#cert-modal-title').text(cert.title);
      $('#cert-modal-issuer').text('Issued by ' + cert.issuer + ' • ' + formatDate(cert.date));
      $('#cert-modal-desc').text(cert.description || 'Academic and technical achievement certificate.');

      if (cert.credentialId) {
        $('#cert-modal-id').text('Credential ID: ' + cert.credentialId).show();
      } else {
        $('#cert-modal-id').hide();
      }

      if (cert.imageData) {
        $('#cert-modal-img').attr({ src: cert.imageData, alt: cert.title }).show();
      } else {
        $('#cert-modal-img').hide();
      }

      if (cert.credentialUrl && /^https?:\/\//i.test(cert.credentialUrl)) {
        $('#cert-modal-link').attr('href', cert.credentialUrl).css('display', 'inline-flex');
      } else {
        $('#cert-modal-link').hide();
      }

      $('#cert-modal').addClass('open');
      $('body').css('overflow', 'hidden');
      $('#cert-modal-close').trigger('focus');
    }

    function closeCertModal() {
      $('#cert-modal').removeClass('open');
      $('body').css('overflow', '');
      if (lastTrigger) $(lastTrigger).trigger('focus');
    }

    $('.cert-filter-btn').on('click', function () {
      activeFilter = String($(this).data('filter'));
      $('.cert-filter-btn').removeClass('active').attr('aria-pressed', 'false');
      $(this).addClass('active').attr('aria-pressed', 'true');
      render();
    });

    $('#cert-modal-close').on('click', closeCertModal);
    $('#cert-modal').on('click', function (e) {
      if (e.target === this) closeCertModal();
    });

    // Add Certificate Form
    $('#open-add-cert-btn').on('click', function () {
      $('#add-cert-modal').addClass('open');
      $('body').css('overflow', 'hidden');
    });

    $('#add-cert-close').on('click', function () {
      $('#add-cert-modal').removeClass('open');
      $('body').css('overflow', '');
    });

    $('#add-cert-form').on('submit', function (e) {
      e.preventDefault();
      var title = $.trim($('#cert-title-input').val());
      var issuer = $.trim($('#cert-issuer-input').val());
      var category = $('#cert-category-input').val();
      var date = $('#cert-date-input').val();
      var credId = $.trim($('#cert-id-input').val());
      var credUrl = $.trim($('#cert-url-input').val());
      var desc = $.trim($('#cert-desc-input').val());
      var fileInput = $('#cert-file-input')[0];

      if (!title || !issuer) {
        alert('Please enter both Certificate Title and Issuing Organization.');
        return;
      }

      var saveEntry = function (imageData) {
        var list = loadCerts();
        list.unshift({
          id: 'cert_' + Date.now(),
          title: title,
          issuer: issuer,
          category: category,
          date: date,
          credentialId: credId,
          credentialUrl: credUrl,
          description: desc,
          imageData: imageData || ''
        });
        saveCerts(list);
        $('#add-cert-form')[0].reset();
        $('#add-cert-modal').removeClass('open');
        $('body').css('overflow', '');
        render();
      };

      if (fileInput && fileInput.files && fileInput.files[0]) {
        var reader = new FileReader();
        reader.onload = function (ev) {
          saveEntry(ev.target.result);
        };
        reader.readAsDataURL(fileInput.files[0]);
      } else {
        saveEntry('');
      }
    });

    $('#reset-certs-btn').on('click', function () {
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(DEFAULT_CERTIFICATES));
      render();
    });

    render();
  }

  /* ------------------------------------------------------------------------
     8. Print & Copy Helpers
     ------------------------------------------------------------------------ */
  function initPrintAndCopy() {
    $('[data-print]').on('click', function () {
      window.print();
    });

    $('[data-copy]').on('click', function () {
      var $btn = $(this);
      var value = String($btn.data('copy'));
      var original = $btn.text();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          $btn.text('Copied!');
          window.setTimeout(function () { $btn.text(original); }, 1800);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Footer Year & Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initFooterUtilities() {
    $('#current-year').text(String(new Date().getFullYear()));

    var $backToTop = $('#back-to-top');
    if (!$backToTop.length) return;

    $(window).on('scroll', function () {
      $backToTop.toggleClass('show', $(window).scrollTop() > 320);
    });

    $backToTop.on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 450);
    });
  }
})(jQuery);
