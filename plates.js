/* AIMAN — Organic Social Media editorial plates & image mounter.
   Exposes window.MEDIA (manifest) and window.Plates (renderer). */
(function () {
  var SANS = '"Inter Tight","Helvetica Neue",Helvetica,Arial,sans-serif';
  var SERIF = 'Georgia,"Times New Roman",serif';

  /* ---------------- manifest ---------------- */
  var MEDIA = {};
  function add(key, kind, palette, ratio, title, subtitle, alt) {
    MEDIA[key] = {
      imageUrl: null,
      kind: kind,
      palette: palette,
      ratio: ratio,
      title: title,
      subtitle: subtitle,
      alt: alt || title
    };
  }

  var PAL = {
    sora: ['#E8E2D6', '#D4CBB8', '#1F1D1B', '#5D6352'],
    verve: ['#EAE5DC', '#8F5320', '#2D2621', '#B8C4BC'],
    sable: ['#DFD6C7', '#9A6C3B', '#282724', '#585645'],
    noor: ['#EBE3D5', '#A44D2B', '#266C8A', '#7A543E'],
    lume: ['#E5E6E8', '#882447', '#202124', '#B47E7A'],
    kora: ['#E4DDD1', '#8F6248', '#2B221D', '#7D8285'],
    aiman: ['#E6C1EC', '#171111', '#3A2C3C', '#F7F3F8']
  };

  /* Atelier Sora */
  add('sora-hero', 'grid3x3', PAL.sora, 3 / 4, 'Atelier Sora', 'SS25 Linen Tailoring · IG & FB', 'Atelier Sora linen tailoring editorial cover');
  add('sora-grid', 'grid3x3', PAL.sora, 4 / 5, '3×3 Grid Architecture', 'Atelier Sora · 9-Tile Rhythm', 'Nine-tile Instagram profile grid balancing linen tailoring and negative space');
  add('sora-reel', 'reel', PAL.sora, 9 / 14, '00–02s Movement Hook', '240gsm Belgian Linen Drape', '9:16 Instagram Reel storyboard opening on linen movement in natural light');
  add('sora-calendar', 'calendar', PAL.sora, 4 / 3, '30-Day Editorial Calendar', '4 Reels · 3 Carousels · Daily Stories', 'Rolling 30-day organic Instagram and Facebook content calendar');
  add('sora-carousel', 'carousel', PAL.sora, 4 / 5, '3 Ways to Style Linen', 'Slide 01 / 06 · 4.9% Save Rate', '4:5 save-driven styling carousel spread for Atelier Sora');
  add('sora-fb', 'facebook', PAL.sora, 4 / 3, 'Facebook Lookbook Essay', 'Atelier Sora · Collector Notes', 'Native Facebook multi-photo editorial album and garment notes');
  add('sora-insights', 'metrics', PAL.sora, 16 / 10, '+214% Organic Reach', '90-Day Non-Follower Growth · $0 Ads', 'Organic reach and save-rate progression chart over ninety days');

  /* Verve Botanical */
  add('verve-hero', 'grid3x3', PAL.verve, 1, 'Verve Botanical', 'Clean Clinical Skincare · IG & FB', 'Verve Botanical frosted amber glass serum on travertine');
  add('verve-fbclub', 'facebook', PAL.verve, 16 / 10, 'Facebook Ritual Club', '3,400 Members · 64% Weekly Active', 'Verve Botanical Facebook Group weekly routine check-in thread');
  add('verve-reel', 'reel', PAL.verve, 9 / 14, 'AM / PM Damp-Skin Reset', '1.8M Organic Views · 61% Completion', '9:16 skincare routine education Reel with macro dropper timing');
  add('verve-carousel', 'carousel', PAL.verve, 4 / 5, 'Ingredient Layering Map', 'Slide 01 / 07 · Clean Skincare', 'Saveable 4:5 skincare layering cheat-sheet carousel');
  add('verve-dms', 'story', PAL.verve, 4 / 5, 'DM Question Bank Loop', 'Inbox to Weekly Reels Pipeline', 'Instagram Story Q&A and DM routine consultation sequence');
  add('verve-calendar', 'calendar', PAL.verve, 4 / 3, 'Weekly Skincare Cadence', 'Mon FB Check-In · Wed Reel · Fri Guide', 'Weekly Instagram and Facebook community content rhythm');
  add('verve-retention', 'metrics', PAL.verve, 16 / 10, '1.8M Organic Views', '68% Non-Follower Discovery · 12 Mo', 'Twelve-month organic Reel views and Facebook Group membership growth');

  /* Sable Parfums */
  add('sable-hero', 'grid3x3', PAL.sable, 4 / 3, 'Sable Parfums', 'Niche Fragrance House · IG & FB', 'Sable Parfums smoked-glass bottle on cream limestone plinth');
  add('sable-story', 'story', PAL.sable, 9 / 14, '14-Day Scent Countdown', '82% Story Completion · 3.2× Replies', 'Five-frame Instagram Story launch arc with fragrance mood polls');
  add('sable-dossier', 'carousel', PAL.sable, 4 / 5, 'Scent Dossier No. 04', 'Green Fig · Limestone · Smoked Cedar', '4:5 editorial Scent Dossier carousel breaking down fragrance notes');
  add('sable-reel', 'reel', PAL.sable, 9 / 14, 'Sensory Studio Sound', '1.4× Replays · Zero Trend Audio', '9:16 sensory fragrance Reel with natural glass and mist pacing');
  add('sable-grid', 'grid3x3', PAL.sable, 4 / 5, 'Warm Stone Profile Grid', 'Sable Parfums · IG Cohesion', 'Nine-tile fragrance grid pairing smoked glass with limestone textures');
  add('sable-fb', 'facebook', PAL.sable, 4 / 3, 'Perfumer’s Notebook', 'Long-Form Facebook Scent Essay', 'Native Facebook Perfumer’s Notebook storytelling post');
  add('sable-launch', 'metrics', PAL.sable, 16 / 10, '412 Waitlist Signups', '+186% Profile Visits · $0 Paid Ads', 'Organic launch waitlist and Story reply uplift across seasonal drops');

  /* Noor Living */
  add('noor-hero', 'grid3x3', PAL.noor, 3 / 4, 'Noor Living', 'Resortwear & Objects · IG & FB', 'Noor Living draped terracotta silk beside stoneware vessel');
  add('noor-grid', 'grid3x3', PAL.noor, 4 / 5, 'Sunlit Table & Wardrobe', '3-Column Colour Grid Harmony', 'Nine-tile Instagram grid uniting terracotta silk and ceramic tableware');
  add('noor-fb', 'facebook', PAL.noor, 4 / 3, 'Sunday Hosting Essay', '5.4% Facebook Page Engagement', 'Native Facebook weekend hosting essay with multi-photo layout');
  add('noor-ugc', 'carousel', PAL.noor, 4 / 5, '36 Gifted Creator Collabs', 'Boutique Hotels & Ceramicists', 'Instagram Collab post series with coastal tastemakers and stylists');
  add('noor-story', 'story', PAL.noor, 9 / 14, 'Packing Light for Five Days', 'Interactive Mobile Lookbook', 'Instagram Story packing guide and DM styling concierge sequence');
  add('noor-calendar', 'calendar', PAL.noor, 4 / 3, 'Dual-Platform Rhythm', 'IG Visual Discovery + FB Salon', 'Cross-platform monthly publishing matrix for Instagram and Facebook');
  add('noor-growth', 'metrics', PAL.noor, 16 / 10, '+148% Follower Growth', '92% DMs Replied Under 2 Hrs', 'Six-month organic follower growth and Facebook engagement trajectory');

  /* Lumé Cosmetics */
  add('lume-hero', 'grid3x3', PAL.lume, 3 / 4, 'Lumé Cosmetics', 'Editorial Colour & Lip · IG & FB', 'Lumé Cosmetics rose-taupe and berry swatches on brushed tray');
  add('lume-reel', 'reel', PAL.lume, 9 / 14, '9-Second Swatch Loop', '118% Watch Time · 2.4M Views', 'Looping 9:16 daylight macro lip-tint swatch Reel storyboard');
  add('lume-swatches', 'carousel', PAL.lume, 4 / 5, '6 Shades in Direct Daylight', 'Pinned Shade-Match Carousel', '4:5 pinned shade comparison carousel across real skin undertones');
  add('lume-creators', 'grid3x3', PAL.lume, 4 / 5, '64 Micro-Creator Mailers', '81% Organic Post Rate · $0 Fees', 'Grid of gifted micro-creator unboxing and shade-try-on collabs');
  add('lume-comments', 'facebook', PAL.lume, 4 / 3, 'Comment Shade-Matching', '1,900+ Undertone Consultations', 'Live Instagram and Facebook comment section undertone consultation');
  add('lume-carousel', 'carousel', PAL.lume, 4 / 5, '02 Rose-Taupe vs 05 Berry', '4.1× Share-to-Like Ratio', 'Side-by-side editorial shade guide built for friend-chat shares');
  add('lume-insights', 'metrics', PAL.lume, 16 / 10, '2.4M Organic Launch Views', 'IG Reels + FB Reels Discovery', 'Launch-month organic Reels views split across Instagram and Facebook');

  /* Kora Knitwear */
  add('kora-hero', 'lookbook', PAL.kora, 4 / 5, 'Kora Knitwear', 'AW24 Merino · IG & FB Circle', 'Kora Knitwear editorial slow-fashion capsule grid and merino lookbook plate');
  add('kora-carousel', 'carousel', PAL.kora, 4 / 5, '10-Winter Merino Care', 'Slide 01 / 07 · 6.1% Save Rate', 'Seven-slide 4:5 merino care and storage editorial carousel');
  add('kora-grid', 'grid3x3', PAL.kora, 4 / 5, 'Four-Pillar Profile Grid', 'Craft · Styling · Care · Owners', 'Nine-tile slow-fashion Instagram grid structured across four pillars');
  add('kora-fb', 'facebook', PAL.kora, 4 / 3, 'Facebook Care Circle', '280+ Owner Knitwear Stories', 'Kora Knitwear Facebook community circle featuring 5-year-old worn knits');
  add('kora-calendar', 'calendar', PAL.kora, 4 / 3, 'Autumn/Winter Cadence', 'Zero Drop Fatigue · 7 Months', 'Four-pillar weekly organic content schedule for slow fashion');
  add('kora-story', 'story', PAL.kora, 9 / 14, 'Fit & Layering Polls', 'Direct Customer Spec Feedback', 'Instagram Story knitwear fit poll and owner archive highlights');
  add('kora-metrics', 'metrics', PAL.kora, 16 / 10, '+165% Carousel Saves', '4.6% FB Rate · 34% Owner UGC', 'Year-over-year organic save rate and community UGC growth');

  /* Studio Desk */
  add('studio-desk', 'calendar', PAL.aiman, 3 / 4, 'Aiman Studio Desk', 'Organic Content Direction', 'Aiman’s studio desk with moodboards, Polaroids, notebook and smartphone');

  /* Content Formats & Reels Gallery Plates */
  add('fmt-reel-hook', 'reel', PAL.sora, 9 / 13, 'FM-01 · Editorial Hook Reel', '9:16 · 74% 3-Sec Hold Rate', '9:16 Editorial Movement & Hook Reel preview frame');
  add('fmt-carousel-lookbook', 'carousel', PAL.kora, 4 / 5, 'FM-02 · Lookbook Carousel', '4:5 · 4.9% Avg Save Rate', '4:5 Save-Driven Editorial Carousel preview frame');
  add('fmt-reel-beauty', 'reel', PAL.lume, 9 / 13, 'FM-03 · Macro Texture Loop', '9:16 · 118% Watch Time', '9:16 Looping Beauty Macro Texture Reel preview frame');
  add('fmt-story-arc', 'story', PAL.sable, 9 / 13, 'FM-04 · 24-Hr Story Arc', '9:16 · 82% Frame Completion', '9:16 Soft-Sell Instagram Story Arc preview frame');
  add('fmt-fb-community', 'facebook', PAL.verve, 4 / 5, 'FM-05 · FB Essay & Thread', '4:5 · 5.4% Native Engagement', 'Facebook Community & Editorial Essay Thread preview frame');
  add('fmt-grid-cadence', 'grid3x3', PAL.noor, 4 / 5, 'FM-06 · 3×3 Grid Cadence', '4:5 · +186% Profile Conversion', '3×3 Instagram Visual Grid Architecture preview frame');

  /* Archive rows */
  for (var a = 0; a < 6; a++) {
    add('archive-' + a, 'archive', PAL.aiman, 4 / 3, 'Archive Retainer', 'Instagram & Facebook', 'Archived organic social media retainer');
  }

  /* ---------------- canvas helpers ---------------- */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      var x = t;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function font(px, w, fam) { return (w || 400) + ' ' + Math.max(8, px).toFixed(1) + 'px ' + (fam || SANS); }
  function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function strokeRect(c, x, y, w, h, col, lw) { c.strokeStyle = col; c.lineWidth = lw || 1; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); }
  function text(c, s, x, y, px, col, opt) {
    opt = opt || {};
    c.save();
    c.font = font(px, opt.w, opt.fam);
    c.fillStyle = col;
    c.textAlign = opt.align || 'left';
    c.textBaseline = opt.base || 'alphabetic';
    c.fillText(s, x, y);
    c.restore();
  }
  function grain(c, w, h, r) {
    var n = Math.min(3600, Math.floor((w * h) / 220));
    for (var i = 0; i < n; i++) {
      c.fillStyle = (r() > 0.5 ? 'rgba(0,0,0,' : 'rgba(255,255,255,') + (0.025 + r() * 0.035) + ')';
      c.fillRect(r() * w, r() * h, 1, 1);
    }
  }
  function lines(c, x, y, w, count, lh, col, r) {
    c.fillStyle = col;
    for (var i = 0; i < count; i++) {
      var lw = i === count - 1 ? w * (0.4 + r() * 0.35) : w * (0.8 + r() * 0.18);
      c.fillRect(x, y + i * lh, lw, Math.max(1.5, lh * 0.3));
    }
  }

  /* ---------------- social-native plate renderers ---------------- */
  function drawGrid3x3(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, p[0]);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.08;
    text(c, 'INSTAGRAM PROFILE · 3×3 CADENCE', pad, pad + 10, Math.max(9, w * 0.026), p[2], { w: 500 });
    text(c, 'ORGANIC GRID', w - pad, pad + 10, Math.max(9, w * 0.024), p[3], { align: 'right' });

    var top = pad + 26, foot = pad + 30;
    var availW = w - pad * 2, availH = h - top - foot;
    var gap = Math.max(5, Math.min(w, h) * 0.018);
    var cellW = (availW - gap * 2) / 3;
    var cellH = (availH - gap * 2) / 3;
    var tileCols = [p[2], p[1], p[3], p[1], p[0], p[2], p[3], p[2], p[1]];
    var tags = ['PIN 01', 'REEL', 'CAROUSEL', 'TEXTURES', 'EDITORIAL', 'REEL', 'DETAIL', 'SAVES', 'LOOKBOOK'];

    for (var i = 0; i < 9; i++) {
      var col = i % 3, row = Math.floor(i / 3);
      var cx = pad + col * (cellW + gap), cy = top + row * (cellH + gap);
      rect(c, cx, cy, cellW, cellH, tileCols[i]);
      strokeRect(c, cx, cy, cellW, cellH, 'rgba(23,17,17,0.18)', 1);
      var dark = tileCols[i] === p[2] || tileCols[i] === p[3];
      var fg = dark ? '#F7F5F0' : '#171111';
      // Minimal editorial inner composition
      if (i % 3 === 0) {
        c.strokeStyle = fg; c.globalAlpha = 0.25; c.beginPath();
        c.arc(cx + cellW * 0.5, cy + cellH * 0.52, Math.min(cellW, cellH) * 0.24, 0, Math.PI * 2);
        c.stroke(); c.globalAlpha = 1;
      } else if (i % 3 === 1) {
        rect(c, cx + cellW * 0.18, cy + cellH * 0.22, cellW * 0.64, cellH * 0.54, dark ? 'rgba(255,255,255,0.12)' : 'rgba(23,17,17,0.08)');
      } else {
        c.strokeStyle = fg; c.globalAlpha = 0.28; c.beginPath();
        c.moveTo(cx + cellW * 0.16, cy + cellH * 0.72); c.lineTo(cx + cellW * 0.84, cy + cellH * 0.28);
        c.stroke(); c.globalAlpha = 1;
      }
      text(c, '0' + (i + 1), cx + 7, cy + 15, Math.max(8, cellW * 0.11), fg);
      text(c, tags[i], cx + 7, cy + cellH - 8, Math.max(7, cellW * 0.085), fg);
    }

    text(c, m.title, pad, h - pad * 0.5, Math.max(10, w * 0.036), p[2], { w: 500 });
    text(c, m.subtitle, w - pad, h - pad * 0.5, Math.max(9, w * 0.025), p[3], { align: 'right' });
  }

  function drawReel(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, p[2]);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.07;

    // 9:16 editorial safe-zone frame
    var fw = Math.min(w - pad * 2, (h - pad * 2.4) * 0.62);
    var fh = h - pad * 2.2;
    var fx = (w - fw) / 2, fy = pad * 0.9;

    rect(c, fx, fy, fw, fh, p[0]);
    strokeRect(c, fx, fy, fw, fh, p[1], 1.5);

    // Top Reel bar + progress beats
    var barY = fy + 14;
    for (var b = 0; b < 3; b++) {
      var bw = (fw - 36) / 3;
      rect(c, fx + 12 + b * (bw + 6), barY, bw, 2.5, b === 0 ? p[2] : 'rgba(23,17,17,0.22)');
    }
    text(c, '9:16 REEL', fx + 12, barY + 20, Math.max(9, fw * 0.042), p[2], { w: 600 });
    text(c, 'ORGANIC', fx + fw - 12, barY + 20, Math.max(8, fw * 0.036), p[3], { align: 'right' });

    // Central visual frame block
    var artY = fy + fh * 0.14, artH = fh * 0.48;
    rect(c, fx + 14, artY, fw - 28, artH, p[1]);
    // Geometric editorial lighting bar
    c.fillStyle = 'rgba(255,255,255,0.22)';
    c.beginPath();
    c.moveTo(fx + 14, artY);
    c.lineTo(fx + fw * 0.58, artY);
    c.lineTo(fx + fw * 0.34, artY + artH);
    c.lineTo(fx + 14, artY + artH);
    c.closePath();
    c.fill();

    // Play triangle indicator
    var pcx = fx + fw / 2, pcy = artY + artH / 2, pr = Math.min(fw, artH) * 0.13;
    c.strokeStyle = p[0]; c.lineWidth = 1.5;
    c.beginPath(); c.arc(pcx, pcy, pr, 0, Math.PI * 2); c.stroke();
    c.fillStyle = p[0];
    c.beginPath();
    c.moveTo(pcx - pr * 0.28, pcy - pr * 0.42);
    c.lineTo(pcx + pr * 0.46, pcy);
    c.lineTo(pcx - pr * 0.28, pcy + pr * 0.42);
    c.closePath(); c.fill();

    // Safe-zone on-screen hook card
    var capY = artY + artH + 20;
    text(c, 'HOOK · 00–02s', fx + 14, capY, Math.max(8, fw * 0.036), p[3], { w: 500 });
    text(c, m.title, fx + 14, capY + fw * 0.095, Math.max(11, fw * 0.068), p[2], { w: 500 });
    text(c, m.subtitle, fx + 14, capY + fw * 0.17, Math.max(9, fw * 0.044), p[3]);

    // Timing strip at bottom
    var footY = fy + fh - 38;
    c.strokeStyle = 'rgba(23,17,17,0.2)';
    c.beginPath(); c.moveTo(fx + 14, footY - 10); c.lineTo(fx + fw - 14, footY - 10); c.stroke();
    text(c, '00s HOOK', fx + 14, footY + 6, Math.max(8, fw * 0.034), p[2]);
    text(c, '04s PROOF', fx + fw * 0.5, footY + 6, Math.max(8, fw * 0.034), p[2], { align: 'center' });
    text(c, '12s LOOP', fx + fw - 14, footY + 6, Math.max(8, fw * 0.034), p[2], { align: 'right' });
  }

  function drawCarousel(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, p[0]);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.08;

    // Two overlapping editorial 4:5 carousel cards
    var cw = w * 0.64, ch = Math.min(h * 0.68, cw * 1.2);
    var x1 = pad, y1 = pad * 1.1;
    var x2 = w - pad - cw * 0.72, y2 = h - pad - ch * 0.86;

    // Back card (Slide 02)
    rect(c, x2, y2, cw * 0.72, ch * 0.86, p[2]);
    strokeRect(c, x2, y2, cw * 0.72, ch * 0.86, p[2], 1);
    text(c, 'SLIDE 02 / 06', x2 + 12, y2 + 22, Math.max(8, w * 0.025), p[0]);
    lines(c, x2 + 12, y2 + 38, cw * 0.54, 6, 10, 'rgba(255,255,255,0.28)', r);

    // Front card (Slide 01)
    rect(c, x1, y1, cw, ch, '#F8F5F0');
    strokeRect(c, x1, y1, cw, ch, p[2], 1.2);
    text(c, 'SLIDE 01 · 4:5 CAROUSEL', x1 + 14, y1 + 22, Math.max(8, w * 0.024), p[3], { w: 500 });
    rect(c, x1 + 14, y1 + 34, cw - 28, ch * 0.44, p[1]);
    text(c, m.title, x1 + 14, y1 + 34 + ch * 0.57, Math.max(12, cw * 0.088), p[2], { w: 500 });
    text(c, m.subtitle, x1 + 14, y1 + 34 + ch * 0.68, Math.max(9, cw * 0.05), p[3]);

    // Carousel pagination dots
    var dotY = y1 + ch - 18;
    for (var d = 0; d < 6; d++) {
      c.fillStyle = d === 0 ? p[2] : 'rgba(23,17,17,0.25)';
      c.beginPath(); c.arc(x1 + 18 + d * 10, dotY, d === 0 ? 3 : 2, 0, Math.PI * 2); c.fill();
    }
    text(c, 'SWIPE →', x1 + cw - 14, dotY + 3, Math.max(8, w * 0.024), p[2], { align: 'right', w: 500 });
  }

  function drawStory(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, p[0]);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.07;

    // 3 sequenced 9:16 story frames side by side
    var gap = Math.max(8, w * 0.03);
    var sw = (w - pad * 2 - gap * 2) / 3;
    var sh = Math.min(h - pad * 3.1, sw * 1.72);
    var sy = pad * 1.35;
    var labels = ['01 MOOD', '02 POLL', '03 DM CTA'];
    var bgs = [p[2], p[1], '#F7F4EF'];

    text(c, '24-HOUR INSTAGRAM STORY ARC', pad, pad * 0.9, Math.max(9, w * 0.028), p[2], { w: 500 });
    for (var i = 0; i < 3; i++) {
      var sx = pad + i * (sw + gap);
      rect(c, sx, sy, sw, sh, bgs[i]);
      strokeRect(c, sx, sy, sw, sh, p[2], 1);
      var dark = i < 2;
      var fg = dark ? '#F7F4EF' : p[2];
      // Story progress ticks
      for (var k = 0; k < 4; k++) {
        var tw = (sw - 18) / 4;
        rect(c, sx + 6 + k * (tw + 2), sy + 8, tw, 2, k <= i ? fg : (dark ? 'rgba(255,255,255,0.28)' : 'rgba(23,17,17,0.2)'));
      }
      text(c, labels[i], sx + 8, sy + 26, Math.max(7, sw * 0.1), fg, { w: 500 });

      if (i === 1) {
        // Interactive poll sticker wireframe
        var px = sx + sw * 0.12, pw = sw * 0.76, py = sy + sh * 0.44;
        rect(c, px, py, pw, sh * 0.24, '#F7F4EF');
        text(c, 'WHICH NOTE?', px + pw / 2, py + sh * 0.08, Math.max(7, sw * 0.095), p[2], { align: 'center', w: 600 });
        rect(c, px + 6, py + sh * 0.12, pw - 12, sh * 0.04, p[0]);
        rect(c, px + 6, py + sh * 0.175, pw - 12, sh * 0.04, p[2]);
      } else if (i === 2) {
        rect(c, sx + sw * 0.12, sy + sh * 0.24, sw * 0.76, sh * 0.34, p[3]);
        rect(c, sx + sw * 0.12, sy + sh * 0.72, sw * 0.76, sh * 0.11, p[2]);
        text(c, 'REPLY IN DM', sx + sw / 2, sy + sh * 0.79, Math.max(7, sw * 0.095), '#F7F4EF', { align: 'center', w: 500 });
      } else {
        c.strokeStyle = 'rgba(255,255,255,0.32)';
        c.beginPath(); c.arc(sx + sw / 2, sy + sh * 0.52, sw * 0.24, 0, Math.PI * 2); c.stroke();
      }
    }

    text(c, m.title, pad, h - pad * 0.75, Math.max(11, w * 0.04), p[2], { w: 500 });
    text(c, m.subtitle, pad, h - pad * 0.25, Math.max(9, w * 0.028), p[3]);
  }

  function drawFacebook(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, '#F5F2EC');
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.075;
    strokeRect(c, pad * 0.5, pad * 0.5, w - pad, h - pad, 'rgba(23,17,17,0.2)', 1);

    // Header row
    text(c, 'FACEBOOK PAGE & GROUP · NATIVE POST', pad, pad + 14, Math.max(8, w * 0.024), p[3], { w: 600 });
    text(c, '0% PAID BOOST', w - pad, pad + 14, Math.max(8, w * 0.023), p[2], { align: 'right' });
    c.strokeStyle = 'rgba(23,17,17,0.16)';
    c.beginPath(); c.moveTo(pad, pad + 24); c.lineTo(w - pad, pad + 24); c.stroke();

    // Long-form editorial headline + lead
    text(c, m.title, pad, pad + 52, Math.max(13, w * 0.052), p[2], { w: 500 });
    lines(c, pad, pad + 64, w - pad * 2, 2, 10, 'rgba(23,17,17,0.42)', r);

    // Multi-photo Facebook album grid (1 wide + 2 below)
    var gy = pad + 94, gh = Math.max(60, h - gy - pad - 54), gw = w - pad * 2;
    var leftW = gw * 0.56, rightW = gw - leftW - 6;
    rect(c, pad, gy, leftW, gh, p[1]);
    rect(c, pad + leftW + 6, gy, rightW, (gh - 6) / 2, p[2]);
    rect(c, pad + leftW + 6, gy + (gh - 6) / 2 + 6, rightW, (gh - 6) / 2, p[3]);

    // Discussion & community metric strip
    var fy = h - pad - 18;
    c.strokeStyle = 'rgba(23,17,17,0.18)';
    c.beginPath(); c.moveTo(pad, fy - 18); c.lineTo(w - pad, fy - 18); c.stroke();
    text(c, m.subtitle, pad, fy, Math.max(9, w * 0.028), p[2], { w: 500 });
    text(c, 'COMMENTS · SHARES · SAVES', w - pad, fy, Math.max(8, w * 0.022), p[3], { align: 'right' });
  }

  function drawCalendar(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, p[0]);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.075;
    text(c, m.title, pad, pad + 14, Math.max(12, w * 0.044), p[2], { w: 500 });
    text(c, m.subtitle, w - pad, pad + 14, Math.max(9, w * 0.025), p[3], { align: 'right' });

    var days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    var slots = [
      ['FB CLUB', 'IG REEL', 'STORIES', 'CAROUSEL', 'IG REEL', 'STORIES', 'FB ESSAY'],
      ['CAROUSEL', 'STORIES', 'IG REEL', 'FB THREAD', 'STORIES', 'COLLAB', 'REST'],
      ['IG REEL', 'DM Q&A', 'CAROUSEL', 'IG REEL', 'FB ALBUM', 'STORIES', 'RECAP']
    ];
    var gx = pad, gy = pad + 34, gw = w - pad * 2, gh = h - gy - pad;
    var cw = gw / 7, rh = (gh - 22) / 3;

    for (var d = 0; d < 7; d++) {
      text(c, days[d], gx + d * cw + 4, gy + 12, Math.max(8, w * 0.021), p[3], { w: 600 });
    }
    for (var row = 0; row < 3; row++) {
      for (var col = 0; col < 7; col++) {
        var cx = gx + col * cw, cy = gy + 22 + row * rh;
        var label = slots[row][col];
        var hot = label === 'IG REEL' || label === 'FB ESSAY' || label === 'FB CLUB';
        rect(c, cx + 2, cy + 2, cw - 4, rh - 4, hot ? p[2] : '#F7F4EF');
        strokeRect(c, cx + 2, cy + 2, cw - 4, rh - 4, 'rgba(23,17,17,0.2)', 1);
        text(c, label, cx + 6, cy + rh * 0.56, Math.max(7, cw * 0.16), hot ? '#F7F4EF' : p[2], { w: 500 });
      }
    }
  }

  function drawMetrics(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, p[2]);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.08;
    text(c, 'ORGANIC PERFORMANCE REPORT · ZERO PAID ADS', pad, pad + 10, Math.max(9, w * 0.022), p[0], { w: 500 });
    text(c, m.title, pad, pad + h * 0.22, Math.max(18, w * 0.075), '#FFFFFF', { w: 500 });
    text(c, m.subtitle, pad, pad + h * 0.31, Math.max(10, w * 0.028), p[0]);

    // Clean Swiss organic compounding curve
    var gx = pad, gy = h * 0.44, gw = w - pad * 2, gh = h * 0.42;
    c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 1;
    for (var g = 0; g <= 3; g++) {
      var ly = gy + (gh * g) / 3;
      c.beginPath(); c.moveTo(gx, ly); c.lineTo(gx + gw, ly); c.stroke();
    }
    var pts = [0.84, 0.76, 0.68, 0.64, 0.52, 0.41, 0.28, 0.18, 0.08];
    c.strokeStyle = p[0]; c.lineWidth = 2.5;
    c.beginPath();
    pts.forEach(function (v, i) {
      var px = gx + (gw * i) / (pts.length - 1), py = gy + gh * v;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    });
    c.stroke();
    pts.forEach(function (v, i) {
      var px = gx + (gw * i) / (pts.length - 1), py = gy + gh * v;
      c.fillStyle = i === pts.length - 1 ? '#FFFFFF' : p[1];
      c.beginPath(); c.arc(px, py, i === pts.length - 1 ? 5 : 3.5, 0, Math.PI * 2); c.fill();
    });
    text(c, 'MONTH 01', gx, gy + gh + 20, Math.max(8, w * 0.02), 'rgba(255,255,255,0.65)');
    text(c, 'COMPOUNDING ORGANIC REACH', gx + gw / 2, gy + gh + 20, Math.max(8, w * 0.02), 'rgba(255,255,255,0.65)', { align: 'center' });
    text(c, 'CURRENT', gx + gw, gy + gh + 20, Math.max(8, w * 0.02), '#FFFFFF', { align: 'right' });
  }

  function drawLookbook(c, w, h, m, r) {
    var p = m.palette;
    rect(c, 0, 0, w, h, p[0]);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.085;
    strokeRect(c, pad * 0.5, pad * 0.5, w - pad, h - pad, p[2], 1);

    text(c, 'AW24 · ORGANIC CAPSULE PLAYBOOK', pad, pad + 14, Math.max(9, w * 0.026), p[2], { w: 500 });
    text(c, 'IG + FB', w - pad, pad + 14, Math.max(9, w * 0.024), p[3], { align: 'right' });

    // Woven merino geometric knit band motif
    var artY = pad + 32, artH = h * 0.52, artW = w - pad * 2;
    rect(c, pad, artY, artW, artH, p[2]);
    var cols = 10, rows = 8, cw = artW / cols, rh = artH / rows;
    for (var ry = 0; ry < rows; ry++) {
      for (var rx = 0; rx < cols; rx++) {
        var fill = (rx + ry) % 3 === 0 ? p[1] : ((rx + ry) % 2 === 0 ? p[3] : 'rgba(228,221,209,0.22)');
        rect(c, pad + rx * cw + 3, artY + ry * rh + 3, cw - 6, rh - 6, fill);
      }
    }
    // Centered editorial knitwear card inset
    var iw = artW * 0.56, ih = artH * 0.44;
    rect(c, pad + (artW - iw) / 2, artY + (artH - ih) / 2, iw, ih, p[0]);
    text(c, 'KORA', w / 2, artY + artH * 0.52, Math.max(18, iw * 0.22), p[2], { align: 'center', fam: SERIF });
    text(c, 'MERINO CARE & CIRCLE', w / 2, artY + artH * 0.64, Math.max(8, iw * 0.065), p[3], { align: 'center' });

    var ty = artY + artH + h * 0.08;
    text(c, m.title, pad, ty, Math.max(16, w * 0.072), p[2], { w: 500 });
    text(c, '+165% Carousel Saves · 4.6% FB Community Rate', pad, ty + h * 0.06, Math.max(9, w * 0.03), p[3]);
    text(c, 'Craft · Styling · Care · Owners', pad, h - pad * 0.85, Math.max(9, w * 0.026), p[2]);
  }

  function drawArchive(c, w, h, m, r, extra) {
    var hue = (extra && extra.hue) || '#5C4960';
    var label = (extra && extra.label) || m.title;
    var year = (extra && extra.year) || '2024';
    rect(c, 0, 0, w, h, hue);
    grain(c, w, h, r);
    var pad = Math.min(w, h) * 0.1;
    strokeRect(c, pad * 0.6, pad * 0.6, w - pad * 1.2, h - pad * 1.2, 'rgba(255,255,255,0.28)', 1);
    text(c, 'ORGANIC RETAINER ARCHIVE', pad, pad + 12, Math.max(8, w * 0.03), 'rgba(255,255,255,0.72)', { w: 500 });
    text(c, String(year), w - pad, pad + 12, Math.max(9, w * 0.034), '#FFFFFF', { align: 'right' });
    text(c, label, pad, h * 0.62, Math.max(16, w * 0.085), '#FFFFFF', { w: 500 });
    text(c, 'Instagram & Facebook · Zero Paid Ads', pad, h - pad, Math.max(9, w * 0.032), 'rgba(255,255,255,0.78)');
  }

  function drawProcedural(c, key, m, cssW, cssH, extra) {
    var r = rng(hash(key + ((extra && extra.label) || '')));
    if (m.kind === 'reel') drawReel(c, cssW, cssH, m, r);
    else if (m.kind === 'carousel') drawCarousel(c, cssW, cssH, m, r);
    else if (m.kind === 'story') drawStory(c, cssW, cssH, m, r);
    else if (m.kind === 'facebook') drawFacebook(c, cssW, cssH, m, r);
    else if (m.kind === 'calendar') drawCalendar(c, cssW, cssH, m, r);
    else if (m.kind === 'metrics') drawMetrics(c, cssW, cssH, m, r);
    else if (m.kind === 'lookbook') drawLookbook(c, cssW, cssH, m, r);
    else if (m.kind === 'archive') drawArchive(c, cssW, cssH, m, r, extra);
    else drawGrid3x3(c, cssW, cssH, m, r);
  }

  /* ---------------- image cache & renderer ---------------- */
  var registry = [];
  var imgCache = {};

  function getImg(url, onReady, onFail) {
    var entry = imgCache[url];
    if (entry) {
      if (entry.ready) { onReady(entry.img); return; }
      if (entry.failed) { if (onFail) onFail(); return; }
      entry.cbs.push({ ok: onReady, fail: onFail });
      return;
    }
    var img = new Image();
    img.referrerPolicy = 'no-referrer';
    entry = { img: img, ready: false, failed: false, cbs: [{ ok: onReady, fail: onFail }] };
    imgCache[url] = entry;
    img.onload = function () {
      entry.ready = true;
      var cbs = entry.cbs.slice(); entry.cbs.length = 0;
      cbs.forEach(function (cb) { if (cb.ok) cb.ok(img); });
    };
    img.onerror = function () {
      entry.failed = true;
      var cbs = entry.cbs.slice(); entry.cbs.length = 0;
      cbs.forEach(function (cb) { if (cb.fail) cb.fail(); });
    };
    img.src = url;
  }

  function drawCover(c, img, cssW, cssH) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var scale = Math.max(cssW / iw, cssH / ih);
    var sw = cssW / scale, sh = cssH / scale;
    c.drawImage(img, (iw - sw) * 0.5, (ih - sh) * 0.5, sw, sh, 0, 0, cssW, cssH);
  }

  function drawTo(canvas, key, cssW, cssH, extra) {
    var m = MEDIA[key];
    if (!m || !cssW || !cssH) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    var c = canvas.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvas.__drawn = cssW + 'x' + cssH;
    canvas.__key = key;
    if (m.imageUrl && !(extra && extra.fallback)) {
      drawProcedural(c, key, m, cssW, cssH, extra);
      getImg(m.imageUrl, function (img) {
        if (canvas.__key !== key) return;
        var ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawCover(ctx, img, cssW, cssH);
      }, function () {
        if (canvas.__key !== key) return;
        var ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawProcedural(ctx, key, m, cssW, cssH, extra);
      });
    } else {
      drawProcedural(c, key, m, cssW, cssH, extra);
    }
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; flush(); });
  }
  function flush() {
    registry = registry.filter(function (it) { return it.canvas.isConnected; });
    registry.forEach(function (it) {
      var b = it.host.getBoundingClientRect();
      var w = it.host.clientWidth, h = it.host.clientHeight;
      if (!w || !h || !b.width) return;
      var sig = w + 'x' + h;
      if (it.canvas.__drawn === sig) return;
      drawTo(it.canvas, it.key, w, h, it.extra);
    });
  }
  var ro = ('ResizeObserver' in window) ? new ResizeObserver(schedule) : null;
  if (!ro) window.addEventListener('resize', schedule);

  function mount(host, key, extra) {
    var m = MEDIA[key];
    host.textContent = '';
    host.setAttribute('data-plate', key);
    if (m && m.imageUrl) {
      var img = document.createElement('img');
      img.referrerPolicy = 'no-referrer';
      img.alt = m.alt || '';
      img.decoding = 'async';
      img.loading = host.id === 'caseHero' ? 'eager' : 'lazy';
      img.onerror = function () {
        if (img.__fallback) return;
        img.__fallback = true;
        if (imgCache[m.imageUrl]) imgCache[m.imageUrl].failed = true;
        host.textContent = '';
        var cv = document.createElement('canvas');
        cv.setAttribute('role', 'img');
        cv.setAttribute('aria-label', (m && m.alt) || 'Editorial plate');
        host.appendChild(cv);
        var fbExtra = extra ? Object.assign({}, extra, { fallback: true }) : { fallback: true };
        registry.push({ host: host, canvas: cv, key: key, extra: fbExtra });
        if (ro) ro.observe(host);
        schedule();
      };
      img.src = m.imageUrl;
      host.appendChild(img);
      return img;
    }
    var cv = document.createElement('canvas');
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', (m && m.alt) || 'Editorial plate');
    host.appendChild(cv);
    registry.push({ host: host, canvas: cv, key: key, extra: extra });
    if (ro) ro.observe(host);
    schedule();
    return cv;
  }

  function redrawAll() {
    registry.forEach(function (it) { it.canvas.__drawn = ''; });
    schedule();
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redrawAll);

  window.MEDIA = MEDIA;
  window.Plates = { mount: mount, drawTo: drawTo, redrawAll: redrawAll, flush: flush };
})();
