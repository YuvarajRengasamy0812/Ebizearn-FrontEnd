import type { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'youtube-stops-paying-ai-music-subscription-2026',
  title: 'YouTube Stops Paying AI Music From Subscription Revenue',
  excerpt:
    'YouTube will no longer share Premium subscription money with fully AI-made songs. Here is what changed, who still gets paid, and what it means for creators.',
  category: 'YouTube',
  tags: ['youtube', 'ai-music', 'music', 'monetization', 'creators'],
  author: 'eBizEarn Team',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  readingMinutes: 6,
  heroImage: '/images/blog/youtube-stops-paying-ai-music-subscription-2026.jpg',
  content: [
    {
      type: 'intro',
      text: 'On 4 December 2026, YouTube drew a line through one of the fastest-growing corners of its music catalogue. Songs made entirely by AI will no longer get a cut of the subscription money paid by YouTube Premium and YouTube Music members. The tracks stay up, and ads may still pay on them, but the shared pool of subscription revenue is now for human artists. If you make music with AI tools, or you listen to a lot of it, this changes what your uploads are worth.',
    },
    { type: 'h2', text: 'What YouTube announced on 4 December' },
    {
      type: 'p',
      text: 'YouTube set out the change in an official blog post, "How we\'re protecting and rewarding artists as AI changes music". The announcement has three parts, and they work together: money, labels, and detection.',
    },
    {
      type: 'list',
      items: [
        'Fully AI-generated tracks are excluded from YouTube Music and YouTube Premium subscription royalty pools.',
        'Every release must now carry a label saying how much of it came from generative AI: Fully Gen AI, Partly Gen AI, or No Gen AI.',
        'A new vocal likeness detection tool scans YouTube for AI content that imitates a participating artist\'s singing voice.',
      ],
    },
    {
      type: 'p',
      text: 'YouTube\'s own words explain the money part plainly: "When fans pay for a music subscription on YouTube, that money should benefit the people who make the music." The subscription pool is shared, so every fully synthetic track that qualified for a share took money that would otherwise have reached human artists. Waleed Diab, YouTube\'s global head of recorded music business development, told the Financial Times the platform had seen a surge of low-effort, repetitive synthetic tracks pulling money away from human musicians.',
    },
    { type: 'h2', text: 'The three labels that decide who gets paid' },
    {
      type: 'p',
      text: 'Music partners must now tag every release through standard DDEX or CSV metadata, using one of three tiers. YouTube had already been trialling labels since October, and the December announcement makes the system the rule. The label you carry decides whether your track can earn from subscriptions.',
    },
    {
      type: 'list',
      items: [
        'Fully Gen AI: tracks generated entirely by AI software. Excluded from subscription payouts, and subject to limits on how often they are recommended.',
        'Partly Gen AI: a human performance or songwriting assisted by AI tools. Still eligible for subscription royalties.',
        'No Gen AI: a traditional human recording made with standard studio tools, including Auto-Tune. Still eligible for subscription royalties.',
      ],
    },
    {
      type: 'p',
      text: 'The line is drawn at "entirely". A singer who uses AI to tidy a vocal, a producer who leans on an AI tool for a drum pattern, or a songwriter who drafts lyrics with a chatbot and then records them herself all sit on the human side of it. Only a track made entirely by software loses access to the shared subscription money.',
    },
    { type: 'h2', text: 'Who still gets paid' },
    {
      type: 'p',
      text: 'Human artists keep their place in the subscription pool, and so does anyone whose AI use stops short of making the whole track. Recommendations will now favour music made by humans and push low-quality AI tracks down, which matters as much as the payout rule: a track nobody is shown earns nothing from any pool.',
    },
    {
      type: 'p',
      text: 'Fully AI tracks are not removed from YouTube, and they may still earn a share of advertising revenue if they meet the platform\'s other monetisation rules. That is the key difference from Tidal, which removed AI-generated tracks outright last year. YouTube is cutting off one income stream, not the upload itself. It has not said whether advertising revenue follows the same exclusion rule, so treat ad income on fully AI tracks as uncertain rather than promised.',
    },
    {
      type: 'callout',
      title: 'No payout is ever guaranteed',
      text: 'Even for human artists, subscription royalties depend on listeners, the size of the pool, and the platform\'s rules, all of which change. A policy that pays today can be revised tomorrow, so never plan spending around money a platform has not yet paid you.',
    },
    { type: 'h2', text: 'The voice-clone detector' },
    {
      type: 'p',
      text: 'The second headline change is a tool that watches for fake singing. YouTube already offers a likeness detection tool that finds AI videos using an artist\'s face. The new version does the same for singing voices: it scans uploads for AI-generated content that simulates a participating artist\'s voice, and when it finds a match, the artist chooses whether to ask for removal or leave the track up.',
    },
    {
      type: 'quote',
      text: 'YouTube is taking a very meaningful step by excluding fully AI-generated tracks from subscription payouts. Its new tool will also help artists who opt in flag deceptive imitations of their singing voices for removal.',
      cite: 'Michael Nash, EVP and Chief Digital Officer, Universal Music Group',
    },
    {
      type: 'p',
      text: 'The tool is rolling out to participating artists and their representatives first, not to every creator at once. If someone clones your voice today, your practical protection is still the same as before: report it, keep proof of the original recording, and use the platform\'s existing takedown routes while the new detection reaches more artists.',
    },
    { type: 'h2', text: 'What this means if you make music with AI' },
    {
      type: 'p',
      text: 'For most creators the message is simple: keep a human in the loop, and be honest about where the AI stops. The creators most exposed are the ones running fully automated channels that upload track after track made entirely by software. That model just lost its main income stream on YouTube.',
    },
    {
      type: 'steps',
      items: [
        'Check how your tracks are labelled. If a distributor or partner labels them for you, ask which tier they used and correct it if it is wrong.',
        'Keep a human performance or songwriting credit in every track you want in the subscription pool. A real vocal, a played instrument, or a written song keeps you on the eligible side.',
        'Label honestly. Mislabeling a fully AI track as partly AI is the kind of thing that gets a channel in trouble when detection catches up.',
        'Do not count on subscription revenue for fully AI tracks. Treat any ad revenue they earn as a bonus, not a plan.',
        'If you sing or write, look into the vocal likeness detection programme when it reaches artists at your level, so a clone of your voice can be flagged quickly.',
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Is YouTube removing AI-generated music?',
          a: 'No. Fully AI-generated tracks stay on YouTube and YouTube Music. They lose access to the shared subscription royalty pool, and YouTube limits how often they are recommended, but they are not deleted.',
        },
        {
          q: 'Can fully AI tracks still earn from ads?',
          a: 'YouTube has not said advertising revenue follows the same exclusion, and reporting suggests ads may still pay if the content meets the platform\'s other monetisation rules. Treat that income as uncertain, not guaranteed.',
        },
        {
          q: 'Does using Auto-Tune or an AI mixing tool make my track "Fully Gen AI"?',
          a: 'No. YouTube\'s "No Gen AI" tier covers traditional human recordings made with standard studio tools, including Auto-Tune, and "Partly Gen AI" covers human performances assisted by AI. Only tracks generated entirely by AI fall in the excluded tier.',
        },
        {
          q: 'How does vocal likeness detection work?',
          a: 'The tool scans YouTube for AI-generated content that simulates a participating artist\'s singing voice. When it finds a match, the artist or their representative chooses whether to request removal or leave the content up.',
        },
        {
          q: 'When did this change take effect?',
          a: 'YouTube announced the changes on 4 December 2026 and said they are currently rolling out. It gave no fixed date for the labelling requirement to be fully enforced.',
        },
      ],
    },
    {
      type: 'cta',
      heading: 'Want earnings with the rate stated up front?',
      text: 'Browse verified tasks from real brands, see the reward before you start, and get paid through eBizEarn when your work checks out. No unpublished rates, no guesswork.',
      buttonText: 'Start earning',
      buttonHref: '/earn',
    },
  ],
};
