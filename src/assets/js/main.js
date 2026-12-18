document.addEventListener('DOMContentLoaded', () => {
  // Hero typewriter text — language-aware (base.njk sets <html lang="de|en">)
  const isDe = document.documentElement.lang === 'de';
  const HERO_LINE_1 = isDe ? 'Prokrastination' : 'Procrastination';
  const HERO_LINE_2 = isDe ? 'Digitale Ablenkung' : 'Digital Distraction';
  const HERO_LINE_3 = 'Foocus';

  // -1. Match hero typewriter line widths on mobile.
  // "Foocus" is much shorter than "Procrastination" / "Digital Distraction",
  // so on narrow screens it visually shrinks to a tiny fraction of the block
  // width. Scale each line's font-size (relative to line-1's) so all three
  // lines render at roughly the same on-screen width.
  // Re-run on resize (debounced): otherwise a line scaled down while the
  // window was narrow stays stuck at that size once the window widens again.
  function matchHeroLineWidths() {
      const line2 = document.querySelector('.line-2');
      const line3 = document.querySelector('.line-3');
      if (!line2 || !line3) return;

      if (window.innerWidth > 768) {
          // Back to the default fluid clamp() size from CSS.
          line2.style.fontSize = '';
          line3.style.fontSize = '';
          return;
      }

      const line1 = document.querySelector('.line-1');
      if (!line1) return;

      const baseStyle = getComputedStyle(line1);
      const baseFontSize = parseFloat(baseStyle.fontSize);
      const letterSpacing = parseFloat(baseStyle.letterSpacing) || 0;

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      ctx.font = `${baseStyle.fontWeight} ${baseFontSize}px ${baseStyle.fontFamily}`;

      function measure(text) {
          return ctx.measureText(text).width + letterSpacing * (text.length - 1);
      }

      const targetWidth = measure(HERO_LINE_1.toUpperCase());
      const scale2 = targetWidth / measure(HERO_LINE_2.toUpperCase());
      const scale3 = targetWidth / measure(HERO_LINE_3.toUpperCase());

      line2.style.fontSize = (baseFontSize * scale2) + 'px';
      line3.style.fontSize = (baseFontSize * scale3) + 'px';
  }

  matchHeroLineWidths();
  let heroLineResizeTimeout;
  window.addEventListener('resize', () => {
      clearTimeout(heroLineResizeTimeout);
      heroLineResizeTimeout = setTimeout(matchHeroLineWidths, 150);
  });

  // 0. Preloader Sequence
  const preloader = document.getElementById('preloader');
  if (preloader) {
      function runHeroAnimation() {
          if (typeof gsap === 'undefined') return;
          
          const tl = gsap.timeline({ delay: 0.5 });
          
          // Blinking cursors setup
          gsap.to('.type-cursor', { opacity: 0, ease: "power2.inOut", repeat: -1, yoyo: true, duration: 0.4 });
    
          tl.to('.line-1', { duration: 1.2, text: HERO_LINE_1, ease: "none" })
            .to('.strike-1', { 
                width: "104%", 
                duration: 0.4, 
                ease: "power2.inOut",
                onComplete: () => {
                    const c1 = document.querySelector('.cursor-1');
                    const c2 = document.querySelector('.cursor-2');
                    if (c1) c1.style.display = 'none';
                    if (c2) c2.style.display = 'inline-block';
                }
            }, "+=0.2")
            .to('.line-2', { duration: 1.5, text: HERO_LINE_2, ease: "none" })
            .to('.strike-2', { 
                width: "104%", 
                duration: 0.5, 
                ease: "power2.inOut",
                onComplete: () => {
                    const c2 = document.querySelector('.cursor-2');
                    const c3 = document.querySelector('.cursor-3');
                    if (c2) c2.style.display = 'none';
                    if (c3) c3.style.display = 'inline-block';
                }
            }, "+=0.2")
            .to('.line-3', { 
                duration: 0.8, 
                text: HERO_LINE_3,
                ease: "none",
                onComplete: () => {
                    const c3 = document.querySelector('.cursor-3');
                    if (c3) c3.style.display = 'none';
                }
            })
            .to('.hero-subtitle', { opacity: 1, duration: 1, ease: "power2.out" }, "+=0.3");
      }

      // Check if we've already shown the preloader in this session (this tab)
      if (sessionStorage.getItem('foocus_preloader_seen')) {
          preloader.style.display = 'none';
          runHeroAnimation();
      } else {
          sessionStorage.setItem('foocus_preloader_seen', 'true');
          
          const originalOverflow = document.body.style.overflow;
          document.body.style.overflow = 'hidden';
      
      const dotsOrder = [
          document.querySelector('.dot-150'), // 5 o'clock
          document.querySelector('.dot-210'), // 7 o'clock
          document.querySelector('.dot-270'), // 9 o'clock
          document.querySelector('.dot-330'), // 11 o'clock
          document.querySelector('.dot-30'),  // 1 o'clock
          document.querySelector('.dot-90')   // 3 o'clock (Orange)
      ];
      const cubeInterface = document.querySelector('.cube-interface');

      async function runPreloader() {
          // Initial wait so the user sees the empty state
          await new Promise(r => setTimeout(r, 400));
          
          for (let i = 0; i < dotsOrder.length; i++) {
              if (dotsOrder[i]) {
                  const delay = Math.random() * 900 + 100; // Random delay between 0.1s and 1s
                  await new Promise(r => setTimeout(r, delay));
                  
                  if (i === 5) {
                      dotsOrder[i].classList.add('active-orange');
                  } else {
                      dotsOrder[i].classList.add('active');
                  }
              }
          }
          
          // Wait exactly 1 second after the final orange dot
          await new Promise(r => setTimeout(r, 1000));
          
          // Ensure first section kicks off reveal animations early so it's visible through the hole
          const firstSection = document.querySelector('.hero.reveal');
          if (firstSection) firstSection.classList.add('active');
          
          preloader.classList.add('zooming');
          if (cubeInterface) cubeInterface.classList.add('zoom');
          
          // Wait for interface to scale up (2s transition)
          await new Promise(r => setTimeout(r, 2000));
          
          // Clean up
          preloader.style.display = 'none';
          document.body.style.overflow = originalOverflow;
          
          // Start the Hero typing animation once preloader finishes
          runHeroAnimation();
      }
      
      runPreloader();
      }
  } else {
      // Fallback if no preloader element exists
      if (typeof gsap !== 'undefined') {
          // Setup similar GSAP timeline
          const tl = gsap.timeline({ delay: 0.5 });
          gsap.to('.type-cursor', { opacity: 0, ease: "power2.inOut", repeat: -1, yoyo: true, duration: 0.4 });
          tl.to('.line-1', { duration: 1.2, text: HERO_LINE_1, ease: "none" })
            .to('.strike-1', { 
                width: "104%", 
                duration: 0.4, 
                ease: "power2.inOut",
                onComplete: () => {
                    const c1 = document.querySelector('.cursor-1');
                    const c2 = document.querySelector('.cursor-2');
                    if (c1) c1.style.display = 'none';
                    if (c2) c2.style.display = 'inline-block';
                }
            }, "+=0.2")
            .to('.line-2', { duration: 1.5, text: HERO_LINE_2, ease: "none" })
            .to('.strike-2', { 
                width: "104%", 
                duration: 0.5, 
                ease: "power2.inOut",
                onComplete: () => {
                    const c2 = document.querySelector('.cursor-2');
                    const c3 = document.querySelector('.cursor-3');
                    if (c2) c2.style.display = 'none';
                    if (c3) c3.style.display = 'inline-block';
                }
            }, "+=0.2")
            .to('.line-3', { 
                duration: 0.8, 
                text: HERO_LINE_3,
                ease: "none",
                onComplete: () => {
                    const c3 = document.querySelector('.cursor-3');
                    if (c3) c3.style.display = 'none';
                }
            })
            .to('.hero-subtitle', { opacity: 1, duration: 1, ease: "power2.out" }, "+=0.3");
      }
  }

  // Scroll animations removed as per request


  // 2. FAQ Accordion Logic
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      
      question.addEventListener('click', () => {
          // Close all other active items
          faqItems.forEach(otherItem => {
              if (otherItem !== item && otherItem.classList.contains('active')) {
                  otherItem.classList.remove('active');
              }
          });
          
          // Toggle current item
          item.classList.toggle('active');
      });
  });

  // 3. Hero Parallax Drift (Immersive Effect)
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      gsap.to('.hero', {
          yPercent: -300, // Doubled speed for a more dramatic parallax effect
          ease: "none",
          scrollTrigger: {
              start: 0, 
              end: () => window.innerHeight * 12.0, 
              scrub: true
          }
      });

      // Multi-layered Parallax for Hero Background
      gsap.to('.hero-blob', {
          yPercent: -50,
          force3D: true,
          scrollTrigger: { start: 0, end: "bottom top", scrub: 1.5 }
      });

      // Orange Window Parallax — the form content moves at 0.5x scroll speed,
      // making it appear "painted onto" the orange background layer.
      // MATH: fromTo y = -(H/2) → +(H/2) exactly halves the effective scroll speed.
      //       At 50% scroll progress (section center at viewport center), y = 0
      //       → content is perfectly centred exactly when you're mid-section.
      const ow = document.querySelector('.orange-window');
      if (ow) {
          const owContainer = ow.querySelector('.container');
          gsap.fromTo(owContainer, 
              { yPercent: -60 },
              {
                  yPercent: 60,
                  ease: "none",
                  scrollTrigger: {
                      trigger: ow,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true // No inertia, direct scroll lock
                  }
              }
          );
      }
  }



  // 4b. Mobile Nav Toggle (hamburger menu)
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
          const isOpen = navLinks.classList.toggle('mobile-open');
          navToggle.classList.toggle('active', isOpen);
          navToggle.setAttribute('aria-expanded', String(isOpen));
      });

      // Close the menu after tapping a link inside it
      navLinks.querySelectorAll('a').forEach((link) => {
          link.addEventListener('click', () => {
              navLinks.classList.remove('mobile-open');
              navToggle.classList.remove('active');
              navToggle.setAttribute('aria-expanded', 'false');
          });
      });
  }

  // 4b. Launch sign-up (Brevo, double opt-in)
  // Sends the form in the background so the visitor stays on the page and
  // sees the "check your inbox" note. If the request itself fails (offline,
  // blocked), fall back to a normal form post to Brevo.
  const signupForm = document.getElementById('launch-signup');
  if (signupForm && window.fetch) {
      const message = signupForm.querySelector('.signup-message');
      const button = signupForm.querySelector('button[type="submit"]');

      const showMessage = (text, isError) => {
          message.textContent = text;
          message.classList.toggle('is-error', isError);
          message.hidden = false;
      };

      signupForm.addEventListener('submit', (event) => {
          event.preventDefault();
          button.disabled = true;
          message.hidden = true;

          const action = signupForm.action;
          const url = action + (action.includes('?') ? '&' : '?') + 'isAjax=1';

          fetch(url, { method: 'POST', body: new FormData(signupForm) })
              .then((response) => response.json())
              .then((result) => {
                  if (result && result.success) {
                      showMessage(signupForm.dataset.success, false);
                      signupForm.reset();
                  } else {
                      showMessage(signupForm.dataset.error, true);
                  }
                  button.disabled = false;
              })
              .catch(() => {
                  button.disabled = false;
                  signupForm.submit();
              });
      });
  }

  // 5. Sticky Header Entrance Logic
  // Header starts off-screen (see CSS transform: -160px).
  // It slides in once we scroll past a threshold.
  const header = document.querySelector('.main-header');
  if (header) {
      let lastScrollY = window.scrollY;

      const checkScroll = () => {
          const currentScrollY = window.scrollY;
          const isMobile = window.innerWidth <= 768;

          if (currentScrollY <= 800) {
              header.classList.remove('header-visible');
          } else if (isMobile && !navLinks.classList.contains('mobile-open')) {
              // On mobile the pill header eats a lot of screen space, so hide
              // it while scrolling down and only bring it back when the user
              // scrolls up (even slightly) — nav stays reachable without
              // permanently taking up room. Never hide it while the hamburger
              // menu itself is open.
              if (currentScrollY > lastScrollY) {
                  header.classList.remove('header-visible');
              } else {
                  header.classList.add('header-visible');
              }
          } else {
              header.classList.add('header-visible');
          }

          lastScrollY = currentScrollY;
      };

      // Run once on load
      checkScroll();
      // And on scroll
      window.addEventListener('scroll', checkScroll);
  }

  // 6. Smooth Scroll for Internal Links
  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
          const href = this.getAttribute('href');
          const targetId = href.includes('#') ? '#' + href.split('#')[1] : null;

          if (targetId) {
              const targetElement = document.querySelector(targetId);
              if (targetElement) {
                  e.preventDefault();
                  
                  // Use GSAP for a "slidie" custom duration
                  gsap.to(window, {
                      duration: 1.5,
                      scrollTo: {
                          y: targetElement,
                          offsetY: 80 // Adjust for sticky header if needed
                      },
                      ease: "power4.inOut"
                  });
              }
          }
      });
  });

});
