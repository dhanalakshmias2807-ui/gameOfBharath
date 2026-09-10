/* ==========================================================================
   ANTI-GRAVITY BACKGROUND SANSKRIT CANVAS ENGINE
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const bgCanvas = document.getElementById('bg-canvas');
    if (!bgCanvas) return;
    const bgCtx = bgCanvas.getContext('2d');

    let w = bgCanvas.width = window.innerWidth;
    let h = bgCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        w = bgCanvas.width = window.innerWidth;
        h = bgCanvas.height = window.innerHeight;
    });

    const sanskritGlyphs = ['ॐ', 'श्री', 'धर्म', 'कर्म', 'सत्य', 'मोक्ष', 'वीर', 'जय', 'ज्ञान', 'तेज', 'शक्ति', 'योग', 'अमर'];
    const bgParticles = [];

    for (let i = 0; i < 55; i++) {
        bgParticles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            size: Math.random() * 14 + 10,
            glyph: sanskritGlyphs[Math.floor(Math.random() * sanskritGlyphs.length)],
            vy: -(Math.random() * 0.6 + 0.3),
            vx: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.5 + 0.2,
            color: '#e6c670'
        });
    }

    function animateBgCanvas() {
        bgCtx.clearRect(0, 0, w, h);
        bgParticles.forEach(p => {
            p.y += p.vy;
            p.x += p.vx;
            if (p.y < -30) { p.y = h + 20; p.x = Math.random() * w; }
            bgCtx.save();
            bgCtx.globalAlpha = p.alpha;
            bgCtx.font = `${p.size}px "Noto Serif Devanagari", serif`;
            bgCtx.fillStyle = p.color;
            bgCtx.shadowColor = '#ffd700';
            bgCtx.shadowBlur = 8;
            bgCtx.fillText(p.glyph, p.x, p.y);
            bgCtx.restore();
        });
        requestAnimationFrame(animateBgCanvas);
    }
    animateBgCanvas();
});
