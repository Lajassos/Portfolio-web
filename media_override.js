/* AIMAN — Wire generated editorial fashion, beauty & lifestyle photographs into MEDIA. */
(function () {
  var M = window.MEDIA;
  if (!M) return;
  var OVERRIDES = {
    'sora-hero': {
      imageUrl: 'src/assets/images/campaign_atelier_sora_1798338099576.jpg',
      alt: 'Atelier Sora — sculptural ivory linen tailoring beside a sunlit travertine wall'
    },
    'verve-hero': {
      imageUrl: 'src/assets/images/campaign_verve_botanical_1798338099758.jpg',
      alt: 'Verve Botanical — frosted amber glass skincare serum on raw travertine with morning dew'
    },
    'sable-hero': {
      imageUrl: 'src/assets/images/campaign_sable_parfums_1798338099966.jpg',
      alt: 'Sable Parfums — smoked-glass perfume flacon on honed limestone beside dried olive branch'
    },
    'noor-hero': {
      imageUrl: 'src/assets/images/campaign_noor_atelier_1798338100760.jpg',
      alt: 'Noor Living — draped warm terracotta silk beside stoneware vessel on sunlit Mediterranean ledge'
    },
    'lume-hero': {
      imageUrl: 'src/assets/images/campaign_lume_beauty_1798338101939.jpg',
      alt: 'Lumé Cosmetics — glossy rose-taupe and crushed berry swatches beside matte lipsticks on brushed tray'
    },
    'kora-hero': {
      imageUrl: 'src/assets/images/campaign_kora_knitwear_1798342590664.jpg',
      alt: 'Kora Knitwear — folded oatmeal and espresso merino wool sweaters on brushed travertine bench beside ceramic bowl'
    },
    'studio-desk': {
      imageUrl: 'src/assets/images/aiman_creative_desk_1798338102700.jpg',
      alt: 'Aiman’s creative studio desk — linen swatches, fashion Polaroids, open sketchbook, espresso and phone'
    }
  };
  Object.keys(OVERRIDES).forEach(function (k) {
    if (!M[k]) return;
    M[k].imageUrl = OVERRIDES[k].imageUrl;
    if (OVERRIDES[k].alt) M[k].alt = OVERRIDES[k].alt;
  });
})();
