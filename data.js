/* AIMAN: Organic Social Media Management content model. Exposes window.AIMAN_DATA */
(function () {
  var D = {};

  D.studio = {
    name: 'Aiman',
    short: 'Aiman',
    handle: '@aimansocial',
    email: 'aimansmmanager@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aimansocial',
    line: 'Organic Instagram & Facebook management, Reels direction, and community building for fashion, beauty, and lifestyle brands.',
    platforms: 'Instagram & Facebook · 100% Organic (No Paid Ads)',
    approachStatement: 'Organic social should feel like a magazine people actually want to open in their feed. I manage Instagram and Facebook end to end for fashion, beauty, and lifestyle brands, combining planned visual grids, strong opening Reels, and daily human replies.',
    homeCta: 'Want an Instagram and Facebook presence that people save, share, and buy from organically?',
    aboutBio: 'When fashion, beauty, and lifestyle brands stall on social, the issue is usually unclear messaging and an uneven posting schedule. I run Instagram and Facebook completely organically, shaping the visual grid, directing Reels and carousels people save, and replying to your community personally.',
    aboutCredit: 'Aiman, Independent Social Media Manager. Focused 100% on organic growth across Instagram and Facebook, with no paid ad buying.',
    deskCaption: 'Studio desk with linen moodboards, colour swatches, and monthly grid proofs.',
    desks: [
      { city: 'Primary Desk', code: 'UTC', tz: 'Europe/London', coords: 'Instagram & Facebook · Remote Worldwide', address: 'Retainers, monthly calendars & live community hours', hours: [9, 18] },
      { city: 'Client Syncs', code: 'EST', tz: 'America/New_York', coords: 'Fashion · Beauty · Lifestyle Brands', address: 'Weekly Reels reviews, DM playbooks & monthly reports', hours: [9, 17] }
    ],
    availability: 'Accepting two new organic monthly retainers for Q1.'
  };

  D.heroMetrics = [
    { n: '14M+', k: 'Organic Instagram & Facebook views' },
    { n: '100%', k: 'Organic growth, zero paid ad spend' },
    { n: '4.8%', k: 'Average carousel save & share rate' },
    { n: '18+', k: 'Fashion, beauty & lifestyle brands' }
  ];

  D.disciplines = [
    { id: 'strategy', label: 'Strategy & Audits', abbr: 'ST' },
    { id: 'content', label: 'Content & Reels', abbr: 'CR' },
    { id: 'community', label: 'Community & FB', abbr: 'CM' }
  ];

  D.projects = [
    {
      slug: 'atelier-sora',
      title: 'Atelier Sora',
      client: 'Atelier Sora, Linen & Tailoring',
      year: 2025,
      disc: ['strategy', 'content'],
      sector: 'Fashion',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'sora',
      layout: 'A',
      kpiTag: '+214% organic reach · 4.9% save rate · $0 ad spend',
      lede: 'Rebuilding an independent linen tailoring label around calm 9:16 Reels and styling carousels people save.',
      summary: 'Full organic Instagram and Facebook management, monthly content direction, and grid planning for a minimalist resortwear house.',
      meta: {
        role: 'Strategy, Reels direction, grid & copy',
        team: 'Aiman (Lead SMM) with their studio photographer',
        duration: '9 month retainer',
        platforms: 'Instagram & Facebook'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Atelier Sora had strong garment photography sitting unused on hard drives while they only posted on Instagram around sales. Reach had dropped below 2,000 accounts per post, and their Facebook Page had been inactive for eight months.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We replaced product only catalog drops with a steady weekly schedule: two founder led tailoring Reels showing drape and fabric movement, two 4:5 styling carousels built for saves, and Facebook albums written for returning collectors.',
            'We rewrote every caption as a short garment note with fabric weight, styling pairings, and care tips so people had a reason to save the post or message about sizing.'
          ]
        },
        {
          label: 'System',
          body: [
            'A rolling 30 day Notion content calendar and a 3×3 visual grid pattern (wide architectural frame, tight linen texture, motion Reel cover) kept both platforms consistent without overwhelming the studio team.'
          ]
        }
      ],
      quote: {
        text: 'For the first time, clients walk into the showroom holding screenshots of our Instagram carousels and asking for exact looks by name.',
        by: 'Nadia Lindqvist, Founder at Atelier Sora'
      },
      specimen: {
        name: 'Caption & Hook Voice: Atelier Sora',
        glyph: '3 Ways',
        set: 'IG REEL HOOK · CAROUSEL SLIDE 01 · FB GARMENT NOTE',
        sample: 'How 240gsm Belgian linen holds its shoulder line after six hours of travel: three pairings from the SS25 rack.'
      },
      swatches: [
        { name: 'Travertine', hex: '#E8E2D6' },
        { name: 'Raw Linen', hex: '#D4CBB8' },
        { name: 'Atelier Ink', hex: '#1F1D1B' },
        { name: 'Olive Shadow', hex: '#5D6352' }
      ],
      outcomes: [
        { n: '+214%', label: 'organic reach in 90 days' },
        { n: '4.9%', label: 'carousel save rate (IG)' },
        { n: '$0', label: 'paid ad spend required' }
      ],
      credits: [
        'Social Strategy & Management: Aiman',
        'Garment Photography: Atelier Sora Studio',
        'Platforms: Instagram Reels, Feed, Stories & Facebook Page'
      ],
      plates: ['sora-hero', 'sora-grid', 'sora-reel', 'sora-calendar', 'sora-carousel', 'sora-fb', 'sora-insights'],
      editorial: {
        ruled: {
          scope: ['Instagram & Facebook Strategy', '9:16 Reels Scripting', '3×3 Visual Grid Curation', 'Editorial Caption Copywriting'],
          featured: ['Instagram Reels', '4:5 Styling Carousels', 'Facebook Lookbook Albums'],
          yearLabel: '2025 Retainer',
          label: 'Positioning',
          thesis: 'Growing organic discovery for a tailoring label by leading the first two seconds of every Reel with real fabric movement.',
          cols: [
            {
              title: 'Motion Before Static',
              body: 'Static lookbook frames rarely reach past existing followers. Opening each weekly drop with a 7 second natural light garment movement Reel pushed new audience reach to 71%.'
            },
            {
              title: 'Saveable Wardrobe Math',
              body: 'Each 4:5 carousel styled one jacket five different ways for everyday wear, lifting saves per post from 19 to over 420.'
            }
          ]
        },
        trio: {
          headline: 'Growing an organic fashion presence across Instagram and Facebook without boosting a single post',
          kicker: ['Atelier Sora', 'Fashion · Tailoring', 'Organic Retainer 2025'],
          context: 'Independent slow fashion brands often feel pushed into expensive ads just to keep seasonal collections visible.',
          challenge: 'Rebuild organic discovery, make Instagram and Facebook look and feel consistent, and turn Story replies into showroom appointments.',
          work: ['Full Account Audit & Bio SEO', 'Monthly 30 Day Content Calendar', 'Reels Shot Lists & Cut Direction', '4:5 Carousel Editorial Layouts', 'Facebook Collection Storytelling', 'Daily DM & Comment Care']
        },
        trifold: {
          title: 'The nine tile rhythm',
          body: [
            'Before posting anything, we map nine Instagram tiles together so the lighting, open space, and fabric tones balance across the grid.',
            'Facebook posts follow the same weekly collection focus, with longer notes on fabric origin and direct sizing Q&A in the comments.',
            'Weekly Story sequences wrap up the week with quick fit polls and DM prompts answered by hand.'
          ],
          pull: 'When a fashion grid reads like a magazine, followers save each drop instead of scrolling past it.',
          notes: [
            '4 Reels, 3 editorial carousels, and daily Stories published every week on Instagram.',
            'Adapted native Facebook posts written specifically for longer reading time.',
            'No trending stock audio; Reels used calm studio ambient sound and voiceover only.',
            'Instagram bio & alt text optimized for organic search around linen tailoring.',
            'Manual DM styling replies answered within 3 business hours during launch weeks.',
            'Monthly reporting deck tracking saves, shares, watch time retention, and DM leads.'
          ]
        },
        spread: {
          range: '01 to 09 mo',
          title: 'Organic Discovery Without Discount Noise',
          abstract: 'Notes from nine months managing Atelier Sora on Instagram and Facebook, where steady pacing and clear art direction outperformed daily chasing trends.',
          notes: [
            '1  Average 3 second Reel hold rate climbed from 41% to 74% after shifting to movement openers.',
            '2  Facebook Page organic link clicks tripled once catalog links moved from captions into first comment styling notes.'
          ],
          epigraph: [
            '“Let the linen move in frame one.”¹',
            '“Write captions people bookmark before payday.”²'
          ],
          keywords: ['Organic Fashion Social', 'Instagram Reels', '3×3 Grid System', 'Facebook Page', 'Zero Paid Ads'],
          essay: [
            'Most fashion accounts struggle organically when every post pushes a sale before giving people a reason to stop. Moving 70% of the calendar to fabric studies, studio fittings, and styling guides gave followers something to bookmark and return to.',
            'Over three quarters, organic new audience impressions grew 214%, and seasonal capsules sold through waitlists built from Instagram Stories and Facebook comment threads.'
          ],
          folio: 'Campaign Note 01',
          codeTitle: 'Atelier Sora, SS25',
          code: 'IG + FB · Organic',
          colophon: 'Fashion Retainer · 2025'
        }
      }
    },
    {
      slug: 'verve-botanical',
      title: 'Verve Botanical',
      client: 'Verve Botanical, Clean Skincare',
      year: 2025,
      disc: ['strategy', 'community'],
      sector: 'Beauty',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'verve',
      layout: 'B',
      kpiTag: '1.8M organic Reel views · 3.4k FB Club members',
      lede: 'Growing a botanical skincare community across Instagram Reels and a trusted Facebook Ritual Club.',
      summary: 'Organic strategy, ingredient education Reels, and daily Facebook Group and Instagram DM management for a clean skincare studio.',
      meta: {
        role: 'Strategy, community & FB Group lead',
        team: 'Aiman (Lead SMM), Brand Founder',
        duration: '12 month retainer',
        platforms: 'Instagram & Facebook Group'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Verve Botanical launched with three botanical serums and strong word of mouth, but had trouble explaining active ingredient routines on social media without sounding clinical or pushy.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We pulled real customer skin questions from DMs straight into the weekly calendar: 30 second ingredient Reels on Instagram and weekly routine check in threads inside a dedicated Facebook Ritual Club.',
            'Every comment and DM got a real, personal routine recommendation instead of a bot reply, which kept first time buyers coming back to share their results.'
          ]
        },
        {
          label: 'System',
          body: [
            'A shared DM Question Bank feeds the next month’s Reels scripts, carousel guides, and Friday Facebook AMA threads so topics always come from real buyers.'
          ]
        }
      ],
      quote: {
        text: 'Our Facebook community now answers each other’s skincare layering questions before we even log in for the morning.',
        by: 'Dr. Clara Mensah, Cofounder at Verve Botanical'
      },
      specimen: {
        name: 'Routine Education Hook: Verve Botanical',
        glyph: 'AM / PM',
        set: 'REEL OPENER · FB GROUP PROMPT · DM ROUTINE CARD',
        sample: 'Why applying botanical oil to dry skin wastes half the bottle: the 15 second damp skin reset.'
      },
      swatches: [
        { name: 'Amber Glass', hex: '#8F5320' },
        { name: 'Limestone', hex: '#EAE5DC' },
        { name: 'Botanical Bark', hex: '#2D2621' },
        { name: 'Morning Dew', hex: '#B8C4BC' }
      ],
      outcomes: [
        { n: '1.8M', label: 'organic Reel views (12 mo)' },
        { n: '3.4k', label: 'active FB Ritual Club members' },
        { n: '68%', label: 'new audience organic discovery' }
      ],
      credits: [
        'Organic Social & Community: Aiman',
        'Founder Voice & Formulation Notes: Verve Lab',
        'Platforms: Instagram Reels, Stories, DMs & Facebook Group'
      ],
      plates: ['verve-hero', 'verve-fbclub', 'verve-reel', 'verve-carousel', 'verve-dms', 'verve-calendar', 'verve-retention'],
      editorial: {
        ruled: {
          scope: ['Organic Growth Strategy', 'Facebook Group Architecture', 'Ingredient Education Reels', 'Human DM & Comment Care'],
          featured: ['Facebook Ritual Club', 'Instagram Routine Reels', 'Saveable Layering Guides'],
          yearLabel: '2025 Retainer',
          label: 'Community',
          thesis: 'Using real skincare DM questions to build a practical Instagram Reels library and a peer led Facebook Ritual Club.',
          cols: [
            {
              title: 'Inbox as Editorial Desk',
              body: 'Every repeated question about niacinamide, layering order, or winter barrier repair became a scripted 25 second Reel and a pinned Facebook guide.'
            },
            {
              title: 'Retention Over Hype',
              body: 'Skincare buyers restock every 60 to 90 days. Regular routine education kept Verve familiar right when bottles ran low.'
            }
          ]
        },
        trio: {
          headline: 'Building skincare trust on Instagram and Facebook through clear routines and daily replies',
          kicker: ['Verve Botanical', 'Clean Beauty · Skincare', 'Organic Retainer 2025'],
          context: 'Clean beauty feeds are crowded with loud claims and paid influencer pushes that make buyers skeptical.',
          challenge: 'Teach first time buyers gentle layering routines, encourage repeat refills organically, and build an active Facebook community.',
          work: ['DM Question to Content System', 'Facebook Ritual Club Launch', 'Texture & Dropper Reel Templates', '4:5 Ingredient Cheat Sheet Carousels', 'Daily Comment & DM Triage', 'Monthly Retention Reporting']
        },
        trifold: {
          title: 'Inside the Ritual Club loop',
          body: [
            'Every Monday in the Facebook Group, a skin diary check in thread lets members share weather changes and routine tweaks.',
            'The most common questions become Wednesday Instagram Reels with tight dropper footage and clean on screen text.',
            'On Friday, a 5 slide Instagram carousel sums up the routine so followers can save it for later.'
          ],
          pull: 'A good answer in the comments often turns into next week’s most saved post.',
          notes: [
            'No paid boosts or giveaway loops; growth came 100% organically.',
            'Facebook Group grew from 0 to 3,400 verified members via Story invites & packaging inserts.',
            'Average Reel completion rate hit 61% across 20 to 30 second routine explainers.',
            'DM response SLA held under 2 hours Mon to Fri with bespoke routine cards.',
            'Carousel saves drove 38% of recurring profile revisits each month.',
            'Monthly cohort analytics tracked organic refill mentions and UGC tags.'
          ]
        },
        spread: {
          range: '1.8M views',
          title: 'The Inbox First Organic Skincare Engine',
          abstract: 'How tracking daily Instagram DMs and Facebook Group threads removed topic guesswork and brought in 1.8 million organic views over twelve months.',
          notes: [
            '1  DM sourced topics outperformed generic trend audio by 3.1× on saves and shares.',
            '2  Facebook Group weekly active participation averaged 64% across all 52 weeks.'
          ],
          epigraph: [
            '“Answer one customer well, then film it for ten thousand.”¹',
            '“Community is the moat paid ads cannot rent.”²'
          ],
          keywords: ['Clean Beauty Social', 'Facebook Group', 'Instagram Reels', 'DM Management', 'Organic Growth'],
          essay: [
            'Skincare buyers rarely purchase after one flashy Reel. They usually watch a few clear explanations and read real replies in the comments first. We shaped Verve’s Instagram and Facebook to feel like an honest studio consultation.',
            'Because the audience grew without paid reach, followers stayed active and gave Verve reliable organic launch spikes whenever a new botanical mist dropped.'
          ],
          folio: 'Campaign Note 02',
          codeTitle: 'Verve Botanical',
          code: 'IG + FB Group · Organic',
          colophon: 'Beauty Retainer · 2025'
        }
      }
    },
    {
      slug: 'sable-parfums',
      title: 'Sable Parfums',
      client: 'Sable Parfums, Niche Fragrance',
      year: 2024,
      disc: ['content'],
      sector: 'Beauty',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'sable',
      layout: 'C',
      kpiTag: '+186% profile visits · 3.2× Story replies',
      lede: 'Translating fragrance notes into calm Instagram Story arcs, tight Reels, and carousel guides.',
      summary: 'Visual grid curation, short form sensory Reels, Story launch sequences, and editorial copywriting for an independent fragrance house.',
      meta: {
        role: 'Content direction, Reels & Story arcs',
        team: 'Aiman (Lead SMM)',
        duration: '8 month retainer',
        platforms: 'Instagram & Facebook'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'You cannot smell a perfume through a phone screen. Sable Parfums needed social content vivid enough that followers could picture smoked fig, cedar, and dry limestone in a single swipe.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We created a “Scent Note Dossier” series: slow 9:16 Reels pairing real studio sound (glass clinks, dry olive branches, atomizer mist) with minimal text, followed by 5 frame Instagram Stories breaking down top, heart, and base notes.',
            'On Facebook, longer “Perfumer’s Notebook” posts asked readers about scent memories, which people shared into niche fragrance groups.'
          ]
        },
        {
          label: 'System',
          body: [
            'Each seasonal release followed a 14 day Story countdown and waitlist schedule that sold out discovery sets with zero paid spend.'
          ]
        }
      ],
      quote: {
        text: 'People write in our DMs describing how our Reels make them feel the exact warmth of the perfume before the discovery kit even arrives.',
        by: 'Henriette Delacroix, Creative Lead at Sable Parfums'
      },
      specimen: {
        name: 'Sensory Story Copy: Sable Parfums',
        glyph: 'No. 04',
        set: 'TOP: GREEN FIG · HEART: WARM LIMESTONE · BASE: SMOKED CEDAR',
        sample: 'Fourteen days before the bottle opens: smoked cedar, dry olive leaf, and late October afternoon light.'
      },
      swatches: [
        { name: 'Smoked Glass', hex: '#282724' },
        { name: 'Limestone Plinth', hex: '#DFD6C7' },
        { name: 'Fig Amber', hex: '#9A6C3B' },
        { name: 'Dry Olive', hex: '#585645' }
      ],
      outcomes: [
        { n: '+186%', label: 'organic profile visits' },
        { n: '412', label: 'waitlist signups per drop' },
        { n: '3.2×', label: 'Story reply rate uplift' }
      ],
      credits: [
        'Content Direction & Social Management: Aiman',
        'Still Life Art Direction: Sable Studio',
        'Platforms: Instagram Reels, Stories, Grid & Facebook Page'
      ],
      plates: ['sable-hero', 'sable-story', 'sable-dossier', 'sable-reel', 'sable-grid', 'sable-fb', 'sable-launch'],
      editorial: {
        ruled: {
          scope: ['Editorial Grid Curation', 'ASMR & Sensory Reels', '14 Day Story Launch Arcs', 'Fragrance Copywriting'],
          featured: ['Sensory Macro Reels', 'Scent Note Carousels', 'Perfumer’s Notebook on FB'],
          yearLabel: '2024 Retainer',
          label: 'Atmosphere',
          thesis: 'Making fragrance notes feel concrete on Instagram and Facebook through slow Reels, natural lighting, and structured Story arcs.',
          cols: [
            {
              title: 'Sound & Pacing',
              body: 'Swapping trending pop audio for recorded studio sound (atomizer mist, linen rustle, glass caps) doubled Reel rewatch rates.'
            },
            {
              title: 'Story Led Waitlists',
              body: 'Story mood polls let followers vote on sample pairings, lifting Story replies 3.2× and bringing in 412 organic waitlist signups per scent.'
            }
          ]
        },
        trio: {
          headline: 'Selling niche fragrance discovery sets organically through sound, light, and storytelling',
          kicker: ['Sable Parfums', 'Beauty · Fragrance', 'Organic Retainer 2024'],
          context: 'Online fragrance buyers hesitate when they cannot test a scent in person, so mood and honest detail matter.',
          challenge: 'Turn subtle botanical and woody notes into Instagram Reels people finish watching and Facebook posts people actually discuss.',
          work: ['Sensory Reel Storyboarding', 'Scent Dossier Carousel System', '14 Day Organic Launch Stories', 'Facebook Perfumer Notes', 'Bio & Highlights Architecture', 'Creator Sample Seeding']
        },
        trifold: {
          title: 'Fourteen days to launch',
          body: [
            'Every launch starts two weeks early with ingredient Stories showing raw cedar shavings, glass foundry clips, and scent memory polls.',
            'Three days before release, we post a 9:16 Reel alongside a Scent Note Carousel covering longevity and layering.',
            'Launch day stays simple: direct Story links, pinned Facebook notes, and personal DM replies helping followers pick a sample.'
          ],
          pull: 'Luxury fragrance sells organically when the feed carries a mood people want to spend time in.',
          notes: [
            'Natural sound sensory Reels averaged 1.4× replays per viewer.',
            'Instagram Story Highlights organized cleanly by Scent Family & Layering.',
            'Organic gifting sent to 28 micro aesthetic creators with zero paid fees.',
            'Facebook long form essays drove high intent organic shares from fragrance forums.',
            'Zero discount codes needed across all three 2024 seasonal releases.',
            'Consistent typography and warm stone palette unified every cover frame.'
          ]
        },
        spread: {
          range: '14 day arc',
          title: 'Designing Scent for the Silent Scroll',
          abstract: 'How studio sound design, short copy, and a 14 day Story sequence grew discovery kit waitlists for Sable Parfums.',
          notes: [
            '1  82% of Instagram Story viewers watched all 5 frames of the Scent Dossier sequence.',
            '2  Organic waitlist conversions accounted for 61% of opening week discovery kit orders.'
          ],
          epigraph: [
            '“Let the viewer hear the glass cap click.”¹',
            '“Slow pacing stands out in a frantic feed.”²'
          ],
          keywords: ['Fragrance Social', 'Sensory Reels', 'Instagram Stories', 'Luxury Editorial', 'Organic Launch'],
          essay: [
            'Most beauty Reels open with loud audio and flashing captions, so a quiet frame stands out immediately. Each Sable Reel held a single sunlit stone shot while simple text named the three scent notes.',
            'People lingered, replayed the clip, and sent it to friends in group chats, keeping organic discovery steady every week.'
          ],
          folio: 'Campaign Note 03',
          codeTitle: 'Sable Parfums, No. 04',
          code: 'IG + FB · Organic',
          colophon: 'Fragrance Retainer · 2024'
        }
      }
    },
    {
      slug: 'noor-atelier',
      title: 'Noor Living',
      client: 'Noor Living, Resortwear & Objects',
      year: 2024,
      disc: ['strategy', 'content', 'community'],
      sector: 'Lifestyle',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'noor',
      layout: 'D',
      kpiTag: '+148% follower growth · 5.4% FB engagement',
      lede: 'Bringing Mediterranean silk resortwear and stoneware home objects together under one cohesive social calendar.',
      summary: 'End to end Instagram and Facebook management, UGC creator coordination, community engagement, and seasonal launch calendars.',
      meta: {
        role: 'Full organic SMM (IG & FB)',
        team: 'Aiman (Lead SMM)',
        duration: '10 month retainer',
        platforms: 'Instagram & Facebook'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Noor Living sold two distinct lines, terracotta silk resortwear and handmade ceramic tableware. Their Instagram grid felt split in two, and their Facebook Page had gone mostly unnoticed by coastal lifestyle shoppers.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We connected both lines under a shared “Sunlit Table & Wardrobe” theme, placing draped silk looks beside ceramic table settings across 3×3 grid columns and weekend travel carousels.',
            'On Facebook, photo essays and Sunday hosting checklists connected with lifestyle buyers aged 30 to 54 and lifted Page engagement to 5.4%.'
          ]
        },
        {
          label: 'System',
          body: [
            'Gifted creator collaborations across boutique hotels and ceramicists supplied fresh, natural lifestyle footage every month while Aiman handled editing, copywriting, scheduling, and daily community care.'
          ]
        }
      ],
      quote: {
        text: 'Aiman finally made our silk pieces and ceramic objects feel like one world — and our Facebook Page went from quiet to our strongest referral channel.',
        by: 'Layla Haddad, Founder at Noor Living'
      },
      specimen: {
        name: 'Slow Living Caption: Noor Living',
        glyph: 'Sunlit',
        set: 'IG CAROUSEL · FB WEEKEND ESSAY · STORY HOSTING LIST',
        sample: 'Packing light for five coastal days: one terracotta silk wrap that moves from morning terrace coffee to late evening dinner.'
      },
      swatches: [
        { name: 'Terracotta Silk', hex: '#A44D2B' },
        { name: 'Limewash', hex: '#EBE3D5' },
        { name: 'Aegean Sea', hex: '#266C8A' },
        { name: 'Stoneware', hex: '#7A543E' }
      ],
      outcomes: [
        { n: '+148%', label: 'organic follower growth (6 mo)' },
        { n: '5.4%', label: 'Facebook Page engagement' },
        { n: '92%', label: 'DMs replied under 2 hrs' }
      ],
      credits: [
        'Full Social Media Management: Aiman',
        'Creator Seeding & UGC Curation: Aiman',
        'Platforms: Instagram Feed, Reels, Stories & Facebook Page'
      ],
      plates: ['noor-hero', 'noor-grid', 'noor-fb', 'noor-ugc', 'noor-story', 'noor-calendar', 'noor-growth'],
      editorial: {
        ruled: {
          scope: ['Full IG & FB Management', 'Creator & UGC Coordination', '3×3 Visual Grid Alignment', 'Daily Community & DM Care'],
          featured: ['Sunlit Editorial Grid', 'Facebook Weekend Essays', 'Boutique Hotel Collabs'],
          yearLabel: '2024 Retainer',
          label: 'Lifestyle',
          thesis: 'Connecting fashion and home objects under one coastal aesthetic so Instagram brings in new followers and Facebook keeps loyal buyers engaged.',
          cols: [
            {
              title: 'Two Platforms, Two Tempos',
              body: 'Instagram focused on visual ideas like 9:16 packing Reels and sunlit carousels, while Facebook carried longer hosting checklists, care guides, and multi photo stories.'
            },
            {
              title: 'Gifted Creator Ecosystem',
              body: 'We coordinated organic gifting with 36 boutique tastemakers and interior stylists instead of paying for ad creatives, bringing in fresh collaborative posts every week.'
            }
          ]
        },
        trio: {
          headline: 'Unifying a resortwear and homeware brand across Instagram and Facebook organically',
          kicker: ['Noor Living', 'Lifestyle & Resortwear', 'Organic Retainer 2024'],
          context: 'Brands that sell both clothing and homeware often look disjointed when fashion and tableware posts alternate without a shared visual thread.',
          challenge: 'Align colour, pacing, and voice across both platforms while reviving a quiet Facebook Page organically.',
          work: ['Dual Category Grid Blueprint', 'Instagram Reels & Packing Guides', 'Facebook Photo Essays & Albums', 'Gifted Creator Seeding Outreach', 'Daily Comment & DM Concierge', 'Monthly Cross Platform Insights']
        },
        trifold: {
          title: 'Designing for saves & shares',
          body: [
            'Every Sunday morning on Facebook, a multi photo post paired a seasonal table setting with one draped silk piece. It quickly became Noor’s most shared recurring series.',
            'On Instagram, Collab posts with partner ceramicists and boutique hotels put Noor in front of relevant new audiences organically.',
            'Daily comments and replies across interior and slow fashion accounts kept profile visits growing between launches.'
          ],
          pull: 'Facebook works much better when you write for it directly instead of auto posting Instagram captions.',
          notes: [
            'Facebook copy written natively and separately from Instagram captions, with no auto sync.',
            'Instagram Collab posts with 36 organic creators drove 44% of new monthly followers.',
            'Three alternating colour columns (terracotta, limewash, coastal blue) unified the grid.',
            'Personal DM concierge answered sizing, shipping, and styling notes within 2 hours.',
            'Seasonal Story highlights served as an interactive mobile lookbook.',
            'Organic website sessions from Facebook and Instagram grew 162% over 10 months.'
          ]
        },
        spread: {
          range: '01 to 10 mo',
          title: 'Writing for Facebook on Its Own Terms',
          abstract: 'How writing platform native Facebook stories alongside an Instagram visual grid unlocked 5.4% Facebook engagement and 148% organic follower growth.',
          notes: [
            '1  Native Facebook albums earned 4.3× more comments than identical auto crossposted Instagram links.',
            '2  Zero paid media spend across all ten months of the retainer.'
          ],
          epigraph: [
            '“Never auto-crosspost a caption written for another room.”¹',
            '“Warmth in the DMs builds repeat buyers.”²'
          ],
          keywords: ['Lifestyle Social', 'Facebook Strategy', 'Instagram Collab', 'UGC Seeding', 'Community Care'],
          essay: [
            'Most lifestyle brands treat Facebook as an afterthought and pipe cropped Instagram captions straight to their Page. Giving Facebook its own Sunday hosting posts, multi image layouts, and real comment replies reached an older audience ready to invest in craft.',
            'At the same time, Instagram stayed clean and visual, so both platforms brought in different parts of the audience.'
          ],
          folio: 'Campaign Note 04',
          codeTitle: 'Noor Living, SS24',
          code: 'IG + FB · Organic',
          colophon: 'Lifestyle Retainer · 2024'
        }
      }
    },
    {
      slug: 'lume-beauty',
      title: 'Lumé Cosmetics',
      client: 'Lumé, Editorial Colour & Lip',
      year: 2025,
      disc: ['content', 'community'],
      sector: 'Beauty',
      city: 'IG & FB',
      depth: 'concise',
      motif: 'lume',
      layout: 'A',
      kpiTag: '2.4M organic shade match views · 64 gifted creators',
      lede: 'Launching a six shade editorial lip tint collection with macro texture Reels and zero fee creator seeding.',
      summary: 'Short form Reels direction, shade comparison carousels, creator seeding outreach, and daily comment replies for a colour beauty brand.',
      meta: {
        role: 'Reels direction, seeding & community',
        team: 'Aiman (Lead SMM)',
        duration: '6 month launch retainer',
        platforms: 'Instagram & Facebook Reels'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Lumé needed to launch six rose taupe and berry lip tints into a crowded beauty market with a lean organic budget, no paid ads, and no five figure influencer deals.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We filmed 6 to 12 second tight swatch Reels in natural daylight on brushed studio aluminum and real skin tones, cut to loop cleanly and prompt friends to vote on shades.',
            'Alongside studio Reels, we handpicked 64 micro beauty creators (3k to 25k followers) for seeded mailers and turned their unboxing tags into reshared Stories and Collab Reels.'
          ]
        },
        {
          label: 'System',
          body: [
            'Comment section shade matching (“Comment your undertone and we’ll pick your shade”) drove over 1,900 organic comment threads across Instagram and Facebook Reels in the first 60 days.'
          ]
        }
      ],
      quote: {
        text: 'Our swatch Reels hit 2.4 million organic views and our hero berry tint sold out twice before we even discussed paid marketing.',
        by: 'Soraia Benali, Brand Director at Lumé Cosmetics'
      },
      specimen: {
        name: 'Shade Match Hook: Lumé Cosmetics',
        glyph: '02 vs 05',
        set: 'MACRO SWATCH REEL · COMMENT SHADE MATCH · CREATOR COLLAB',
        sample: 'Rose Taupe 02 vs Crushed Berry 05 in direct daylight. Comment your everyday undertone and we will match your shade below.'
      },
      swatches: [
        { name: 'Crushed Berry', hex: '#882447' },
        { name: 'Rose Taupe', hex: '#B47E7A' },
        { name: 'Matte Tube', hex: '#202124' },
        { name: 'Studio Tray', hex: '#D3D5D8' }
      ],
      outcomes: [
        { n: '2.4M', label: 'organic swatch Reel views' },
        { n: '64', label: 'gifted creator collabs' },
        { n: '4.1×', label: 'share to like ratio' }
      ],
      credits: [
        'Reels Direction, Seeding & Community: Aiman',
        'Macro Studio Photography: Lumé Lab',
        'Platforms: Instagram Reels, Stories & Facebook Reels'
      ],
      plates: ['lume-hero', 'lume-reel', 'lume-swatches', 'lume-creators', 'lume-comments', 'lume-carousel', 'lume-insights'],
      editorial: {
        ruled: {
          scope: ['Macro Texture Reels', 'Micro Creator Gifting', 'Comment Shade Match Care', 'FB & IG Reels Optimization'],
          featured: ['Looping Swatch Reels', '64 Gifted Creator Features', 'Undertone Carousel Guides'],
          yearLabel: '2025 Launch',
          label: 'Discovery',
          thesis: 'Replacing heavy beauty ad spend with tight daylight swatch Reels and personal undertone advice in the comments.',
          cols: [
            {
              title: 'The 9 Second Loop',
              body: 'Clean pigment swipes without cluttered text overlays hit 118% average watch time, which helped Instagram and Facebook push the Reels further organically.'
            },
            {
              title: 'Comments as Consultation',
              body: 'Every undertone question got a personal shade match within minutes, so new viewers immediately saw real answers in the comments.'
            }
          ]
        },
        trio: {
          headline: 'Selling out a debut beauty drop twice with looping swatch Reels and micro creator seeding',
          kicker: ['Lumé Cosmetics', 'Beauty · Colour', 'Organic Launch 2025'],
          context: 'New beauty brands often burn seed capital on expensive ads before testing which shades and visual hooks resonate organically.',
          challenge: 'Show true to life pigment across skin tones, get buyers talking in the comments, and earn organic creator posts with zero paid fees.',
          work: ['9 Second Swatch Reel Framework', 'Real Daylight Shade Carousels', '64 Creator Organic Seeding List', 'Live Comment Shade Matching', 'Facebook Reels Cross Distribution', 'Launch Week Story Q&A']
        },
        trifold: {
          title: 'Texture first, talk second',
          body: [
            'We started every beauty Reel right on the movement, the exact moment gloss hit brushed metal or pigment went onto skin.',
            'Sharing winning Instagram swatch clips to Facebook Reels reached a second audience and added 680k organic views with no extra filming.',
            'Weekly creator roundups credited every micro creator in captions and Story highlights, encouraging repeat organic mentions.'
          ],
          pull: 'When a 9 second swatch Reel answers the buyer’s exact question in daylight, viewers share it before the loop even finishes.',
          notes: [
            '64 handpicked micro creators gifted, and 81% posted organically without fees.',
            'Average Reel watch time hit 118% from clean loop editing.',
            '1,900+ comment replies handled personally with real undertone guidance.',
            'Facebook Reels contributed 28% of total organic launch discovery.',
            'Saveable 6 shade comparison carousel pinned to the top of Instagram profile.',
            'Hero shade Crushed Berry 05 sold out its first two production runs organically.'
          ]
        },
        spread: {
          range: '2.4M views',
          title: 'Zero Fee Creator Seeding & High Retention Macro Reels',
          abstract: 'Launch notes from Lumé Cosmetics on how studio swatch loops and active comment replies beat paid beauty benchmarks.',
          notes: [
            '1  Posts prompting undertone questions generated 5.2× more comments than standard product captions.',
            '2  Gifted micro creator Collab Reels drove 39% of new profile follows during launch month.'
          ],
          epigraph: [
            '“Show the pigment in honest daylight.”¹',
            '“Treat every comment like a counter consultation.”²'
          ],
          keywords: ['Beauty Reels', 'Creator Seeding', 'Instagram & FB Reels', 'Comment Community', 'Organic Launch'],
          essay: [
            'Beauty shoppers are tired of heavy filters and rehearsed ad scripts. Showing two shades side by side on a brushed studio tray and answering real undertone questions in the comments built instant credibility.',
            'Consistent daily replies paired with honest studio visuals helped Lumé build an active organic following from launch week.'
          ],
          folio: 'Campaign Note 05',
          codeTitle: 'Lumé Cosmetics',
          code: 'IG + FB Reels · Organic',
          colophon: 'Beauty Launch · 2025'
        }
      }
    },
    {
      slug: 'kora-knitwear',
      title: 'Kora Knitwear',
      client: 'Kora, Slow Fashion Merino',
      year: 2024,
      disc: ['strategy', 'community'],
      sector: 'Fashion',
      city: 'IG & FB',
      depth: 'concise',
      motif: 'kora',
      layout: 'B',
      kpiTag: '+165% saves · 4.6% FB community rate',
      lede: 'A capsule wardrobe content plan built on 4:5 Instagram carousels and a Facebook Care & Styling Circle.',
      summary: 'Organic strategy, monthly content calendars, knitwear care carousels, and Facebook community stewardship for a slow fashion knitwear label.',
      meta: {
        role: 'Strategy, carousels & FB community',
        team: 'Aiman (Lead SMM)',
        duration: '7 month autumn/winter retainer',
        platforms: 'Instagram & Facebook'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Kora makes investment merino sweaters designed to last a decade, meaning buyers only need two or three pieces a year. They needed an organic social strategy that kept customers engaged all winter without pushing constant newness.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We shifted the calendar to longevity storytelling: 4:5 “How to Mend, Steam & Store Merino” carousels on Instagram paired with a seasonal Facebook Care & Styling Circle where owners shared five year old Kora knits in the wild.'
          ]
        },
        {
          label: 'System',
          body: [
            'A four pillar weekly schedule (Craft, Styling, Care, Community) kept both platforms organized and easy for the team to maintain.'
          ]
        }
      ],
      quote: {
        text: 'Customers started sharing photos of three-year-old sweaters in our Facebook circle — you cannot buy trust like that with ads.',
        by: 'Maren Solberg, Founder at Kora Knitwear'
      },
      specimen: {
        name: 'Longevity Carousel: Kora Knitwear',
        glyph: '10 Yrs',
        set: 'SLIDE 01: HOOK · SLIDES 02 to 06: CARE GUIDE · SLIDE 07: SAVE PROMPT',
        sample: 'Five habits that keep fine merino knitwear smooth for ten winters without a single trip to the dry cleaner.'
      },
      swatches: [
        { name: 'Oat Merino', hex: '#E4DDD1' },
        { name: 'Espresso Wool', hex: '#2B221D' },
        { name: 'Heather Slate', hex: '#7D8285' },
        { name: 'Cedar Stitch', hex: '#8F6248' }
      ],
      outcomes: [
        { n: '+165%', label: 'carousel saves YoY' },
        { n: '4.6%', label: 'Facebook engagement rate' },
        { n: '34%', label: 'repeat buyer UGC tags' }
      ],
      credits: [
        'Organic Strategy & Community: Aiman',
        'Knitwear Archive Photography: Kora Studio',
        'Platforms: Instagram Feed, Stories & Facebook Page/Group'
      ],
      plates: ['kora-hero', 'kora-carousel', 'kora-grid', 'kora-fb', 'kora-calendar', 'kora-story', 'kora-metrics'],
      editorial: {
        ruled: {
          scope: ['Capsule Content Strategy', '4:5 Editorial Carousels', 'Facebook Care Community', 'Organic Analytics & Audits'],
          featured: ['Merino Care Carousels', 'Facebook Styling Circle', 'Autumn/Winter Content Calendar'],
          yearLabel: '2024 Season',
          label: 'Longevity',
          thesis: 'Slow fashion brands grow steadily online when they teach customers how to care for what they already own.',
          cols: [
            {
              title: 'Utility Beats Hype',
              body: 'Practical knitwear care guides (folding vs hanging, cedar storage, steaming) became Kora’s most saved posts of the year.'
            },
            {
              title: 'Owner Stories on Facebook',
              body: 'Inviting longtime buyers to post photos of well worn sweaters inside the Facebook circle gave new shoppers real proof of how the wool held up.'
            }
          ]
        },
        trio: {
          headline: 'Keeping a slow fashion wardrobe brand memorable every week without chasing fast fashion drop cycles',
          kicker: ['Kora Knitwear', 'Fashion · Slow Knitwear', 'Organic Retainer 2024'],
          context: 'Slow fashion brands release fewer collections per year, making traditional product launch social calendars feel repetitive.',
          challenge: 'Keep organic reach, saves, and community engagement steady across a seven month autumn/winter season.',
          work: ['4 Pillar Content Architecture', 'Saveable 4:5 Carousels', 'Facebook Care Circle Moderation', 'UGC Owner Spotlight Series', 'Story Styling Polls & Links', 'Monthly Performance Audits']
        },
        trifold: {
          title: 'Four pillars, zero fatigue',
          body: [
            'Each week rotated across Craft (yarn origin), Styling (three ways to layer), Care (garment longevity), and Community (real owners).',
            'That structure cut content planning time in half and gave followers a reliable weekly series to save.',
            'Facebook engagement climbed to 4.6% as members traded winter layering tips directly under weekly posts.'
          ],
          pull: 'Teach buyers how to care for what they own, and they will talk about your brand for years.',
          notes: [
            'Carousel saves rose 165% year over year across autumn/winter.',
            'Facebook Care Circle sparked 280+ owner submitted knitwear photos.',
            'Zero flash sales or paid retargeting ads during the entire season.',
            'Profile SEO rewritten around sustainable merino & capsule wardrobe terms.',
            'Story Q&A stickers gathered direct fit feedback for next year’s knit specs.',
            'Monthly scorecard tracked saves, shares, DM fit inquiries, and UGC volume.'
          ]
        },
        spread: {
          range: 'AW 2024',
          title: 'Slow Fashion Retention on Instagram & Facebook',
          abstract: 'How educational care carousels and owner led Facebook threads drove +165% saves and 34% organic UGC participation for Kora Knitwear.',
          notes: [
            '1  Garment care carousels averaged a 6.1% save rate, 3× higher than single studio lookbook photos.',
            '2  Facebook owner spotlight posts generated the longest organic comment threads of the season.'
          ],
          epigraph: [
            '“Longevity is the strongest brand story in fashion.”¹',
            '“Saves are the quietest form of purchase intent.”²'
          ],
          keywords: ['Slow Fashion', 'Instagram Carousels', 'Facebook Community', 'Content Calendar', 'Organic Growth'],
          essay: [
            'When a brand avoids fast fashion urgency, its social media should match that pace. Every Kora carousel read like a simple wardrobe manual with wide margins, numbered tips, and tight knit textures.',
            'That approach brought in repeat shoppers who saved the guides and came back each autumn.'
          ],
          folio: 'Campaign Note 06',
          codeTitle: 'Kora Knitwear, AW24',
          code: 'IG + FB · Organic',
          colophon: 'Fashion Retainer · 2024'
        }
      }
    }
  ];

  D.archive = [
    { title: 'Maison Solene', disc: ['content'], sector: 'Bridal & Silk', city: 'Instagram', year: 2024, motif: 'field', hue: '#8F6A78' },
    { title: 'Olea Apothecary', disc: ['strategy', 'community'], sector: 'Body Care', city: 'IG & FB', year: 2024, motif: 'field', hue: '#5D6E59' },
    { title: 'Studio Maren', disc: ['content'], sector: 'Eyewear', city: 'Instagram', year: 2023, motif: 'field', hue: '#31394D' },
    { title: 'Velvet & Clay', disc: ['community'], sector: 'Home Fragrance', city: 'IG & FB', year: 2023, motif: 'field', hue: '#9A5B44' },
    { title: 'Ciel Swim', disc: ['strategy', 'content'], sector: 'Resortwear', city: 'Instagram', year: 2023, motif: 'field', hue: '#2E637A' },
    { title: 'Hearth & Linen', disc: ['strategy', 'community'], sector: 'Lifestyle', city: 'Facebook', year: 2022, motif: 'field', hue: '#7B6751' }
  ];

  D.formats = [
    {
      id: 'reel-hook',
      code: 'FM-01',
      category: 'Reels',
      platform: 'Instagram Reels',
      ratio: '9:16',
      isReel: true,
      title: 'Editorial Movement & Hook Reels',
      kpi: '74% 3 sec hold · 68% new audience reach',
      cadence: '2 to 3× per week',
      duration: '8 to 18 seconds',
      plate: 'fmt-reel-hook',
      caseSlug: 'atelier-sora',
      summary: 'Calm 9:16 Reels that open right on garment drape, natural light, or hand movement with one clean headline.',
      detail: 'Built for fashion and lifestyle discovery without loud trend audio. Opening directly on physical movement with a clean caption layout keeps viewers past the 3 second mark and encourages profile visits.',
      beats: [
        '00 to 02s: Motion hook with linen drape, light shift, or a hand styling detail in frame one.',
        '02 to 08s: Three calm detail cuts (silhouette, weave texture, full look) paced to ambient sound.',
        '08 to 14s: Editorial takeaway line + soft CTA pointing to caption garment notes or Stories.'
      ]
    },
    {
      id: 'carousel-lookbook',
      code: 'FM-02',
      category: 'Carousels',
      platform: 'Instagram Feed',
      ratio: '4:5',
      isReel: false,
      title: 'Saveable Editorial Carousels',
      kpi: '4.9% save rate · 2.8× swipe through',
      cadence: '2× per week',
      duration: '5 to 8 slides',
      plate: 'fmt-carousel-lookbook',
      caseSlug: 'kora-knitwear',
      summary: 'Structured 4:5 multi slide carousels for wardrobe pairings, skincare layering guides, and brand stories people bookmark.',
      detail: 'Carousels work well for organic retention because Instagram often shows Slide 02 to people who scrolled past Slide 01. Each set follows a clear structure: a specific cover promise, uncluttered proof slides, and a summary slide worth saving.',
      beats: [
        'Slide 01: Editorial cover photograph + crisp promise headline (e.g. “3 Ways to Style 240gsm Linen”).',
        'Slides 02 to 05: Step by step look breakdowns, ingredient pairings, or care instructions.',
        'Final Slide: Quick reference checklist + quiet “Save for later / DM for sizing” prompt.'
      ]
    },
    {
      id: 'reel-beauty',
      code: 'FM-03',
      category: 'Reels',
      platform: 'IG & FB Reels',
      ratio: '9:16',
      isReel: true,
      title: 'Looping Macro Texture & Routine Reels',
      kpi: '118% avg watch time · 4.1× shares',
      cadence: '2× per week',
      duration: '7 to 14 seconds',
      plate: 'fmt-reel-beauty',
      caseSlug: 'lume-beauty',
      summary: 'Tight skincare dropper, serum, and lip tint swatch loops filmed in natural daylight for both Instagram and Facebook Reels.',
      detail: 'Made for replays and shares into friend chats. Daylight swatches answer shade questions right away, and simple caption prompts bring undertone and routine questions into the comments.',
      beats: [
        '00 to 02s: Immediate tight action, such as a serum drop on stone or a two shade swipe on a brushed tray.',
        '02 to 09s: Side by side daylight comparison with clean shade/ingredient labels.',
        'Loop Seam: Cut back cleanly to frame one while caption invites comment shade matching.'
      ]
    },
    {
      id: 'story-arc',
      code: 'FM-04',
      category: 'Stories',
      platform: 'Instagram Stories',
      ratio: '9:16',
      isReel: true,
      title: '24 Hour Soft Sell Story Arcs',
      kpi: '82% completion · 3.2× Story replies',
      cadence: '4 to 5 sequences / week',
      duration: '4 to 6 frames',
      plate: 'fmt-story-arc',
      caseSlug: 'sable-parfums',
      summary: 'Calm Story sequences mixing studio behind the scenes clips, quick mood polls, and simple DM prompts.',
      detail: 'Stories are where regulars decide to buy. Rather than posting ten link stickers in a row, each 24 hour sequence opens with studio context, adds an easy poll, answers a real customer question, and finishes with one clear link or DM invite.',
      beats: [
        'Frame 01 to 02: Behind the scenes studio clip and a quick poll sticker to open engagement.',
        'Frame 03 to 04: Product in use proof, founder note, or real customer review screenshot.',
        'Frame 05: Direct link sticker or “Reply with your shade/size” human DM prompt.'
      ]
    },
    {
      id: 'fb-community',
      code: 'FM-05',
      category: 'Facebook',
      platform: 'Facebook Pages & Groups',
      ratio: '4:5',
      isReel: false,
      title: 'Facebook Community & Essay Threads',
      kpi: '5.4% engagement · 64% weekly active',
      cadence: '3× per week',
      duration: 'Long form + multi photo',
      plate: 'fmt-fb-community',
      caseSlug: 'verve-botanical',
      summary: 'Native Facebook posts, multi photo lookbooks, and Group check ins written specifically for Facebook’s lifestyle audience.',
      detail: 'Facebook works differently from Instagram. Longer multi photo stories, real back and forth in the comments, and regular Group check ins turn casual Page followers into repeat seasonal buyers.',
      beats: [
        'Opening Hook: Conversational, editorial first two lines visible before “See more”.',
        'Visual Grid: 3 to 4 cohesive horizontal & vertical photographs arranged cleanly for Facebook’s album view.',
        'Community Prompt: Open ended routine, styling, or hosting question + personal reply to every comment.'
      ]
    },
    {
      id: 'grid-cadence',
      code: 'FM-06',
      category: 'Carousels',
      platform: 'Instagram Profile Grid',
      ratio: '4:5',
      isReel: false,
      title: '3×3 Visual Grid Architecture',
      kpi: '+186% profile to follow conversion',
      cadence: 'Planned 30 days ahead',
      duration: '9 tile harmony',
      plate: 'fmt-grid-cadence',
      caseSlug: 'noor-atelier',
      summary: 'Nine tile profile planning that balances wide shots, product macro shots, and clean Reel covers so first time visitors understand the brand at a glance.',
      detail: 'When a Reel brings a new visitor to your profile, you have a few seconds to make a clear impression. Each 9 tile block is planned for colour balance, visual breathing room, and clean pinned highlights without cluttered thumbnails.',
      beats: [
        'Column Balance: Alternate airy wide shots, tight product textures, and typographic/editorial anchors.',
        'Reel Covers: Custom 4:5 cover frames so Reels fit cleanly into the main grid.',
        'Pinned Trio: Top 3 pinned posts lock in Brand Story, Hero Collection/Routine, and Social Proof.'
      ]
    }
  ];

  D.pillars = [
    { n: '01', title: '100% organic, zero paid ads', body: 'Every plan earns attention through strong visuals, clear copy, and a steady schedule, with no boosted posts or ad budgets.' },
    { n: '02', title: 'Editorial taste meets retention', body: 'Fashion, beauty, and lifestyle buyers size up a brand in two seconds. Every Reel, carousel, and cover is art directed so your feed looks distinct and cohesive.' },
    { n: '03', title: 'Native to IG & Facebook', body: 'Instagram and Facebook have different audiences and pacing. I write, crop, and schedule natively for each instead of auto crossposting.' },
    { n: '04', title: 'Human community care', body: 'Personal replies in comments, Stories, and DMs build buyer trust and word of mouth, and both platforms reward active threads.' }
  ];

  D.ledger = [
    { year: '2025', event: 'Surpassed 14M+ cumulative organic views across fashion & beauty retainers', place: 'IG & FB' },
    { year: '2025', event: 'Led Lumé Cosmetics zero ad launch, 2.4M organic swatch Reel views', place: 'Beauty' },
    { year: '2025', event: 'Built Verve Botanical Facebook Ritual Club to 3,400 organic members', place: 'Skincare' },
    { year: '2024', event: 'Directed Atelier Sora 9 month organic rebuild (+214% reach)', place: 'Fashion' },
    { year: '2024', event: 'Revitalized Noor Living Facebook Page to 5.4% organic engagement', place: 'Lifestyle' },
    { year: '2023', event: 'Expanded full organic management practice into niche beauty & fragrance', place: 'Remote' },
    { year: '2022', event: 'Launched independent social media management desk for lifestyle labels', place: 'IG & FB' }
  ];

  D.clients = [
    'Atelier Sora', 'Verve Botanical', 'Sable Parfums', 'Noor Living',
    'Lumé Cosmetics', 'Kora Knitwear', 'Maison Solene', 'Olea Apothecary',
    'Studio Maren', 'Velvet & Clay', 'Ciel Swim', 'Hearth & Linen'
  ];

  D.currently = [
    { k: 'scripting', v: 'SS26 linen tailoring Reels & 3×3 grid' },
    { k: 'growing', v: 'Organic skincare Facebook Ritual Club' },
    { k: 'auditing', v: 'Two Q1 fashion & beauty IG profiles' }
  ];

  D.services = [
    {
      id: 'strategy',
      label: 'Organic Strategy & Audits',
      items: ['Full IG & FB profile audits', 'Bio & keyword SEO optimization', 'Monthly 30 day content calendars', 'Launch & seasonal campaign roadmaps']
    },
    {
      id: 'content',
      label: 'Content, Reels & Grid',
      items: ['9:16 Reels scripting & editing direction', 'Saveable 4:5 editorial carousels', '3×3 visual grid curation & custom covers', 'Brand voice captions & Story sequences']
    },
    {
      id: 'community',
      label: 'Community & DM Care',
      items: ['Daily comment & DM management', 'Facebook Page & Group stewardship', 'Proactive outbound niche engagement', 'Warm customer & styling inquiry replies']
    },
    {
      id: 'insights',
      label: 'Seeding & Organic Analytics',
      items: ['Gifted micro creator & UGC coordination', 'Instagram Collab post rollouts', 'Watch time, save & share tracking', 'Clear monthly organic insights reports']
    }
  ];

  D.faq = [
    {
      q: 'Do you run paid Facebook or Instagram ads?',
      a: 'No. I focus 100% on organic social media management across Instagram and Facebook: strategy, content calendars, Reels direction, carousels, copywriting, Stories, creator gifting, daily comment and DM replies, and monthly reporting. If you already run ads, I can coordinate with your media buyer so the organic feed stays aligned.'
    },
    {
      q: 'What does a monthly organic retainer include?',
      a: 'A full monthly retainer covers strategy, a 30 day content calendar, Reels scripting and editing direction, 4:5 carousel design, separate Instagram and Facebook copywriting, Story sequences, scheduling, daily comment and DM replies, and a monthly report.'
    },
    {
      q: 'Do I need to send you products or film everything myself?',
      a: 'Either works. Many clients ship seasonal pieces for remote still life and texture shoots, or I send simple 15 minute weekly shot lists that you or your studio team can film on a phone in natural light.'
    },
    {
      q: 'How soon do we see organic results?',
      a: 'Your grid, visual consistency, and reply speed improve in the first month. Stronger organic discovery (higher new audience Reel reach, steady carousel saves, and active Facebook threads) usually builds across months two and three, which is why retainers start on a 3 month schedule.'
    }
  ];

  D.letter = {
    needs: [
      'full Instagram & Facebook management',
      'organic Reels & content direction',
      'a 3×3 grid refresh & content calendar',
      'daily community, Group & DM management',
      'an organic seasonal launch campaign'
    ],
    starts: ['this month', 'next month', 'for our upcoming drop', 'next quarter', 'whenever a slot opens'],
    budgets: {
      USD: ['$1.2k to $2k / mo', '$2k to $3.5k / mo', '$3.5k to $5k / mo', 'single audit'],
      EUR: ['€1.1k to €1.8k / mo', '€1.8k to €3.2k / mo', '€3.2k to €4.6k / mo', 'single audit'],
      GBP: ['£1k to £1.6k / mo', '£1.6k to £2.8k / mo', '£2.8k to £4k / mo', 'single audit']
    }
  };

  window.AIMAN_DATA = D;
})();
