/* AIMAN — Organic Social Media Management content model. Exposes window.AIMAN_DATA */
(function () {
  var D = {};

  D.studio = {
    name: 'Aiman',
    short: 'Aiman',
    handle: '@aiman.social',
    email: 'hello@aiman-social.example',
    line: 'Organic Instagram & Facebook management, Reels direction, and community building for fashion, beauty, and lifestyle brands.',
    platforms: 'Instagram & Facebook · 100% Organic (No Paid Ads)',
    approachStatement: 'Organic social should feel like an editorial magazine people genuinely want in their feed — never a loud ad funnel. I manage Instagram and Facebook end to end for fashion, beauty, and lifestyle brands, pairing disciplined visual grids and hook-first Reels with warm daily community care.',
    homeCta: 'Ready to build an Instagram and Facebook presence people actually save, share, and buy from organically?',
    aboutBio: 'Most fashion, beauty, and lifestyle brands do not have a reach problem — they have a clarity and consistency problem. I run Instagram and Facebook completely organically: shaping your visual grid, directing saveable Reels and carousels, and answering your community with genuine human warmth.',
    aboutCredit: 'Aiman — Independent Social Media Manager. Dedicated 100% to organic growth on Instagram and Facebook (no paid ad buying).',
    deskCaption: 'Studio desk — linen moodboards, colour swatches, and monthly grid proofs.',
    desks: [
      { city: 'Primary Desk', code: 'UTC', tz: 'Europe/London', coords: 'Instagram & Facebook · Remote Worldwide', address: 'Retainers, monthly calendars & live community hours', hours: [9, 18] },
      { city: 'Client Syncs', code: 'EST', tz: 'America/New_York', coords: 'Fashion · Beauty · Lifestyle Brands', address: 'Weekly Reels reviews, DM playbooks & monthly reports', hours: [9, 17] }
    ],
    availability: 'Accepting two new organic monthly retainers for Q1.'
  };

  D.heroMetrics = [
    { n: '14M+', k: 'Organic Instagram & Facebook views' },
    { n: '100%', k: 'Organic growth — zero paid ad spend' },
    { n: '4.8%', k: 'Average carousel save & share rate' },
    { n: '18', k: 'Fashion, beauty & lifestyle brands' }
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
      client: 'Atelier Sora — Linen & Tailoring',
      year: 2025,
      disc: ['strategy', 'content'],
      sector: 'Fashion',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'sora',
      layout: 'A',
      kpiTag: '+214% organic reach · 4.9% save rate · $0 ad spend',
      lede: 'Rebuilding an independent linen tailoring label around unhurried 9:16 Reels and saveable styling carousels.',
      summary: 'Full organic Instagram and Facebook management, monthly content direction, and editorial grid architecture for a minimalist resortwear house.',
      meta: {
        role: 'Strategy, Reels direction, grid & copy',
        team: 'Aiman (Lead SMM) with in-house photographer',
        duration: '9-month retainer',
        platforms: 'Instagram & Facebook'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Atelier Sora had exquisite garment photography sitting unused on hard drives while their Instagram grid posted sporadically around sales. Reach had stalled below 2,000 accounts per post, and their Facebook Page had gone silent for eight months.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We replaced product-only catalog drops with a disciplined weekly cadence: two founder-led tailoring Reels showing drape and fabric movement, two 4:5 styling carousels engineered for saves, and structured Facebook albums that spoke directly to returning collectors.',
            'Every caption was rewritten as a short garment note — listing fabric weight, styling pairings, and care tips — turning passive scrollers into active savers and DM shoppers.'
          ]
        },
        {
          label: 'System',
          body: [
            'A rolling 30-day Notion content calendar paired with a 3×3 visual grid rhythm (wide architectural frame, close-up linen texture, motion Reel cover) kept both platforms consistent without burning out the atelier team.'
          ]
        }
      ],
      quote: {
        text: 'For the first time, clients walk into the showroom holding screenshots of our Instagram carousels and asking for exact looks by name.',
        by: 'Nadia Lindqvist, Founder at Atelier Sora'
      },
      specimen: {
        name: 'Caption & Hook Voice — Atelier Sora',
        glyph: '3 Ways',
        set: 'IG REEL HOOK · CAROUSEL SLIDE 01 · FB GARMENT NOTE',
        sample: 'How 240gsm Belgian linen holds its shoulder line after six hours of travel — three pairings from the SS25 rack.'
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
        'Social Strategy & Management — Aiman',
        'Garment Photography — Atelier Sora Studio',
        'Platforms — Instagram Reels, Feed, Stories & Facebook Page'
      ],
      plates: ['sora-hero', 'sora-grid', 'sora-reel', 'sora-calendar', 'sora-carousel', 'sora-fb', 'sora-insights'],
      editorial: {
        ruled: {
          scope: ['Instagram & Facebook Strategy', '9:16 Reels Scripting', '3×3 Visual Grid Curation', 'Editorial Caption Copywriting'],
          featured: ['Instagram Reels', '4:5 Styling Carousels', 'Facebook Lookbook Albums'],
          yearLabel: '2025 Retainer',
          label: 'Positioning',
          thesis: 'Turning quiet architectural tailoring into repeatable organic discovery by letting fabric motion lead the first two seconds of every Reel.',
          cols: [
            {
              title: 'Motion Before Static',
              body: 'Static lookbook frames rarely escape existing followers. Opening every weekly drop with a 7-second natural-light garment movement Reel expanded non-follower reach to 71%.'
            },
            {
              title: 'Saveable Wardrobe Math',
              body: 'Each 4:5 carousel broke down one hero jacket across five everyday pairings, lifting saves per post from 19 to over 420 organically.'
            }
          ]
        },
        trio: {
          headline: 'Building an unmistakable organic fashion presence across Instagram and Facebook without running a single boosted post',
          kicker: ['Atelier Sora', 'Fashion · Tailoring', 'Organic Retainer 2025'],
          context: 'Independent slow-fashion brands often feel pressured into expensive ad funnels just to keep seasonal collections visible.',
          challenge: 'Rebuild organic discovery, elevate visual consistency across both Instagram and Facebook, and convert Story replies into showroom appointments.',
          work: ['Full Account Audit & Bio SEO', 'Monthly 30-Day Content Calendar', 'Reels Shot Lists & Cut Direction', '4:5 Carousel Editorial Layouts', 'Facebook Collection Storytelling', 'Daily DM & Comment Care']
        },
        trifold: {
          title: 'The nine-tile rhythm',
          body: [
            'Before publishing a single frame, we plan nine Instagram tiles together so light direction, negative space, and fabric tone breathe across the profile.',
            'Facebook posts mirror the weekly editorial anchor with longer garment provenance stories and direct sizing Q&A in the comments.',
            'Weekly Story sequences close the loop with two-tap fit polls and effortless DM keyword prompts handled by hand.'
          ],
          pull: 'When a fashion grid reads like an editorial magazine, followers treat every drop like an issue worth saving.',
          notes: [
            '4 Reels, 3 editorial carousels, and daily Stories published every week on Instagram.',
            'Cross-adapted native Facebook posts written specifically for longer reading time.',
            'Zero stock audio trends — paired strictly with calm studio ambient & voiceover.',
            'Instagram bio & alt-text optimized for organic search around linen tailoring.',
            'Manual DM styling replies answered within 3 business hours during launch weeks.',
            'Monthly reporting deck tracking saves, shares, watch-time retention, and DM leads.'
          ]
        },
        spread: {
          range: '01—09 mo',
          title: 'Organic Discovery Without Discount Noise',
          abstract: 'Notes from nine months managing Atelier Sora across Instagram and Facebook — proving that deliberate pacing and editorial taste outperform daily trend-chasing.',
          notes: [
            '1  Average 3-second Reel hold rate climbed from 41% to 74% after shifting to movement openers.',
            '2  Facebook Page organic link clicks tripled once catalog links moved from captions into first-comment styling notes.'
          ],
          epigraph: [
            '“Let the linen move in frame one.”¹',
            '“Write captions people bookmark before payday.”²'
          ],
          keywords: ['Organic Fashion Social', 'Instagram Reels', '3×3 Grid System', 'Facebook Page', 'Zero Paid Ads'],
          essay: [
            'Most fashion accounts fail organically because every post asks for a sale before giving the viewer a reason to linger. By shifting 70% of the calendar into tactile fabric studies, studio fittings, and pairing guides, Atelier Sora became a reference account rather than a storefront.',
            'Over three quarters, organic non-follower impressions grew 214% and seasonal capsules sold through waitlists gathered entirely from Instagram Stories and Facebook community replies.'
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
      client: 'Verve Botanical — Clean Skincare',
      year: 2025,
      disc: ['strategy', 'community'],
      sector: 'Beauty',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'verve',
      layout: 'B',
      kpiTag: '1.8M organic Reel views · 3.4k FB Club members',
      lede: 'Growing a botanical skincare community across Instagram Reels and a high-trust Facebook Ritual Club.',
      summary: 'Organic strategy, ingredient-education Reels, and daily Facebook Group & Instagram DM community management for a clean skincare studio.',
      meta: {
        role: 'Strategy, community & FB Group lead',
        team: 'Aiman (Lead SMM), Brand Founder',
        duration: '12-month retainer',
        platforms: 'Instagram & Facebook Group'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Verve Botanical launched with three hero botanical serums and a loyal word-of-mouth following, but struggled to explain active-ingredient routines on social media without sounding overly clinical or salesy.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We turned customer skin questions from DMs directly into our weekly content engine: 30-second ingredient myth-buster Reels on Instagram paired with weekly routine check-in threads inside a dedicated Facebook Ritual Club.',
            'Instead of automated bot replies, every comment and DM received a calm, human routine recommendation — turning one-time serum buyers into vocal community advocates.'
          ]
        },
        {
          label: 'System',
          body: [
            'A shared DM Question Bank feeds next month’s Reels scripts, carousel infographics, and Friday Facebook AMA threads — creating a self-sustaining organic content loop.'
          ]
        }
      ],
      quote: {
        text: 'Our Facebook community now answers each other’s skincare layering questions before we even log in for the morning.',
        by: 'Dr. Clara Mensah, Co-Founder at Verve Botanical'
      },
      specimen: {
        name: 'Routine Education Hook — Verve Botanical',
        glyph: 'AM / PM',
        set: 'REEL OPENER · FB GROUP PROMPT · DM ROUTINE CARD',
        sample: 'Why applying botanical oil onto completely dry skin wastes half the bottle — the 15-second damp-skin reset.'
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
        { n: '68%', label: 'non-follower organic discovery' }
      ],
      credits: [
        'Organic Social & Community — Aiman',
        'Founder Voice & Formulation Notes — Verve Lab',
        'Platforms — Instagram Reels, Stories, DMs & Facebook Group'
      ],
      plates: ['verve-hero', 'verve-fbclub', 'verve-reel', 'verve-carousel', 'verve-dms', 'verve-calendar', 'verve-retention'],
      editorial: {
        ruled: {
          scope: ['Organic Growth Strategy', 'Facebook Group Architecture', 'Ingredient-Education Reels', 'Human DM & Comment Care'],
          featured: ['Facebook Ritual Club', 'Instagram Routine Reels', 'Saveable Layering Guides'],
          yearLabel: '2025 Retainer',
          label: 'Community',
          thesis: 'Turning real skincare DM questions into a high-retention Instagram Reels library and a peer-led Facebook Ritual Club.',
          cols: [
            {
              title: 'Inbox as Editorial Desk',
              body: 'Every repeated question about niacinamide, layering order, or winter barrier repair became a scripted 25-second Reel and a pinned Facebook guide.'
            },
            {
              title: 'Retention Over Hype',
              body: 'Beauty buyers replenish every 60 to 90 days. Consistent organic education kept Verve top-of-mind right when bottles ran empty.'
            }
          ]
        },
        trio: {
          headline: 'Building organic skincare trust on Instagram and Facebook through clear routines and genuine daily conversation',
          kicker: ['Verve Botanical', 'Clean Beauty · Skincare', 'Organic Retainer 2025'],
          context: 'Clean beauty feeds are crowded with loud claims and paid influencer blitzes that erode long-term customer trust.',
          challenge: 'Educate first-time buyers on gentle layering routines, nurture repeat refills organically, and make Facebook a genuine community hub.',
          work: ['DM Question-to-Content System', 'Facebook Ritual Club Launch', 'Texture & Dropper Reel Templates', '4:5 Ingredient Cheat-Sheet Carousels', 'Daily Comment & DM Triage', 'Monthly Retention Reporting']
        },
        trifold: {
          title: 'Inside the Ritual Club loop',
          body: [
            'Every Monday inside Facebook, a structured skin-diary check-in thread invites members to share weather shifts and routine tweaks.',
            'Top questions get answered in Wednesday Instagram Reels using macro dropper footage and clean Swiss-inspired on-screen captions.',
            'By Friday, a 5-slide Instagram carousel summarises the takeaway so followers can save it straight to their skincare folder.'
          ],
          pull: 'Every question answered thoughtfully in the comments becomes next week’s highest-saving organic post.',
          notes: [
            'Zero paid boost or giveaway loops — 100% organic audience compounding.',
            'Facebook Group grew from 0 to 3,400 verified members via Story invites & packaging inserts.',
            'Average Reel completion rate hit 61% across 20–30 second routine explainers.',
            'DM response SLA held under 2 hours Mon–Fri with bespoke routine cards.',
            'Carousel saves drove 38% of recurring profile revisits each month.',
            'Monthly cohort analytics tracked organic refill mentions and UGC tags.'
          ]
        },
        spread: {
          range: '1.8M views',
          title: 'The Inbox-First Organic Skincare Engine',
          abstract: 'How mapping daily Instagram DMs and Facebook Group discussions eliminated creative guesswork and delivered 1.8 million organic views over twelve months.',
          notes: [
            '1  DM-sourced topics outperformed generic trend audio by 3.1× on saves and shares.',
            '2  Facebook Group weekly active participation averaged 64% across all 52 weeks.'
          ],
          epigraph: [
            '“Answer one customer well, then film it for ten thousand.”¹',
            '“Community is the moat paid ads cannot rent.”²'
          ],
          keywords: ['Clean Beauty Social', 'Facebook Group', 'Instagram Reels', 'DM Management', 'Organic Growth'],
          essay: [
            'Skincare customers rarely convert from a single flashy reel; they convert after watching three calm explanations and seeing real replies in the comments. Our work focused on making Verve’s Instagram and Facebook feel like an approachable studio consultation.',
            'Because we never relied on paid reach, every follower earned stayed engaged — giving Verve predictable organic launch spikes every time a new botanical mist released.'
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
      client: 'Sable Parfums — Niche Fragrance',
      year: 2024,
      disc: ['content'],
      sector: 'Beauty',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'sable',
      layout: 'C',
      kpiTag: '+186% profile visits · 3.2× Story replies',
      lede: 'Translating scent notes into atmospheric Instagram Story arcs, macro Reels, and collectible carousel essays.',
      summary: 'Visual grid curation, short-form sensory Reels, Story launch sequences, and editorial copywriting for an independent fragrance house.',
      meta: {
        role: 'Content direction, Reels & Story arcs',
        team: 'Aiman (Lead SMM)',
        duration: '8-month retainer',
        platforms: 'Instagram & Facebook'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Fragrance cannot be smelled through a phone screen. Sable Parfums needed an organic social language moody and tactile enough to make followers picture smoked fig, cedar, and dry limestone from a single swipe.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We built a signature “Scent Note Dossier” format: slow 9:16 sensory Reels pairing raw studio sound (glass clink, dry olive branch, atomizer mist) with minimal editorial typography, followed by 5-frame Instagram Story arcs that walked followers through top, heart, and base notes.',
            'On Facebook, long-form “Perfumer’s Notebook” posts invited fragrance enthusiasts to share memory associations — sparking organic shares across niche fragrance groups.'
          ]
        },
        {
          label: 'System',
          body: [
            'Each seasonal scent drop followed a 14-day organic Story countdown and waitlist cadence that sold through discovery sets without a single paid impression.'
          ]
        }
      ],
      quote: {
        text: 'People write in our DMs describing how our Reels make them feel the exact warmth of the perfume before the discovery kit even arrives.',
        by: 'Henriette Delacroix, Creative Lead at Sable Parfums'
      },
      specimen: {
        name: 'Sensory Story Copy — Sable Parfums',
        glyph: 'No. 04',
        set: 'TOP: GREEN FIG · HEART: WARM LIMESTONE · BASE: SMOKED CEDAR',
        sample: 'Fourteen days before the bottle opens — a quiet study in smoked cedar, dry olive leaf, and late-October afternoon light.'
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
        'Content Direction & Social Management — Aiman',
        'Still Life Art Direction — Sable Studio',
        'Platforms — Instagram Reels, Stories, Grid & Facebook Page'
      ],
      plates: ['sable-hero', 'sable-story', 'sable-dossier', 'sable-reel', 'sable-grid', 'sable-fb', 'sable-launch'],
      editorial: {
        ruled: {
          scope: ['Editorial Grid Curation', 'ASMR & Sensory Reels', '14-Day Story Launch Arcs', 'Fragrance Copywriting'],
          featured: ['Sensory Macro Reels', 'Scent Note Carousels', 'Perfumer’s Notebook on FB'],
          yearLabel: '2024 Retainer',
          label: 'Atmosphere',
          thesis: 'Making invisible fragrance notes tangible on Instagram and Facebook through paced sensory Reels, tactile lighting, and poetic Story arcs.',
          cols: [
            {
              title: 'Sound & Pacing',
              body: 'Replacing trending pop audio with crisp recorded studio textures — atomizer mist, linen rustle, glass caps — doubled Reel rewatch rates.'
            },
            {
              title: 'Story-Led Waitlists',
              body: 'Interactive Story mood polls let followers vote on sample pairings, lifting Story replies 3.2× and driving 412 organic waitlist signups per scent.'
            }
          ]
        },
        trio: {
          headline: 'Giving a niche fragrance house a sensory organic voice that sells discovery sets purely through storytelling',
          kicker: ['Sable Parfums', 'Beauty · Fragrance', 'Organic Retainer 2024'],
          context: 'Online fragrance buyers hesitate without a physical blotter strip, making atmosphere and editorial credibility essential.',
          challenge: 'Translate subtle botanical and woody accords into thumb-stopping Instagram Reels and thoughtful Facebook conversations.',
          work: ['Sensory Reel Storyboarding', 'Scent Dossier Carousel System', '14-Day Organic Launch Stories', 'Facebook Perfumer Notes', 'Bio & Highlights Architecture', 'Creator Sample Seeding']
        },
        trifold: {
          title: 'Fourteen days to launch',
          body: [
            'Every new bottle begins two weeks ahead with ingredient provenance Stories — raw cedar shavings, glass foundry clips, and scent-memory polls.',
            'Three days before release, a 9:16 sensory Reel drops alongside a saveable Scent Note Carousel breaking down longevity and layering.',
            'Launch day stays quiet and confident: direct Story links, pinned Facebook notes, and human DM replies helping followers choose their sample.'
          ],
          pull: 'You do not need loud promotions to sell luxury fragrance organically — you need atmosphere people want to live inside.',
          notes: [
            'Natural-sound sensory Reels averaged 1.4× replays per viewer.',
            'Instagram Story Highlights organized cleanly by Scent Family & Layering.',
            'Organic gifting sent to 28 micro aesthetic creators with zero paid fees.',
            'Facebook long-form essays drove high-intent organic shares from fragrance forums.',
            'Zero discount codes needed across all three 2024 seasonal releases.',
            'Consistent typography and warm stone palette unified every cover frame.'
          ]
        },
        spread: {
          range: '14-day arc',
          title: 'Designing Scent for the Silent Scroll',
          abstract: 'An editorial breakdown of how tactile sound design, micro-copy, and disciplined Story sequencing lifted organic discovery kit waitlists for Sable Parfums.',
          notes: [
            '1  82% of Instagram Story viewers watched all 5 frames of the Scent Dossier sequence.',
            '2  Organic waitlist conversions accounted for 61% of opening-week discovery kit orders.'
          ],
          epigraph: [
            '“Let the viewer hear the glass cap click.”¹',
            '“Slow pacing stands out in a frantic feed.”²'
          ],
          keywords: ['Fragrance Social', 'Sensory Reels', 'Instagram Stories', 'Luxury Editorial', 'Organic Launch'],
          essay: [
            'When everyone in beauty shouts in the first second with flashing captions, calm confidence becomes the sharpest pattern interrupt. Every Sable Reel held a single sunlit stone frame while minimal text named the three scent notes.',
            'That restraint invited viewers to linger, replay, and share the post into group chats — driving steady organic discovery week after week.'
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
      client: 'Noor Living — Resortwear & Objects',
      year: 2024,
      disc: ['strategy', 'content', 'community'],
      sector: 'Lifestyle',
      city: 'IG & FB',
      depth: 'deep',
      motif: 'noor',
      layout: 'D',
      kpiTag: '+148% follower growth · 5.4% FB engagement',
      lede: 'Unifying Mediterranean silk resortwear and stoneware home objects under one warm, slow-living social rhythm.',
      summary: 'End-to-end Instagram and Facebook management, UGC creator coordination, community engagement, and seasonal launch calendars.',
      meta: {
        role: 'Full organic SMM (IG & FB)',
        team: 'Aiman (Lead SMM)',
        duration: '10-month retainer',
        platforms: 'Instagram & Facebook'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Noor Living bridged two worlds — terracotta silk resortwear and handcrafted ceramic tableware — leaving their Instagram grid feeling split in half and their Facebook Page largely ignored by coastal lifestyle shoppers.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We anchored both product lines around a shared “Sunlit Table & Wardrobe” editorial narrative: pairing draped silk looks beside ceramic tabletop rituals in 3×3 grid columns and weekend travel carousels.',
            'On Facebook, curated photo essays and Sunday hosting checklists resonated deeply with lifestyle buyers aged 30–54, lifting Facebook Page engagement to 5.4%.'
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
        name: 'Slow-Living Caption — Noor Living',
        glyph: 'Sunlit',
        set: 'IG CAROUSEL · FB WEEKEND ESSAY · STORY HOSTING LIST',
        sample: 'Packing light for five coastal days: one terracotta silk wrap that moves from morning terrace coffee to late-evening dinner.'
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
        'Full Social Media Management — Aiman',
        'Creator Seeding & UGC Curation — Aiman',
        'Platforms — Instagram Feed, Reels, Stories & Facebook Page'
      ],
      plates: ['noor-hero', 'noor-grid', 'noor-fb', 'noor-ugc', 'noor-story', 'noor-calendar', 'noor-growth'],
      editorial: {
        ruled: {
          scope: ['Full IG & FB Management', 'Creator & UGC Coordination', '3×3 Visual Grid Alignment', 'Daily Community & DM Care'],
          featured: ['Sunlit Editorial Grid', 'Facebook Weekend Essays', 'Boutique Hotel Collabs'],
          yearLabel: '2024 Retainer',
          label: 'Lifestyle',
          thesis: 'Bridging fashion and home objects under one cohesive coastal rhythm so Instagram attracts new eyes and Facebook converts loyal collectors.',
          cols: [
            {
              title: 'Two Platforms, Two Tempos',
              body: 'Instagram carried visual inspiration — breezy 9:16 packing Reels and sunlit carousels — while Facebook hosted richer hosting checklists, care guides, and multi-photo stories.'
            },
            {
              title: 'Gifted Creator Ecosystem',
              body: 'Instead of paid ad creatives, we coordinated organic gifting with 36 boutique tastemakers and interior stylists, generating authentic collaborative posts every week.'
            }
          ]
        },
        trio: {
          headline: 'Turning a dual-category lifestyle studio into a cohesive organic world across Instagram and Facebook',
          kicker: ['Noor Living', 'Lifestyle & Resortwear', 'Organic Retainer 2024'],
          context: 'Multi-category lifestyle labels often confuse audiences when fashion looks and homeware posts alternate without a connecting visual thread.',
          challenge: 'Unify colour, pacing, and voice across both platforms while revitalizing an underperforming Facebook Page purely organically.',
          work: ['Dual-Category Grid Blueprint', 'Instagram Reels & Packing Guides', 'Facebook Photo Essays & Albums', 'Gifted Creator Seeding Outreach', 'Daily Comment & DM Concierge', 'Monthly Cross-Platform Insights']
        },
        trifold: {
          title: 'Designing for saves & shares',
          body: [
            'Every Sunday morning on Facebook, a curated multi-photo essay paired a seasonal table setting with one draped silk piece — becoming Noor’s most-shared recurring series.',
            'On Instagram, collaborative posts (`Collab` feature) with partner ceramicists and boutique stays introduced Noor to warm, like-minded audiences organically.',
            'Daily proactive engagement across niche interior and slow-fashion accounts kept profile discovery climbing steadily between launches.'
          ],
          pull: 'Facebook thrives when treated as an editorial salon rather than an afterthought auto-crosspost from Instagram.',
          notes: [
            'Native Facebook copywritten separately from Instagram captions — zero lazy auto-sync.',
            'Instagram Collab posts with 36 organic creators drove 44% of new monthly followers.',
            'Three alternating colour columns (terracotta, limewash, coastal blue) unified the grid.',
            'High-touch DM concierge answered sizing, shipping, and styling notes within 2 hours.',
            'Seasonal Story highlights served as an interactive mobile lookbook.',
            'Organic website sessions from Facebook and Instagram grew 162% over 10 months.'
          ]
        },
        spread: {
          range: '01—10 mo',
          title: 'Treating Facebook as an Editorial Salon, Not a Mirror',
          abstract: 'How writing platform-native Facebook stories alongside an Instagram visual grid unlocked 5.4% Facebook engagement and 148% organic follower growth.',
          notes: [
            '1  Native Facebook albums earned 4.3× more comments than identical auto-crossposted Instagram links.',
            '2  Zero paid media spend across all ten months of the retainer.'
          ],
          epigraph: [
            '“Never auto-crosspost a caption written for another room.”¹',
            '“Warmth in the DMs builds repeat buyers.”²'
          ],
          keywords: ['Lifestyle Social', 'Facebook Strategy', 'Instagram Collab', 'UGC Seeding', 'Community Care'],
          essay: [
            'Most lifestyle brands neglect Facebook by piping cropped Instagram captions straight into their Page. By giving Facebook its own Sunday hosting essay, clean multi-image layouts, and genuine comment dialogue, Noor tapped into an older, high-intent audience ready to invest in craft.',
            'Meanwhile, Instagram stayed crisp, kinetic, and visually magnetic — creating a balanced two-platform organic flywheel.'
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
      client: 'Lumé — Editorial Colour & Lip',
      year: 2025,
      disc: ['content', 'community'],
      sector: 'Beauty',
      city: 'IG & FB',
      depth: 'concise',
      motif: 'lume',
      layout: 'A',
      kpiTag: '2.4M organic shade-match views · 64 gifted creators',
      lede: 'Launching a six-shade editorial lip tint collection with macro texture Reels and zero-fee creator seeding.',
      summary: 'Short-form Reels direction, shade-comparison carousels, creator seeding outreach, and daily comment community building for a modern colour beauty brand.',
      meta: {
        role: 'Reels direction, seeding & community',
        team: 'Aiman (Lead SMM)',
        duration: '6-month launch retainer',
        platforms: 'Instagram & Facebook Reels'
      },
      sections: [
        {
          label: 'Brief',
          body: [
            'Lumé needed to launch six rose-taupe and berry lip tints into a saturated beauty feed with a lean organic budget — zero paid ads and zero five-figure influencer sponsorships.'
          ]
        },
        {
          label: 'Approach',
          body: [
            'We engineered ultra-crisp 6-to-12 second macro swatch Reels filmed in natural daylight on brushed studio aluminum and real skin tones, designed specifically for looping replays and "send to a friend" shade votes.',
            'Alongside studio Reels, we hand-picked 64 micro beauty creators (3k–25k followers) for thoughtful seeded mailers, turning every unboxing tag into reshared Stories and collaborative Reels.'
          ]
        },
        {
          label: 'System',
          body: [
            'Comment-section shade matching (“Comment your undertone and we’ll pick your shade”) drove over 1,900 organic comment threads across Instagram and Facebook Reels in the first 60 days.'
          ]
        }
      ],
      quote: {
        text: 'Our swatch Reels hit 2.4 million organic views and our hero berry tint sold out twice before we even discussed paid marketing.',
        by: 'Soraia Benali, Brand Director at Lumé Cosmetics'
      },
      specimen: {
        name: 'Shade-Match Hook — Lumé Cosmetics',
        glyph: '02 vs 05',
        set: 'MACRO SWATCH REEL · COMMENT SHADE MATCH · CREATOR COLLAB',
        sample: 'Rose-Taupe 02 vs Crushed Berry 05 in direct daylight — comment your everyday undertone and we will match your shade below.'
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
        { n: '4.1×', label: 'share-to-like ratio' }
      ],
      credits: [
        'Reels Direction, Seeding & Community — Aiman',
        'Macro Studio Photography — Lumé Lab',
        'Platforms — Instagram Reels, Stories & Facebook Reels'
      ],
      plates: ['lume-hero', 'lume-reel', 'lume-swatches', 'lume-creators', 'lume-comments', 'lume-carousel', 'lume-insights'],
      editorial: {
        ruled: {
          scope: ['Macro Texture Reels', 'Micro-Creator Gifting', 'Comment Shade-Match Care', 'FB & IG Reels Optimization'],
          featured: ['Looping Swatch Reels', '64 Gifted Creator Features', 'Undertone Carousel Guides'],
          yearLabel: '2025 Launch',
          label: 'Discovery',
          thesis: 'Replacing costly beauty ad spend with hyper-tactile macro swatch Reels and genuine one-to-one undertone recommendations in the comments.',
          cols: [
            {
              title: 'The 9-Second Loop',
              body: 'Short, satisfying pigment swipes without cluttering overlays achieved 118% average watch time, signalling Instagram and Facebook algorithms to push Reels organically.'
            },
            {
              title: 'Comments as Consultation',
              body: 'Every undertone question received a tailored shade pairing in minutes, turning the comment section into living social proof for new viewers.'
            }
          ]
        },
        trio: {
          headline: 'Selling out a debut beauty drop twice using looping macro Reels and thoughtful micro-creator seeding',
          kicker: ['Lumé Cosmetics', 'Beauty · Colour', 'Organic Launch 2025'],
          context: 'New beauty brands often burn seed capital on expensive ads before testing which shades and visual hooks resonate organically.',
          challenge: 'Demonstrate true-to-life pigment across skin tones, spark comment conversations, and earn organic creator love with zero paid fees.',
          work: ['9-Second Swatch Reel Framework', 'Real-Daylight Shade Carousels', '64-Creator Organic Seeding List', 'Live Comment Shade-Matching', 'Facebook Reels Cross-Distribution', 'Launch-Week Story Q&A']
        },
        trifold: {
          title: 'Texture first, talk second',
          body: [
            'We cut every beauty Reel right at the point of motion — the exact moment gloss hits brushed metal or pigment glides onto skin.',
            'Facebook Reels extended every winning Instagram swatch clip to a second discovery audience, adding 680k incremental organic views at zero extra production cost.',
            'Weekly creator roundups credited every micro-creator in captions and Story highlights, encouraging repeat organic mentions.'
          ],
          pull: 'When a 9-second swatch Reel answers the buyer’s exact question in daylight, viewers share it before the loop even finishes.',
          notes: [
            '64 hand-selected micro creators gifted — 81% posted organically without fees.',
            'Average Reel watch time hit 118% thanks to seamless loop editing.',
            '1,900+ comment replies handled personally with real undertone guidance.',
            'Facebook Reels contributed 28% of total organic launch discovery.',
            'Saveable 6-shade comparison carousel pinned to the top of Instagram profile.',
            'Hero shade Crushed Berry 05 sold out its first two production runs organically.'
          ]
        },
        spread: {
          range: '2.4M views',
          title: 'Zero-Fee Creator Seeding & High-Retention Macro Reels',
          abstract: 'Launch notes from Lumé Cosmetics demonstrating how clean studio swatch loops and attentive comment management outperformed paid beauty benchmarks.',
          notes: [
            '1  Posts prompting undertone questions generated 5.2× more comments than standard product captions.',
            '2  Gifted micro-creator Collab Reels drove 39% of new profile follows during launch month.'
          ],
          epigraph: [
            '“Show the pigment in honest daylight.”¹',
            '“Treat every comment like a counter consultation.”²'
          ],
          keywords: ['Beauty Reels', 'Creator Seeding', 'Instagram & FB Reels', 'Comment Community', 'Organic Launch'],
          essay: [
            'Beauty shoppers are tired of heavy filters and rehearsed ad scripts. Showing two shades side by side on a brushed studio tray and answering real undertone questions in the comments built instant credibility.',
            'By pairing crisp visual taste with tireless daily community care, Lumé built a vocal organic fan base from day one.'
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
      client: 'Kora — Slow-Fashion Merino',
      year: 2024,
      disc: ['strategy', 'community'],
      sector: 'Fashion',
      city: 'IG & FB',
      depth: 'concise',
      motif: 'kora',
      layout: 'B',
      kpiTag: '+165% saves · 4.6% FB community rate',
      lede: 'An editorial capsule-wardrobe playbook built on 4:5 Instagram carousels and a loyal Facebook Care & Styling Circle.',
      summary: 'Organic strategy, monthly content calendars, knitwear care carousels, and Facebook community stewardship for a slow-fashion knitwear label.',
      meta: {
        role: 'Strategy, carousels & FB community',
        team: 'Aiman (Lead SMM)',
        duration: '7-month autumn/winter retainer',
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
            'We shifted the calendar to longevity storytelling: 4:5 “How to Mend, Steam & Store Merino” carousels on Instagram paired with a seasonal Facebook Care & Styling Circle where owners shared five-year-old Kora knits in the wild.'
          ]
        },
        {
          label: 'System',
          body: [
            'A four-pillar weekly cadence (Craft, Styling, Care, Community) kept both platforms warm, structured, and effortlessly repeatable.'
          ]
        }
      ],
      quote: {
        text: 'Customers started sharing photos of three-year-old sweaters in our Facebook circle — you cannot buy trust like that with ads.',
        by: 'Maren Solberg, Founder at Kora Knitwear'
      },
      specimen: {
        name: 'Longevity Carousel — Kora Knitwear',
        glyph: '10 Yrs',
        set: 'SLIDE 01: HOOK · SLIDES 02–06: CARE GUIDE · SLIDE 07: SAVE PROMPT',
        sample: 'Five habits that keep fine merino knitwear pill-free for ten winters — without ever visiting a dry cleaner.'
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
        { n: '34%', label: 'repeat-buyer UGC tags' }
      ],
      credits: [
        'Organic Strategy & Community — Aiman',
        'Knitwear Archive Photography — Kora Studio',
        'Platforms — Instagram Feed, Stories & Facebook Page/Group'
      ],
      plates: ['kora-hero', 'kora-carousel', 'kora-grid', 'kora-fb', 'kora-calendar', 'kora-story', 'kora-metrics'],
      editorial: {
        ruled: {
          scope: ['Capsule Content Strategy', '4:5 Editorial Carousels', 'Facebook Care Community', 'Organic Analytics & Audits'],
          featured: ['Merino Care Carousels', 'Facebook Styling Circle', 'Autumn/Winter Content Calendar'],
          yearLabel: '2024 Season',
          label: 'Longevity',
          thesis: 'Proving that slow-fashion brands grow faster organically when they teach customers how to love what they already own.',
          cols: [
            {
              title: 'Utility Beats Hype',
              body: 'Practical knitwear care guides — folding vs hanging, cedar storage, steaming — became Kora’s highest-saved posts of the year.'
            },
            {
              title: 'Owner Stories on Facebook',
              body: 'Inviting long-time buyers to post worn-in knit photos inside the Facebook circle gave prospective buyers authentic proof of quality.'
            }
          ]
        },
        trio: {
          headline: 'Keeping a slow-fashion wardrobe brand memorable every week without chasing fast-fashion drop cycles',
          kicker: ['Kora Knitwear', 'Fashion · Slow Knitwear', 'Organic Retainer 2024'],
          context: 'Slow-fashion brands release fewer collections per year, making traditional product-launch social calendars feel repetitive.',
          challenge: 'Maintain steady organic reach, high saves, and warm buyer community across a seven-month autumn/winter season.',
          work: ['4-Pillar Content Architecture', 'Save-Driven 4:5 Carousels', 'Facebook Care Circle Moderation', 'UGC Owner Spotlight Series', 'Story Styling Polls & Links', 'Monthly Performance Audits']
        },
        trifold: {
          title: 'Four pillars, zero fatigue',
          body: [
            'Each week rotated predictably across Craft (yarn origin), Styling (three ways to layer), Care (garment longevity), and Community (real owners).',
            'This clarity cut content planning time in half while giving followers a dependable editorial rhythm they looked forward to saving.',
            'Facebook engagement climbed to 4.6% as members traded winter layering tips directly under weekly posts.'
          ],
          pull: 'Teach your audience how to care for what they buy, and they will proudly carry your brand into every conversation.',
          notes: [
            'Carousel saves rose 165% year-over-year across autumn/winter.',
            'Facebook Care Circle sparked 280+ owner-submitted knitwear photos.',
            'Zero flash sales or paid retargeting ads during the entire season.',
            'Profile SEO rewritten around sustainable merino & capsule wardrobe terms.',
            'Story Q&A stickers gathered direct fit feedback for next year’s knit specs.',
            'Monthly scorecard tracked saves, shares, DM fit inquiries, and UGC volume.'
          ]
        },
        spread: {
          range: 'AW 2024',
          title: 'Slow-Fashion Retention on Instagram & Facebook',
          abstract: 'How educational care carousels and owner-led Facebook threads drove +165% saves and 34% organic UGC participation for Kora Knitwear.',
          notes: [
            '1  Garment-care carousels averaged 6.1% save rate — 3× higher than studio lookbook singles.',
            '2  Facebook owner-spotlight posts generated the longest organic comment threads of the season.'
          ],
          epigraph: [
            '“Longevity is the strongest brand story in fashion.”¹',
            '“Saves are the quietest form of purchase intent.”²'
          ],
          keywords: ['Slow Fashion', 'Instagram Carousels', 'Facebook Community', 'Content Calendar', 'Organic Growth'],
          essay: [
            'When a brand refuses fast-fashion urgency, its social media should reflect that same patience. Every Kora carousel read like a clean wardrobe manual — generous margins, clear numbered tips, and warm knit textures.',
            'That restraint attracted mindful shoppers who stayed subscribed, saved every guide, and returned organically each autumn.'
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
      kpi: '74% 3-sec hold · 68% non-follower reach',
      cadence: '2–3× per week',
      duration: '8–18 seconds',
      plate: 'fmt-reel-hook',
      caseSlug: 'atelier-sora',
      summary: 'Calm, high-fashion 9:16 Reels that open immediately on garment drape, natural light, or tactile motion paired with one crisp editorial headline.',
      detail: 'Designed specifically for fashion and lifestyle discovery without frantic trend audio. By opening directly on physical movement and holding a clean Swiss safe-zone caption layout, viewers stay past the critical 3-second mark and tap through to the profile.',
      beats: [
        '00–02s: Motion hook — linen drape, light shift, or hand styling detail in frame one.',
        '02–08s: Three calm detail cuts (silhouette, weave texture, full look) paced to ambient sound.',
        '08–14s: Editorial takeaway line + soft CTA pointing to caption garment notes or Stories.'
      ]
    },
    {
      id: 'carousel-lookbook',
      code: 'FM-02',
      category: 'Carousels',
      platform: 'Instagram Feed',
      ratio: '4:5',
      isReel: false,
      title: 'Save-Driven Editorial Carousels',
      kpi: '4.9% save rate · 2.8× swipe-through',
      cadence: '2× per week',
      duration: '5–8 slides',
      plate: 'fmt-carousel-lookbook',
      caseSlug: 'kora-knitwear',
      summary: 'Magazine-structured 4:5 multi-slide spreads built for wardrobe pairings, skincare layering guides, and brand storytelling people actually bookmark.',
      detail: 'Carousels are Instagram’s strongest organic retention tool because Instagram re-serves Slide 02 to users who scrolled past Slide 01. Each deck follows a disciplined visual hierarchy: clean cover promise, spacious proof frames, and a clear saveable summary slide.',
      beats: [
        'Slide 01: Editorial cover photograph + crisp promise headline (e.g. “3 Ways to Style 240gsm Linen”).',
        'Slides 02–05: Step-by-step look breakdowns, ingredient pairings, or care instructions.',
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
      duration: '7–14 seconds',
      plate: 'fmt-reel-beauty',
      caseSlug: 'lume-beauty',
      summary: 'Hyper-tactile skincare dropper, serum glow, and lip-tint swatch loops filmed in honest daylight and cross-optimized for both Instagram and Facebook Reels.',
      detail: 'Built to earn instant replays and direct shares into friend chats. Natural daylight swatches answer buyer hesitation immediately while clean caption prompts trigger high-intent undertone and routine questions in the comments.',
      beats: [
        '00–02s: Immediate sensory action — serum drop on stone or twin shade swipe on brushed tray.',
        '02–09s: Side-by-side daylight comparison with clean shade/ingredient labels.',
        'Loop Seam: Cut back cleanly to frame one while caption invites comment shade-matching.'
      ]
    },
    {
      id: 'story-arc',
      code: 'FM-04',
      category: 'Stories',
      platform: 'Instagram Stories',
      ratio: '9:16',
      isReel: true,
      title: '24-Hour Soft-Sell Story Arcs',
      kpi: '82% completion · 3.2× Story replies',
      cadence: '4–5 sequences / week',
      duration: '4–6 frames',
      plate: 'fmt-story-arc',
      caseSlug: 'sable-parfums',
      summary: 'Intimate, unhurried Story sequences mixing behind-the-scenes atmosphere, two-tap mood polls, and warm DM conversation starters.',
      detail: 'Stories are where warm followers become loyal customers. Instead of dumping ten link stickers in a row, each 24-hour arc opens with studio atmosphere, invites a low-friction poll tap, answers a real customer question, and closes with a calm link or DM invite.',
      beats: [
        'Frame 01–02: Behind-the-scenes studio texture + effortless poll sticker to warm engagement.',
        'Frame 03–04: Product-in-use proof, founder note, or real customer review screenshot.',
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
      duration: 'Long-form + multi-photo',
      plate: 'fmt-fb-community',
      caseSlug: 'verve-botanical',
      summary: 'Platform-native Facebook editorial essays, multi-photo lookbooks, and Group ritual check-ins written specifically for Facebook’s high-intent lifestyle audience.',
      detail: 'Never an automated Instagram mirror. Facebook rewards thoughtful multi-photo storytelling, warm comment-section dialogue, and structured Group check-ins — turning casual Page followers into repeat seasonal buyers and community advocates.',
      beats: [
        'Opening Hook: Conversational, editorial first two lines visible before “See more”.',
        'Visual Grid: 3–4 cohesive horizontal & vertical photographs arranged cleanly for Facebook’s album view.',
        'Community Prompt: Open-ended routine, styling, or hosting question + personal reply to every comment.'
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
      kpi: '+186% profile-to-follow conversion',
      cadence: 'Planned 30 days ahead',
      duration: '9-tile harmony',
      plate: 'fmt-grid-cadence',
      caseSlug: 'noor-atelier',
      summary: 'Intentional nine-tile profile planning balancing wide editorial space, macro product craft, and clean Reel covers so first-time visitors follow immediately.',
      detail: 'When a Reel brings a fashion or beauty buyer to your profile, you have three seconds to prove brand taste. Every 9-tile block is sequenced for colour balance, breathing room, and clear pinned highlights — with zero messy clickbait thumbnails.',
      beats: [
        'Column Balance: Alternate airy wide shots, close-up product textures, and typographic/editorial anchors.',
        'Reel Covers: Custom clean 4:5 safe-crop cover frames so Reels blend seamlessly into the main grid.',
        'Pinned Trio: Top 3 pinned posts lock in Brand Story, Hero Collection/Routine, and Social Proof.'
      ]
    }
  ];

  D.pillars = [
    { n: '01', title: '100% organic, zero paid ads', body: 'Every strategy is built to earn attention through taste, clarity, and consistency — never rented via boosted posts or ad budgets.' },
    { n: '02', title: 'Editorial taste meets retention', body: 'Fashion, beauty, and lifestyle buyers judge your brand in two seconds. Every Reel, carousel, and cover is art-directed to feel unmistakable.' },
    { n: '03', title: 'Native to IG & Facebook', body: 'Instagram and Facebook have different rhythms. I write, crop, and sequence natively for both — never lazy auto-crossposts.' },
    { n: '04', title: 'Human community care', body: 'Real conversations in comments, Stories, and DMs build the kind of brand loyalty and word-of-mouth that algorithms reward.' }
  ];

  D.ledger = [
    { year: '2025', event: 'Surpassed 14M+ cumulative organic views across fashion & beauty retainers', place: 'IG & FB' },
    { year: '2025', event: 'Led Lumé Cosmetics zero-ad launch — 2.4M organic swatch Reel views', place: 'Beauty' },
    { year: '2025', event: 'Built Verve Botanical Facebook Ritual Club to 3,400 organic members', place: 'Skincare' },
    { year: '2024', event: 'Directed Atelier Sora 9-month organic rebuild (+214% reach)', place: 'Fashion' },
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
      items: ['Full IG & FB profile audits', 'Bio & keyword SEO optimization', 'Monthly 30-day content calendars', 'Launch & seasonal campaign roadmaps']
    },
    {
      id: 'content',
      label: 'Content, Reels & Grid',
      items: ['9:16 Reels scripting & editing direction', 'Save-driven 4:5 editorial carousels', '3×3 visual grid curation & custom covers', 'Brand-voice captions & Story sequences']
    },
    {
      id: 'community',
      label: 'Community & DM Care',
      items: ['Daily comment & DM management', 'Facebook Page & Group stewardship', 'Proactive outbound niche engagement', 'Warm customer & styling inquiry replies']
    },
    {
      id: 'insights',
      label: 'Seeding & Organic Analytics',
      items: ['Gifted micro-creator & UGC coordination', 'Instagram Collab post rollouts', 'Watch-time, save & share tracking', 'Clear monthly organic insights reports']
    }
  ];

  D.faq = [
    {
      q: 'Do you run paid Facebook or Instagram ads?',
      a: 'No — I focus 100% on organic social media management across Instagram and Facebook. That covers strategy, content calendars, Reels direction, editorial carousels, copywriting, Stories, creator gifting coordination, daily community/DM care, and organic analytics. If you also run ads, I happily coordinate with your media buyer so our organic voice stays aligned.'
    },
    {
      q: 'What does a monthly organic retainer include?',
      a: 'A full monthly retainer covers your strategy, 30-day content calendar, Reels scripting & editing direction, 4:5 carousel design, platform-native Instagram and Facebook copywriting, Story sequences, scheduling, daily comment & DM engagement, and a clear end-of-month organic report.'
    },
    {
      q: 'Do I need to send you products or film everything myself?',
      a: 'Either works smoothly. Many fashion, beauty, and lifestyle clients ship seasonal pieces for remote still-life & texture capture, or I deliver simple, foolproof 15-minute weekly shot lists your founder or studio team can film on a phone in natural light.'
    },
    {
      q: 'How soon do we see organic results?',
      a: 'Visual clarity, grid cohesion, and community warmth shift in the very first month. Meaningful compounding discovery — higher non-follower Reel reach, consistent carousel saves, and active Facebook threads — typically builds across months two and three, which is why retainers start with a 3-month rhythm.'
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
      USD: ['$1.2k–2k / mo', '$2k–3.5k / mo', '$3.5k–5k / mo', 'one-off audit'],
      EUR: ['€1.1k–1.8k / mo', '€1.8k–3.2k / mo', '€3.2k–4.6k / mo', 'one-off audit'],
      GBP: ['£1k–1.6k / mo', '£1.6k–2.8k / mo', '£2.8k–4k / mo', 'one-off audit']
    }
  };

  window.AIMAN_DATA = D;
})();
