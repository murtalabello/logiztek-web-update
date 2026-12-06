    (function () {
      'use strict';
      var html = document.documentElement;
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var mqStacked = window.matchMedia('(max-width: 900px)');
      var TRACKS = ['cloud', 'bookkeeping', 'equipment', 'growth'];
      var TOPIC_BY_TRACK = {
        cloud: 'Cloud & IT',
        bookkeeping: 'Bookkeeping',
        equipment: 'IT equipment (early access)',
        growth: 'Growth, training & financing'
      };
      var LEGACY_CONTACT = { 'contact-cloud': 'cloud', 'contact-bookkeeping': 'bookkeeping', 'contact-equipment': 'equipment', 'contact-growth': 'growth' };
      var header = document.querySelector('[data-header]');

      function $(sel, root) { return (root || document).querySelector(sel); }
      function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
      function setHash(hash) { try { history.replaceState(null, '', hash || window.location.pathname + window.location.search); } catch (e) {} }
      function scrollToEl(el) {
        if (!el) return;
        var offset = (header ? header.offsetHeight : 0) + 12;
        var top = el.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
      }

      /* ---------- Discipline tabs ---------- */
      var currentTrack = 'cloud';
      function goToTab(id) {
        if (TRACKS.indexOf(id) === -1) return false;
        currentTrack = id;
        TRACKS.forEach(function (t) {
          var el = document.getElementById(t);
          if (el) el.classList.toggle('active', t === id);
        });
        $$('.disc-tab').forEach(function (tab) {
          var on = tab.getAttribute('data-track') === id;
          tab.setAttribute('aria-selected', on ? 'true' : 'false');
          tab.tabIndex = on ? 0 : -1;
        });
        $$('.nav-trigger').forEach(function (btn) { btn.classList.toggle('is-current', btn.getAttribute('data-track') === id); });
        return true;
      }

      /* ---------- Service explorer (list + detail; accordion when stacked) ---------- */
      function selectService(svcId, opts) {
        var panel = document.getElementById(svcId);
        if (!panel || !panel.classList.contains('svc-panel')) return false;
        var track = panel.closest('.track');
        if (track) goToTab(track.id);
        var explorer = panel.closest('.explorer');
        $$('.svc-item', explorer).forEach(function (btn) {
          var on = btn.getAttribute('aria-controls') === svcId;
          btn.setAttribute('aria-selected', on ? 'true' : 'false');
          btn.setAttribute('aria-expanded', on ? 'true' : 'false');
          btn.tabIndex = on ? 0 : -1;
        });
        $$('.svc-panel', explorer).forEach(function (p) { p.classList.toggle('is-active', p.id === svcId); });
        if (opts && opts.focus) {
          var b = $('.svc-item[aria-controls="' + svcId + '"]', explorer);
          if (b) b.focus();
        }
        return true;
      }
      function collapseExplorer(explorer) {
        $$('.svc-item', explorer).forEach(function (btn, i) {
          btn.setAttribute('aria-selected', 'false');
          btn.setAttribute('aria-expanded', 'false');
          btn.tabIndex = i === 0 ? 0 : -1;
        });
        $$('.svc-panel', explorer).forEach(function (p) { p.classList.remove('is-active'); });
      }
      $$('.explorer').forEach(function (explorer) {
        var items = $$('.svc-item', explorer);
        items.forEach(function (btn, idx) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('aria-controls');
            if (mqStacked.matches && btn.getAttribute('aria-selected') === 'true') {
              collapseExplorer(explorer);
              return;
            }
            selectService(id);
            if (mqStacked.matches) {
              window.setTimeout(function () {
                var r = btn.getBoundingClientRect();
                if (r.top < (header ? header.offsetHeight : 0)) scrollToEl(btn);
              }, 30);
            }
          });
          btn.addEventListener('keydown', function (e) {
            var next = null;
            if (e.key === 'ArrowDown') next = items[(idx + 1) % items.length];
            else if (e.key === 'ArrowUp') next = items[(idx - 1 + items.length) % items.length];
            else if (e.key === 'Home') next = items[0];
            else if (e.key === 'End') next = items[items.length - 1];
            if (next) {
              e.preventDefault();
              selectService(next.getAttribute('aria-controls'), { focus: true });
            }
          });
        });
      });

      /* ---------- Mega-menus ---------- */
      var scrim = $('[data-scrim]');
      var triggers = $$('.nav-trigger');
      function closeMenus() {
        triggers.forEach(function (t) {
          t.setAttribute('aria-expanded', 'false');
          var p = document.getElementById(t.getAttribute('aria-controls'));
          if (p) p.classList.remove('is-open');
        });
        if (scrim) scrim.classList.remove('is-on');
      }
      triggers.forEach(function (t) {
        t.addEventListener('click', function () {
          var wasOpen = t.getAttribute('aria-expanded') === 'true';
          closeMenus();
          if (!wasOpen) {
            t.setAttribute('aria-expanded', 'true');
            var p = document.getElementById(t.getAttribute('aria-controls'));
            if (p) p.classList.add('is-open');
            if (scrim) scrim.classList.add('is-on');
          }
        });
      });
      if (scrim) scrim.addEventListener('click', closeMenus);
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.site-header')) closeMenus();
      });

      /* ---------- Mobile drawer ---------- */
      var drawer = $('#drawer');
      var menuBtn = $('[data-menu-open]');
      function openDrawer() {
        if (!drawer) return;
        drawer.classList.add('is-open');
        html.classList.add('modal-open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
        var first = $('.drawer-toggle', drawer);
        if (first) first.focus();
      }
      function closeDrawer() {
        if (!drawer || !drawer.classList.contains('is-open')) return;
        drawer.classList.remove('is-open');
        if (!$('.modal.is-open')) html.classList.remove('modal-open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      }
      if (menuBtn) menuBtn.addEventListener('click', openDrawer);
      $$('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
      $$('.drawer-toggle').forEach(function (b) {
        b.addEventListener('click', function () {
          b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
        });
      });

      /* ---------- Region ---------- */
      var REGIONS = [
        ['us', 'United States'], ['ng', 'Nigeria'], ['gb', 'United Kingdom'], ['ca', 'Canada'], ['intl', 'Other countries']
      ];
      function regionName(code) {
        for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i][0] === code) return REGIONS[i][1];
        return 'United States';
      }
      function currentRegion() { return html.getAttribute('data-region') || 'us'; }

      /* ---------- Language (Google Translate, driven by our own picker) ---------- */
      var LANGS = [
        ['en', 'English'], ['es', 'Español'], ['fr', 'Français'], ['pt', 'Português'],
        ['ar', 'العربية'], ['zh-CN', '中文（简体）'], ['ha', 'Hausa'], ['yo', 'Yorùbá'], ['ig', 'Igbo']
      ];
      function langName(code) {
        for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === code) return LANGS[i][1];
        return 'English';
      }
      function currentLang() {
        var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/;]+\/([^;]+)/);
        var code = m ? decodeURIComponent(m[1]) : 'en';
        for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === code) return code;
        return 'en';
      }
      function writeLangCookie(code) {
        var value = code === 'en' ? '' : '/en/' + code;
        var expiry = code === 'en' ? '; expires=Thu, 01 Jan 1970 00:00:00 GMT' : '; max-age=31536000';
        document.cookie = 'googtrans=' + value + '; path=/' + expiry;
        var host = window.location.hostname;
        if (host && host.indexOf('.') > 0 && !/^[\d.]+$/.test(host)) {
          var base = host.replace(/^www\./, '');
          document.cookie = 'googtrans=' + value + '; path=/; domain=.' + base + expiry;
          if (base !== host) document.cookie = 'googtrans=' + value + '; path=/; domain=' + host + expiry;
        }
      }
      var toast = $('[data-toast]');
      function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('is-on');
        window.setTimeout(function () { toast.classList.remove('is-on'); }, 6000);
      }
      function translationUnavailable() {
        writeLangCookie('en');
        var status = $('[data-lang-status]');
        if (status) status.textContent = 'Translation could not load right now, so the site is showing English.';
        showToast('Translation could not load right now — showing English.');
        refreshLocaleUI();
      }
      function loadTranslator() {
        window.googleTranslateElementInit = function () {
          try {
            new window.google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
          } catch (e) { translationUnavailable(); }
        };
        var s = document.createElement('script');
        s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        s.async = true;
        s.onerror = translationUnavailable;
        document.head.appendChild(s);
      }

      /* ---------- Locale UI (labels, phone format, Dallas time) ---------- */
      function refreshLocaleUI() {
        var region = currentRegion();
        var label = regionName(region) + ' · ' + langName(currentLang());
        $$('[data-locale-label]').forEach(function (el) { el.textContent = label; });
        $$('[data-region-name]').forEach(function (el) { el.textContent = regionName(region); });
        $$('[data-phone]').forEach(function (el) { el.textContent = region === 'us' ? '(469) 726-9610' : '+1 (469) 726-9610'; });
        $$('[data-region-list] .opt').forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-value') === region ? 'true' : 'false'); });
        var lang = currentLang();
        $$('[data-lang-list] .opt').forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-value') === lang ? 'true' : 'false'); });
      }
      function updateDallasTime() {
        var text = '—';
        try {
          text = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date());
        } catch (e) {}
        $$('[data-dallas-time]').forEach(function (el) { el.textContent = text; });
      }
      var CHECK = '<svg class="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>';
      function buildLocaleLists() {
        var rl = $('[data-region-list]');
        var ll = $('[data-lang-list]');
        if (rl) rl.innerHTML = REGIONS.map(function (r) {
          return '<button type="button" class="opt" role="radio" aria-checked="false" data-value="' + r[0] + '"><span>' + r[1] + '</span>' + CHECK + '</button>';
        }).join('');
        if (ll) ll.innerHTML = LANGS.map(function (l) {
          return '<button type="button" class="opt notranslate" translate="no" role="radio" aria-checked="false" data-value="' + l[0] + '" lang="' + l[0] + '"><span>' + l[1] + '</span>' + CHECK + '</button>';
        }).join('');
        $$('.opt', rl).forEach(function (b) {
          b.addEventListener('click', function () {
            var code = b.getAttribute('data-value');
            html.setAttribute('data-region', code);
            try { localStorage.setItem('logiztek-region', code); } catch (e) {}
            refreshLocaleUI();
          });
        });
        $$('.opt', ll).forEach(function (b) {
          b.addEventListener('click', function () {
            var code = b.getAttribute('data-value');
            if (code === currentLang()) return;
            writeLangCookie(code);
            window.location.reload();
          });
        });
      }

      /* ---------- Generic dialog helpers ---------- */
      var lastFocus = null;
      function openModal(modal, focusSel) {
        closeMenus();
        closeDrawer();
        lastFocus = document.activeElement;
        modal.classList.add('is-open');
        html.classList.add('modal-open');
        window.setTimeout(function () {
          var f = focusSel ? $(focusSel, modal) : null;
          (f || $('button, a, input, select, textarea', modal)).focus();
        }, 40);
      }
      function closeModal(modal) {
        if (!modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        if (!$('.modal.is-open') && !(drawer && drawer.classList.contains('is-open'))) html.classList.remove('modal-open');
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }

      var localeModal = $('#locale');
      $$('[data-open-locale]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (localeModal) openModal(localeModal, '[data-region-list] .opt[aria-checked="true"]');
        });
      });
      $$('[data-locale-close]').forEach(function (b) { b.addEventListener('click', function () { closeModal(localeModal); }); });

      /* ---------- Contact dialog ---------- */
      var contact = $('#contact');
      var form = $('[data-contact-form]');
      var topicSel = form ? form.elements.topic : null;
      function syncAccent() {
        if (!contact || !topicSel) return;
        var opt = topicSel.options[topicSel.selectedIndex];
        contact.setAttribute('data-track', (opt && opt.getAttribute('data-track')) || '');
      }
      function openContact(o) {
        if (!contact || !form) return;
        o = o || {};
        if (form.classList.contains('is-complete')) form.classList.remove('is-complete');
        if (o.track && TOPIC_BY_TRACK[o.track]) topicSel.value = TOPIC_BY_TRACK[o.track];
        form.elements.service.value = o.service || '';
        if (o.service && !form.elements.message.value.trim()) {
          form.elements.message.value = "I'm interested in " + o.service + '. ';
        }
        syncAccent();
        form.dataset.openedAt = String(Date.now());
        openModal(contact, topicSel.value ? '#c-name' : '#c-topic');
      }
      if (topicSel) topicSel.addEventListener('change', function () {
        syncAccent();
        form.elements.service.value = '';
        validateField(topicSel);
      });
      $$('[data-contact-close]').forEach(function (b) {
        b.addEventListener('click', function (e) { e.preventDefault(); closeModal(contact); });
      });
      $$('.modal').forEach(function (m) {
        m.addEventListener('click', function (e) { if (e.target === m) closeModal(m); });
      });

      /* ---------- Form validation + submit (same endpoint and anti-spam rules as before) ---------- */
      var MIN_FILL_MS = 3000;
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      function validationMessage(field) {
        var value = String(field.value || '').trim();
        if (field.name === 'topic' && !value) return 'Choose a topic.';
        if (field.name === 'name') {
          if (!value) return 'Enter your name.';
          if (value.length < 2 || !/[A-Za-z]/.test(value) || /^(.)\1+$/.test(value.replace(/\s/g, ''))) return 'Enter a valid name with at least 2 characters.';
        }
        if (field.name === 'email') {
          if (!value) return 'Enter your email address.';
          if (!emailPattern.test(value)) return 'Enter a valid email address.';
        }
        if (field.name === 'phone' && value && value.replace(/\D/g, '').length < 10) return 'Enter a phone number with at least 10 digits, or leave it blank.';
        if (field.name === 'message') {
          if (value.length < 10) return 'Enter at least 10 characters.';
          if (value.length > 1800) return 'Keep your message to 1800 characters or fewer.';
        }
        return '';
      }
      function validateField(field) {
        var msg = validationMessage(field);
        var box = field.closest('.form-field');
        var err = box ? $('[data-field-error]', box) : null;
        field.classList.toggle('is-invalid', Boolean(msg));
        field.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (err) err.textContent = msg;
        return !msg;
      }
      var FIELDS = ['topic', 'name', 'email', 'phone', 'message'];
      if (form) {
        FIELDS.forEach(function (n) {
          var f = form.elements[n];
          if (!f) return;
          f.addEventListener('blur', function () { validateField(f); });
          f.addEventListener('input', function () { if (f.classList.contains('is-invalid')) validateField(f); });
        });
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          var note = $('[data-form-note]', form);
          var submit = $('.form-submit', form);
          var openedAt = Number(form.dataset.openedAt || Date.now());
          note.className = 'form-note';
          var firstBad = null;
          FIELDS.forEach(function (n) {
            var f = form.elements[n];
            if (f && !validateField(f) && !firstBad) firstBad = f;
          });
          if (firstBad) {
            firstBad.focus();
            note.textContent = 'Please review the fields marked above.';
            note.classList.add('is-error');
            return;
          }
          var data = new FormData(form);
          var topic = String(data.get('topic') || '').trim();
          var service = String(data.get('service') || '').trim();
          var userMessage = String(data.get('message') || '').trim();
          var headerLines = ['Topic: ' + topic];
          if (service) headerLines.push('Service: ' + service);
          headerLines.push('Region: ' + regionName(currentRegion()));
          if (currentLang() !== 'en') headerLines.push('Site language: ' + langName(currentLang()));
          var payload = {
            name: String(data.get('name') || '').trim(),
            email: String(data.get('email') || '').trim(),
            phone: String(data.get('phone') || '').trim(),
            message: headerLines.join('\n') + '\n\n' + userMessage,
            website: String(data.get('website') || '').trim(),
            elapsedMs: 0
          };
          var delay = Math.max(0, MIN_FILL_MS - (Date.now() - openedAt));
          var label = submit.innerHTML;
          submit.disabled = true;
          submit.textContent = 'Sending…';
          note.textContent = delay ? 'Preparing your message…' : 'Sending your message securely…';
          window.setTimeout(function () {
            payload.elapsedMs = Math.max(MIN_FILL_MS, Date.now() - openedAt);
            note.textContent = 'Sending your message securely…';
            fetch('/api/contact', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: JSON.stringify(payload)
            }).then(function (res) {
              if (res.ok) {
                form.classList.add('is-complete');
                form.reset();
                form.elements.service.value = '';
                note.textContent = '';
                $$('.is-invalid', form).forEach(function (f) { f.classList.remove('is-invalid'); });
                $$('[data-field-error]', form).forEach(function (e) { e.textContent = ''; });
                syncAccent();
                return null;
              }
              return res.json().catch(function () { return {}; }).then(function (d) {
                var err = new Error(d.error || 'The message could not be sent. Please try again.');
                err.isHttpError = true;
                throw err;
              });
            }).catch(function (error) {
              note.className = 'form-note is-error';
              if (error.isHttpError) { note.textContent = error.message; return; }
              var subject = encodeURIComponent(topic + ' inquiry');
              var body = encodeURIComponent('Name: ' + payload.name + '\nEmail: ' + payload.email + '\nPhone: ' + (payload.phone || 'Not provided') + '\n\n' + payload.message);
              note.innerHTML = 'The network connection failed. <a href="mailto:info@logiztek.com?subject=' + subject + '&amp;body=' + body + '">Email info@logiztek.com instead</a>.';
            }).then(function () {
              submit.disabled = false;
              submit.innerHTML = label;
            });
          }, delay);
        });
      }

      /* ---------- In-page link routing ---------- */
      document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href^="#"]');
        if (!a) return;
        var id = a.getAttribute('href').slice(1);
        if (a.hasAttribute('data-contact') || id === 'contact' || LEGACY_CONTACT[id]) {
          e.preventDefault();
          openContact({ track: a.getAttribute('data-track') || LEGACY_CONTACT[id] || '', service: a.getAttribute('data-service') || '' });
          return;
        }
        if (TRACKS.indexOf(id) !== -1) {
          e.preventDefault();
          closeMenus(); closeDrawer();
          goToTab(id);
          if (!a.classList.contains('disc-tab')) scrollToEl($('#services'));
          setHash('#' + id);
          return;
        }
        if (id.indexOf('svc-') === 0 && document.getElementById(id)) {
          e.preventDefault();
          closeMenus(); closeDrawer();
          selectService(id);
          var target = mqStacked.matches ? $('.svc-item[aria-controls="' + id + '"]') : document.getElementById(id).closest('.track');
          scrollToEl(target);
          setHash('#' + id);
          return;
        }
        if (id === 'services') {
          e.preventDefault();
          closeMenus(); closeDrawer();
          scrollToEl($('#services'));
          return;
        }
        if (id === 'top') { closeMenus(); closeDrawer(); }
      });

      // Arrow keys across the discipline tabs
      var discTabs = $$('.disc-tab');
      discTabs.forEach(function (tab, i) {
        tab.addEventListener('keydown', function (e) {
          var n = null;
          if (e.key === 'ArrowRight') n = discTabs[(i + 1) % discTabs.length];
          if (e.key === 'ArrowLeft') n = discTabs[(i - 1 + discTabs.length) % discTabs.length];
          if (n) { e.preventDefault(); goToTab(n.getAttribute('data-track')); n.focus(); setHash('#' + n.getAttribute('data-track')); }
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var open = $('.modal.is-open');
        if (open) { closeModal(open); return; }
        if (drawer && drawer.classList.contains('is-open')) { closeDrawer(); if (menuBtn) menuBtn.focus(); return; }
        var t = $('.nav-trigger[aria-expanded="true"]');
        if (t) { closeMenus(); t.focus(); }
      });

      /* ---------- Theme toggle ---------- */
      var themeBtn = $('[data-theme-toggle]');
      function isDark() {
        var forced = html.getAttribute('data-theme');
        if (forced) return forced === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
      function syncThemeLabel() {
        if (!themeBtn) return;
        var dark = isDark();
        themeBtn.setAttribute('aria-pressed', String(dark));
        themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      }
      if (themeBtn) themeBtn.addEventListener('click', function () {
        var next = isDark() ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        try { localStorage.setItem('logiztek-theme', next); } catch (e) {}
        syncThemeLabel();
      });
      syncThemeLabel();

      /* ---------- Header shadow on scroll ---------- */
      var ticking = false;
      function onScroll() {
        if (header) header.classList.toggle('is-scrolled', window.pageYOffset > 8);
        ticking = false;
      }
      window.addEventListener('scroll', function () {
        if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
      }, { passive: true });
      onScroll();

      /* ---------- Initial state from the URL ---------- */
      buildLocaleLists();
      refreshLocaleUI();
      updateDallasTime();
      window.setInterval(updateDallasTime, 30000);
      if (currentLang() !== 'en') loadTranslator();

      var start = (window.location.hash || '').slice(1);
      goToTab('cloud');
      if (TRACKS.indexOf(start) !== -1) {
        goToTab(start);
        window.setTimeout(function () { scrollToEl($('#services')); }, 60);
      } else if (start.indexOf('svc-') === 0 && document.getElementById(start)) {
        selectService(start);
        window.setTimeout(function () { scrollToEl(document.getElementById(start).closest('.track')); }, 60);
      } else if (start === 'contact' || LEGACY_CONTACT[start]) {
        if (LEGACY_CONTACT[start]) goToTab(LEGACY_CONTACT[start]);
        setHash('');
        openContact({ track: LEGACY_CONTACT[start] || '' });
      }
      if (mqStacked.matches) {
        // On phones, start with every service collapsed so the list is scannable.
        $$('.explorer').forEach(collapseExplorer);
        if (start.indexOf('svc-') === 0) selectService(start);
      }
      // Side-by-side layout always needs one service showing in the detail pane.
      function ensureSelection() {
        if (mqStacked.matches) return;
        $$('.explorer').forEach(function (ex) {
          if (!ex.querySelector('.svc-panel.is-active')) {
            var first = ex.querySelector('.svc-item');
            if (first) {
              var keep = currentTrack;
              selectService(first.getAttribute('aria-controls'));
              goToTab(keep);
            }
          }
        });
      }
      if (mqStacked.addEventListener) mqStacked.addEventListener('change', ensureSelection);
      else if (mqStacked.addListener) mqStacked.addListener(ensureSelection);
    }());
