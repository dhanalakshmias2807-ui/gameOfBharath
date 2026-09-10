/* ==========================================================================
   INDIA VECTOR POLITICAL MAP INTERACTION ENGINE
   Includes: hover tooltips, region click routing,
             Karnataka (kar.mp4) & Punjab (pun.mp4) video overlays
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

    /* ── DOM References ──────────────────────────────────────────────────── */
    const mapTooltip = document.getElementById('mapTooltip');
    const mapGlobalScore = document.getElementById('mapGlobalScore');
    if (mapGlobalScore) {
        const score = parseInt(localStorage.getItem('bharath_player_score') || '0', 10);
        mapGlobalScore.textContent = score.toLocaleString();
    }

    // Karnataka overlay elements
    const karnatakaModal       = document.getElementById('videoOverlayModal');
    const karnatakaVideo       = document.getElementById('karnatakaIntroVideo');
    const skipKarnatakaBtn     = document.getElementById('skipVideoBtn');
    const karnatakaProgressBar = document.getElementById('videoProgressBar');

    // Punjab overlay elements
    const punjabModal       = document.getElementById('punjabVideoOverlayModal');
    const punjabVideo       = document.getElementById('punjabIntroVideo');
    const skipPunjabBtn     = document.getElementById('skipPunjabVideoBtn');
    const punjabProgressBar = document.getElementById('punjabVideoProgressBar');


    /* ====================================================================== *
     *  GENERIC VIDEO OVERLAY HELPERS
     *  A single pair of functions parameterised by modal/video/destination
     *  to avoid copy-pasting logic for each region.
     * ====================================================================== */

    /**
     * Opens a region video overlay and starts playback from frame 0.
     * @param {HTMLElement} modal   – the overlay <div>
     * @param {HTMLVideoElement} video – the <video> element inside
     */
    function openVideoOverlay(modal, video) {
        if (!modal || !video) return;

        // Reset to the beginning and reload so it always plays fresh
        video.currentTime = 0;
        video.load();

        // Show the overlay
        modal.classList.add('is-visible');

        // Attempt autoplay
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                console.warn('Video autoplay was blocked by the browser policy.');
            });
        }
    }

    /**
     * Closes a region video overlay and navigates to the destination page.
     * @param {HTMLElement}      modal       – the overlay <div>
     * @param {HTMLVideoElement} video       – the <video> element inside
     * @param {string}           destination – URL to navigate to
     */
    function closeVideoOverlay(modal, video, destination) {
        if (!modal || !video) {
            window.location.href = destination;
            return;
        }

        // Pause immediately
        video.pause();

        // Fade out
        modal.classList.remove('is-visible');

        // Navigate after the CSS transition (550 ms defined in map.css)
        setTimeout(() => {
            window.location.href = destination;
        }, 560);
    }


    /* ====================================================================== *
     *  KARNATAKA — open / close wrappers
     * ====================================================================== */
    function openKarnatakaVideo() {
        openVideoOverlay(karnatakaModal, karnatakaVideo);
    }

    function closeKarnatakaVideo() {
        closeVideoOverlay(karnatakaModal, karnatakaVideo, 'karnataka.html');
    }

    // Progress bar — Karnataka
    if (karnatakaVideo && karnatakaProgressBar) {
        karnatakaVideo.addEventListener('timeupdate', () => {
            if (karnatakaVideo.duration > 0) {
                karnatakaProgressBar.style.width =
                    `${(karnatakaVideo.currentTime / karnatakaVideo.duration) * 100}%`;
            }
        });
        karnatakaVideo.addEventListener('ended', closeKarnatakaVideo);
    }

    // Skip button — Karnataka
    if (skipKarnatakaBtn) {
        skipKarnatakaBtn.addEventListener('click', () => {
            if (typeof playSound === 'function') playSound('chime');
            closeKarnatakaVideo();
        });
    }

    // Backdrop click — Karnataka
    if (karnatakaModal) {
        karnatakaModal.addEventListener('click', (e) => {
            if (e.target === karnatakaModal) closeKarnatakaVideo();
        });
    }


    /* ====================================================================== *
     *  PUNJAB — open / close wrappers
     * ====================================================================== */
    function openPunjabVideo() {
        openVideoOverlay(punjabModal, punjabVideo);
    }

    function closePunjabVideo() {
        closeVideoOverlay(punjabModal, punjabVideo, 'punjab.html');
    }

    // Progress bar — Punjab
    if (punjabVideo && punjabProgressBar) {
        punjabVideo.addEventListener('timeupdate', () => {
            if (punjabVideo.duration > 0) {
                punjabProgressBar.style.width =
                    `${(punjabVideo.currentTime / punjabVideo.duration) * 100}%`;
            }
        });
        punjabVideo.addEventListener('ended', closePunjabVideo);
    }

    // Skip button — Punjab
    if (skipPunjabBtn) {
        skipPunjabBtn.addEventListener('click', () => {
            if (typeof playSound === 'function') playSound('chime');
            closePunjabVideo();
        });
    }

    // Backdrop click — Punjab
    if (punjabModal) {
        punjabModal.addEventListener('click', (e) => {
            if (e.target === punjabModal) closePunjabVideo();
        });
    }


    /* ====================================================================== *
     *  GLOBAL KEYBOARD — Escape closes whichever overlay is open
     * ====================================================================== */
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (karnatakaModal && karnatakaModal.classList.contains('is-visible')) {
            closeKarnatakaVideo();
        } else if (punjabModal && punjabModal.classList.contains('is-visible')) {
            closePunjabVideo();
        }
    });


    /* ====================================================================== *
     *  MAP TOOLTIP – follows the cursor
     * ====================================================================== */
    document.addEventListener('mousemove', (e) => {
        if (mapTooltip && mapTooltip.classList.contains('active')) {
            mapTooltip.style.left = `${e.clientX + 16}px`;
            mapTooltip.style.top  = `${e.clientY + 16}px`;
        }
    });


    /* ====================================================================== *
     *  SVG STATE PATHS – hover & click
     * ====================================================================== */
    document.querySelectorAll('.state-path').forEach(path => {

        // Tooltip on hover
        path.addEventListener('mouseenter', () => {
            if (!mapTooltip) return;
            mapTooltip.textContent = path.dataset.name || 'Indian Realm';
            mapTooltip.classList.add('active');
        });

        path.addEventListener('mouseleave', () => {
            if (mapTooltip) mapTooltip.classList.remove('active');
        });

        // Click routing
        path.addEventListener('click', () => {
            if (path.classList.contains('active-state')) {
                if (typeof playSound === 'function') playSound('chime');

                if (path.id === 'svg-karnataka') {
                    openKarnatakaVideo();          // ← KARNATAKA VIDEO OVERLAY
                } else if (path.id === 'svg-punjab') {
                    openPunjabVideo();             // ← PUNJAB VIDEO OVERLAY
                }
            } else {
                if (typeof playSound === 'function') playSound('error');
                showLockedAlert(path.dataset.name);
            }
        });
    });


    /* ====================================================================== *
     *  MAP PIN MARKERS
     * ====================================================================== */
    const pinPunjab    = document.getElementById('pinPunjabMarker');
    const pinKarnataka = document.getElementById('pinKarnatakaMarker');

    if (pinPunjab) {
        pinPunjab.addEventListener('click', () => {
            if (typeof playSound === 'function') playSound('chime');
            openPunjabVideo();                     // ← PUNJAB VIDEO OVERLAY
        });
    }

    if (pinKarnataka) {
        pinKarnataka.addEventListener('click', () => {
            if (typeof playSound === 'function') playSound('chime');
            openKarnatakaVideo();                  // ← KARNATAKA VIDEO OVERLAY
        });
    }


    /* ====================================================================== *
     *  SIDEBAR REGION CARDS
     * ====================================================================== */
    const cardKarnataka = document.getElementById('cardKarnataka');
    const cardPunjab    = document.getElementById('cardPunjab');

    if (cardKarnataka) {
        cardKarnataka.addEventListener('click', () => {
            if (typeof playSound === 'function') playSound('chime');
            openKarnatakaVideo();                  // ← KARNATAKA VIDEO OVERLAY
        });
    }

    if (cardPunjab) {
        cardPunjab.addEventListener('click', () => {
            if (typeof playSound === 'function') playSound('chime');
            openPunjabVideo();                     // ← PUNJAB VIDEO OVERLAY
        });
    }


    /* ====================================================================== *
     *  LOCKED REGION CARDS
     * ====================================================================== */
    document.querySelectorAll('.region-card.locked').forEach(card => {
        card.addEventListener('click', () => {
            if (typeof playSound === 'function') playSound('error');
            showLockedAlert(card.querySelector('h3')?.textContent);
        });
    });


    /* ====================================================================== *
     *  LOCKED ALERT HELPER
     * ====================================================================== */
    function showLockedAlert(regionName) {
        const name = regionName || 'This province';
        alert(`${name} is sealed by ancient temporal barriers.\nComplete active chapters to unlock!`);
    }

});
