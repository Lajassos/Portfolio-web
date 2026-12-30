/* AIMAN — Portfolio content data (single source of truth)
 * Rules:
 * - Only real files inside src/assets/images/ are referenced.
 * - Never claim any stock/editorial photo as Aiman's own photography.
 * - To add inner carousel slides later, append file paths to a work item's `slides` array.
 * - To flag any piece containing AI-generated imagery, set `aiGenerated: true`.
 */
window.PORTFOLIO_DATA = {
  owner: {
    name: 'Aiman',
    handle: '@aimansocial',
    email: 'aimansmmanager@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aimansocial',
    location: 'Bangladesh',
    siteUrl: 'https://aimansocial.github.io/portfolio/'
  },

  filters: [
    { id: 'all', label: 'All' },
    { id: 'posts', label: 'Posts' },
    { id: 'carousel-covers', label: 'Carousel covers' },
    { id: 'stories', label: 'Stories' },
    { id: 'events', label: 'Events' }
  ],

  work: [
    {
      id: 'fashion-through-the-years',
      title: 'Fashion Through the Years',
      category: 'carousel-covers',
      formatLabel: 'Carousel cover · 4:5',
      file: 'src/assets/images/fashion-through-the-years.webp',
      width: 1417,
      height: 1821,
      hero: true,
      aiGenerated: false,
      slides: ['src/assets/images/fashion-through-the-years.webp'],
      alt: 'Graphic design carousel cover titled Fashion Through the Years with bold white typography on a coral-red backdrop and geometric circular accents',
      note: 'High-contrast coral-red editorial layout pairing bold display type with retro concentric ring graphics for a fashion history carousel cover.'
    },
    {
      id: 'skin-hydrate-protect',
      title: 'Skin — Hydrate + Protect',
      category: 'carousel-covers',
      formatLabel: 'Carousel cover · 4:5',
      file: 'src/assets/images/skin-hydrate-protect.webp',
      width: 1417,
      height: 1821,
      hero: true,
      aiGenerated: false,
      slides: ['src/assets/images/skin-hydrate-protect.webp'],
      alt: 'Skincare carousel cover titled Skin Hydrate + Protect on a cobalt-blue backdrop with hand-drawn line accents and a Swipe for tips pill',
      note: 'Cobalt-blue skincare tips cover built around oversized display typography, minimal line doodles, and a clear swipe-prompt pill.'
    },
    {
      id: 'outfit-of-the-day',
      title: 'Outfit of the Day (#OOTD)',
      category: 'carousel-covers',
      formatLabel: 'Carousel cover · 4:5',
      file: 'src/assets/images/outfit-of-the-day.webp',
      width: 1417,
      height: 1821,
      hero: true,
      aiGenerated: false,
      slides: ['src/assets/images/outfit-of-the-day.webp'],
      alt: 'Fashion carousel cover titled Outfit of the Day on a marigold-orange backdrop with condensed white headline, swipe arrow, and #OOTD tag',
      note: 'Warm marigold color blocking with condensed headline type layered behind the subject and balanced bottom-edge swipe cues.'
    },
    {
      id: 'fashion-station',
      title: 'New Looks for the Future — Fashion Station',
      category: 'posts',
      formatLabel: 'Feed post · 1:1',
      file: 'src/assets/images/fashion-station.webp',
      width: 1254,
      height: 1254,
      hero: true,
      aiGenerated: false,
      slides: ['src/assets/images/fashion-station.webp'],
      alt: 'Square fashion drop post titled New Looks for the Future, Drops in May, Fashion Station on a burnt-terracotta background with line-art icons',
      note: 'Burnt-terracotta drop announcement combining a framed editorial poster element, custom line-art garment badges, and retro display type.'
    },
    {
      id: 'trending-now-cultural-fashion',
      title: 'Trending Now · Cultural Fashion',
      category: 'carousel-covers',
      formatLabel: 'Carousel cover · 4:5',
      file: 'src/assets/images/trending-now-cultural-fashion.webp',
      width: 1417,
      height: 1821,
      hero: false,
      aiGenerated: false,
      slides: ['src/assets/images/trending-now-cultural-fashion.webp'],
      alt: 'Dark-background streetwear carousel cover titled Trending Now Cultural Fashion with neon-lime accents, organic cream shapes, and a top-left swipe icon',
      note: 'Dark-mode streetwear direction using organic cutout shapes, loose line strokes, and expressive script typography to create contrast.'
    },
    {
      id: 'skin-care-routine',
      title: 'Skin Care — Glow Up Your Routine',
      category: 'stories',
      formatLabel: 'Story · Vertical',
      file: 'src/assets/images/skin-care-routine.webp',
      width: 1295,
      height: 1993,
      hero: false,
      aiGenerated: false,
      slides: ['src/assets/images/skin-care-routine.webp'],
      alt: 'Vertical amber-orange skincare story graphic titled Skin Care Glow up your routine with Hydrate, Exfoliate, and Brighten icon pills and a Swipe arrow',
      note: 'Vertical skincare routine graphic organized with three scannable step pills (Hydrate, Exfoliate, Brighten) and layered geometric framing.'
    },
    {
      id: 'glamorous-clothing',
      title: 'Glamorous Clothing — New Arrivals Daily',
      category: 'posts',
      formatLabel: 'Feed post · 1:1',
      file: 'src/assets/images/glamorous-clothing.webp',
      width: 1254,
      height: 1254,
      hero: false,
      aiGenerated: false,
      slides: ['src/assets/images/glamorous-clothing.webp'],
      alt: 'Square fashion announcement post titled Glamorous Clothing New arrivals daily with pastel lime, coral, and cream color blocks and a pill outline',
      note: 'Playful color-blocked square layout with a centered pill-frame headline designed to announce daily arrivals cleanly in a busy feed.'
    },
    {
      id: 'fashion-for-all',
      title: 'Fashion For All',
      category: 'posts',
      formatLabel: 'Feed post · 4:5',
      file: 'src/assets/images/fashion-for-all.webp',
      width: 1417,
      height: 1821,
      hero: false,
      aiGenerated: false,
      slides: ['src/assets/images/fashion-for-all.webp'],
      alt: 'Portrait fashion post titled Fashion For All on an acid-lime background with tall condensed typography and a bottom-right share icon',
      note: 'Acid-lime editorial layout using asymmetric negative space, tall stylized display type, and a subtle share prompt.'
    },
    {
      id: 'czar-live',
      title: 'czar live — Indie Concert Poster',
      category: 'events',
      formatLabel: 'Event poster · Vertical',
      file: 'src/assets/images/czar-live.webp',
      width: 1011,
      height: 1556,
      hero: false,
      aiGenerated: false,
      slides: ['src/assets/images/czar-live.webp'],
      alt: 'Risograph-style concert poster titled czar live Sunday Room 50 18:30 to 21:00 Free entry indie concert in cobalt blue and orange on cream',
      note: 'Risograph-inspired concert poster pairing halftone vinyl/waveform graphics with crisp cobalt-and-orange event hierarchy.'
    },
    {
      id: 'weekend-makers-market',
      title: 'Weekend Makers Market — Oct 14–16',
      category: 'events',
      formatLabel: 'Event poster · Vertical',
      file: 'src/assets/images/weekend-makers-market.webp',
      width: 1011,
      height: 1556,
      hero: false,
      aiGenerated: false,
      slides: ['src/assets/images/weekend-makers-market.webp'],
      alt: 'Minimal geometric event poster titled weekend makers market october 14 to 16 saturday sunday monday in mustard yellow, sage green, and forest green',
      note: 'Modular geometric poster layout balancing oversized lowercase mustard typography with calm sage and forest-green architectural blocks.'
    }
  ],

  conceptProjects: [
    {
      id: 'fashion-explorations',
      badge: 'Concept project, self-initiated',
      title: 'Fashion content explorations',
      subtitle: 'Four separate art directions — not a single brand identity.',
      brief: 'Hypothetical brief: Explore four distinct visual moods for independent fashion and streetwear pages on Instagram and Facebook — testing how typography, color blocking, and swipe cues change the feel of a drop, a styling post, or an editorial series.',
      audience: 'Style-conscious shoppers aged 18–30 who discover emerging apparel labels through Instagram Explore, saves, and story shares.',
      goal: 'Practice building scroll-stopping first frames with clear hierarchy so each post communicates its angle in under two seconds on a phone screen.',
      pillars: [
        'Drop & collection teasers (date-led announcements with clear focal hierarchy)',
        'Editorial storytelling (history, cultural trends, and styling references worth saving)',
        'Everyday styling & #OOTD breakdowns (relatable outfit ideas that invite comments)'
      ],
      workIds: [
        'fashion-station',
        'fashion-through-the-years',
        'trending-now-cultural-fashion',
        'outfit-of-the-day'
      ],
      captions: [
        {
          label: 'Caption 01 — Drop announcement (Fashion Station)',
          text: 'May is bringing louder silhouettes. Three statement pieces, small-batch quantities, and zero filler basics. Which piece from the rack are you keeping an eye on first? Tell us below and save this post so you do not miss the drop date.'
        },
        {
          label: 'Caption 02 — Editorial carousel (Fashion Through the Years)',
          text: 'Every trend comes back with a sharper twist. From oversized tailoring to translucent accessories, here is how four decades of street style still shape what we wear today. Which era would you bring back first?'
        },
        {
          label: 'Caption 03 — Styling prompt (Outfit of the Day)',
          text: 'One structured satin blazer can carry distressed denim from coffee runs to evening plans. Swipe through the styling notes and let us know: would you pair it with chunky sneakers or heels?'
        }
      ],
      metrics: [
        'Saves per post (signals whether styling and editorial layouts are worth revisiting)',
        'Shares to Stories and DMs (strongest indicator of visual appeal in fashion feeds)',
        'Profile visits and link taps on drop announcements',
        'Comment replies to specific styling questions'
      ]
    },
    {
      id: 'skincare-education',
      badge: 'Concept project, self-initiated',
      title: 'Skincare routine education',
      subtitle: 'Two educational layouts built for clarity on mobile screens.',
      brief: 'Hypothetical brief: Design beginner-friendly Instagram and Facebook skincare graphics for an everyday skincare label that wants to teach simple routine order without overwhelming shoppers with jargon.',
      audience: 'Skincare beginners aged 18–35 looking for straightforward hydration, exfoliation, and barrier-care tips they can save and reference later.',
      goal: 'Turn basic skincare steps into clean, scannable graphics that encourage saves, checklist screenshots, and routine questions in the comments.',
      pillars: [
        'Step-by-step routine order (hydrate, exfoliate, brighten explained simply)',
        'Skin-barrier myths vs. habits (short, reassuring tips that build trust)',
        'Daily protection reminders (SPF and hydration habits people actually remember)'
      ],
      workIds: [
        'skin-care-routine',
        'skin-hydrate-protect'
      ],
      captions: [
        {
          label: 'Caption 01 — Routine breakdown (Skin Care)',
          text: 'A good routine does not need ten bottles. Start with three clear steps: hydrate to keep your barrier calm, exfoliate gently once or twice a week, and brighten gradually with patience. Save this checklist for your evening shelf reset.'
        },
        {
          label: 'Caption 02 — Barrier tips (Skin — Hydrate + Protect)',
          text: 'Tight, shiny skin is often dehydrated — not oily. Layering a lightweight humectant on damp skin and locking it in with sunscreen makes the biggest difference over time. What is the one step you never skip?'
        },
        {
          label: 'Caption 03 — Community Q&A prompt',
          text: 'Building a routine from scratch? Drop your skin type (dry, oily, combination, or sensitive) in the comments and we will share a simple 3-step morning order you can actually stick to.'
        }
      ],
      metrics: [
        'Save rate (key metric for educational skincare checklists)',
        'Story taps forward vs. exits on vertical routine cards',
        'Comment questions and DM inquiries about routine order',
        'Consistent reach from non-followers via Explore'
      ]
    }
  ],

  calendar: [
    {
      day: 'Monday',
      format: 'Carousel cover',
      topic: '3-step morning skincare order for beginners',
      hook: 'Still guessing which serum goes first?',
      cta: 'Save this order for tomorrow morning.'
    },
    {
      day: 'Tuesday',
      format: 'Feed post',
      topic: 'New arrival color-block showcase',
      hook: 'One bold piece can carry your whole week.',
      cta: 'Comment 1, 2, or 3 for your favorite colorway.'
    },
    {
      day: 'Wednesday',
      format: 'Story',
      topic: 'Quick poll: minimal neutrals vs. bright color',
      hook: 'Honest vote — what is in your closet right now?',
      cta: 'Tap your pick on the poll sticker.'
    },
    {
      day: 'Thursday',
      format: 'Carousel cover',
      topic: 'How to style one blazer three ways',
      hook: 'Same blazer, three completely different plans.',
      cta: 'Share this with a friend who loves easy outfits.'
    },
    {
      day: 'Friday',
      format: 'Feed post',
      topic: 'Hydrate vs. moisturize — plain-English guide',
      hook: 'Dry skin and dehydrated skin are not the same.',
      cta: 'Drop your skin type below if you want a routine tip.'
    },
    {
      day: 'Saturday',
      format: 'Story',
      topic: 'Weekend drop reminder & countdown',
      hook: 'Small-batch restock opens tomorrow at noon.',
      cta: 'Tap the reminder sticker so you get notified.'
    },
    {
      day: 'Sunday',
      format: 'Carousel cover',
      topic: 'Fashion through the years — silhouette spotlight',
      hook: 'Why 90s tailoring still wins in 2026.',
      cta: 'Tell us which decade had the best street style.'
    }
  ],

  captionLab: [
    {
      tag: 'Writing sample · Fashion drop',
      weak: 'New collection out now! Check our website and buy today!!',
      better: 'Three tailored pieces, one small-batch drop. Built for layering now and wearing straight into next season. Tap the link in bio to see the full sizing chart.',
      why: 'Replaces generic urgency with concrete product details and gives a low-friction reason to click.'
    },
    {
      tag: 'Writing sample · Skincare education',
      weak: 'Our hydrating serum is the best product for glowing skin.',
      better: 'If your skin feels tight an hour after washing, apply your hydrating serum while your face is still slightly damp — then seal it in with moisturizer.',
      why: 'Leads with a relatable problem and a useful tip before asking for trust, which earns more saves.'
    },
    {
      tag: 'Writing sample · Outfit styling',
      weak: 'OOTD vibes ✨ Love this red jacket so much!',
      better: 'How to wear a statement red blazer without overthinking it: crisp white collar underneath, relaxed denim on the bottom, and one simple chain.',
      why: 'Turns a throwaway caption into a quick styling formula readers can actually copy.'
    },
    {
      tag: 'Writing sample · Community engagement',
      weak: 'Comment below what you think!',
      better: 'Be honest: are you team oversized denim or tailored wide-leg trousers this weekend?',
      why: 'Specific either/or questions are much faster to answer than open-ended prompts.'
    },
    {
      tag: 'Writing sample · Skincare routine',
      weak: 'Don’t forget to take care of your skin every day!',
      better: 'Three steps that matter more than a 10-step shelf: gentle cleanser, barrier moisturizer, and daily SPF. Keep it simple enough to repeat.',
      why: 'Cuts vague advice into a memorable 3-part rule that fits a busy reader’s routine.'
    },
    {
      tag: 'Writing sample · Pre-launch teaser',
      weak: 'Something exciting is coming soon… stay tuned!',
      better: 'Drops in May: bold prints, structured waists, and limited runs. Save this post if you want a reminder when early access opens.',
      why: 'Tells followers what is actually coming and when, giving them a clear reason to save.'
    }
  ],

  process: [
    {
      step: '01',
      name: 'Research',
      desc: 'I review your current Instagram and Facebook pages, your brand colors, fonts, product photos, and who you want to reach.',
      deliverable: 'Client gets: a short 1-page direction note summarizing tone, visual cues, and 3 content pillars.'
    },
    {
      step: '02',
      name: 'Plan',
      desc: 'I map out post topics, formats, hooks, and calls to action so your feed feels intentional instead of last-minute.',
      deliverable: 'Client gets: a clean content calendar with draft hooks and captions to approve before design starts.'
    },
    {
      step: '03',
      name: 'Design',
      desc: 'I build each graphic using your product or brand imagery with clean typography, breathing room, and mobile-first legibility.',
      deliverable: 'Client gets: full-resolution preview graphics sized properly for Instagram and Facebook.'
    },
    {
      step: '04',
      name: 'Review',
      desc: 'You check every design and caption line by line. We refine spacing, wording, or colors until everything feels right.',
      deliverable: 'Client gets: up to 2 focused revision rounds with clear version tracking.'
    },
    {
      step: '05',
      name: 'Deliver',
      desc: 'I package the final ready-to-post images alongside their matching captions, alt text, and posting order.',
      deliverable: 'Client gets: organized folder of ready-to-publish PNG/JPG files plus a copy-ready caption sheet.'
    }
  ],

  packages: [
    {
      id: 'pkg-5-posts',
      tag: 'Starter Package 01',
      title: '5 post designs',
      summary: 'A focused batch of five custom Instagram & Facebook graphics built around your brand colors, typography, and products.',
      deliverables: [
        '5 custom-designed feed posts or carousel covers (1:1 or 4:5)',
        'Consistent typography and color hierarchy tailored to your brand',
        'Mobile-legibility check before delivery',
        'Up to 2 rounds of revisions',
        'Exported ready-to-post files + editable Canva links if requested'
      ],
      ctaMessage: 'Hi Aiman, I would like to ask for a quote for the "5 post designs" starter package.'
    },
    {
      id: 'pkg-7-day-calendar',
      tag: 'Starter Package 02',
      title: '7-day content calendar with captions',
      summary: 'One full week of structured organic content planning and copywriting so you know exactly what to post and why.',
      deliverables: [
        '7-day Instagram & Facebook posting plan (day, format, topic)',
        '7 written hooks, full captions, and clear calls to action',
        '3 content pillars tailored to your fashion or beauty audience',
        'Simple hashtag and alt-text suggestions for each post',
        '1 revision round on tone and wording'
      ],
      ctaMessage: 'Hi Aiman, I would like to ask for a quote for the "7-day content calendar with captions" starter package.'
    }
  ],

  tools: [
    {
      name: 'Canva',
      role: 'Primary layout & social design',
      review: 'My main daily workspace for feed posts, carousel covers, and stories. Fast for building repeatable templates clients can also edit later.'
    },
    {
      name: 'CapCut',
      role: 'Motion & timing practice',
      review: 'Handy for practicing smooth pacing, clean captions, and visual transitions on mobile as I build out future motion samples.'
    },
    {
      name: 'Alight Motion',
      role: 'Kinetic typography experiments',
      review: 'Useful on Android for testing custom text reveals and keyframe motion when standard presets feel too rigid.'
    },
    {
      name: 'Meta Business Suite',
      role: 'Scheduling & page organization',
      review: 'Practical for drafting Instagram and Facebook posts in one place, checking mobile previews, and keeping weekly calendars on schedule.'
    },
    {
      name: 'AI tools',
      role: 'Brainstorming & workflow support',
      review: 'Helpful for testing headline variations or organizing rough notes, but every layout, caption edit, and final choice is reviewed and shaped manually so it still sounds human.'
    }
  ],

  about: {
    heading: 'Honest start, careful craft.',
    paragraphs: [
      'I am Aiman, a beginner freelance social media content designer based in Bangladesh. I have not worked with paying clients yet — everything on this page is self-initiated practice built to show how I think about layout, typography, and clear social writing.',
      'Right now, I spend my time practising mobile-first readability, bolder editorial framing, cleaner carousel hooks, and structured weekly calendars without relying on cluttered templates.',
      'I want to help small fashion, apparel, and beauty brands that need consistent, thoughtfully designed Instagram and Facebook content at a manageable starter scope.'
    ]
  },

  faqs: [
    {
      q: 'Have you worked with paying clients yet?',
      a: 'Not yet. I am starting out as a beginner freelancer, which is why every project on this site is clearly labeled as self-initiated concept work or writing samples. You can judge my work directly from what is shown here.'
    },
    {
      q: 'Do you take the photos shown in your designs?',
      a: 'No — I focus on graphic design, typography, layout, and content planning. None of the photography in these samples is my own photography; for client projects, I design around your product photos, lookbook images, or licensed brand assets.'
    },
    {
      q: 'How does pricing work if there are no prices listed?',
      a: 'Starter quotes depend on what assets you already have (brand guidelines, photos, and copy) and how fast you need delivery. Send a short message with what you need and I will reply with a clear, beginner-friendly quote.'
    },
    {
      q: 'How many revisions are included?',
      a: 'Starter design batches include up to 2 focused revision rounds, and content calendars include 1 revision round on tone and wording. I share previews early so there are no surprises at the end.'
    },
    {
      q: 'How do we communicate if we are in different time zones?',
      a: 'I am based in Bangladesh (UTC+6) and work remotely over email or chat. I reply clearly within 24 hours and share organized folders so async feedback is simple.'
    },
    {
      q: 'Can you deliver editable Canva files?',
      a: 'Yes. Along with export-ready PNG or JPG files sized for Instagram and Facebook, I can share clean Canva links on request so your team can reuse layouts later.'
    }
  ]
};
