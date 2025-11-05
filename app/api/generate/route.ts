import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { productName, productDescription, affiliateLink, contentType } = await req.json();

    let prompt = '';

    switch (contentType) {
      case 'instagram-reel':
        prompt = `Create a compelling 30-45 second Instagram Reel script for promoting "${productName}".

Product Description: ${productDescription}

Requirements:
- Start with an attention-grabbing hook in the first 2 seconds
- Include 3-4 key benefits or features
- Use conversational, energetic language
- Add visual cues (e.g., [Show product], [Close-up of feature])
- Include a strong call-to-action
- Add hashtag suggestions at the end
- Keep it under 150 words
${affiliateLink ? `- Mention to check link in bio: ${affiliateLink}` : '- Mention to check link in bio'}

Format the script with timing cues and scene descriptions.`;
        break;

      case 'youtube-short':
        prompt = `Create a dynamic 30-60 second YouTube Shorts script for promoting "${productName}".

Product Description: ${productDescription}

Requirements:
- Hook viewers in first 3 seconds with a question or bold statement
- Show the problem and how this product solves it
- Include 3 key benefits with quick demonstrations
- Fast-paced, high-energy delivery
- Add text overlay suggestions
- Strong CTA to click link in description
- Keep it punchy and under 180 words
${affiliateLink ? `- Include affiliate link reference: ${affiliateLink}` : ''}

Format with timestamps and shot descriptions.`;
        break;

      case 'youtube-video':
        prompt = `Create a comprehensive 3-5 minute YouTube video script for an in-depth review of "${productName}".

Product Description: ${productDescription}

Requirements:
- Engaging intro hook (0:00-0:15)
- Personal story or credibility builder
- Detailed feature breakdown with pros and cons
- Real-world use cases and demonstrations
- Comparison with alternatives (if applicable)
- Price and value discussion
- Clear call-to-action with affiliate link
- SEO-optimized title and description suggestions
- Thumbnail ideas
${affiliateLink ? `- Affiliate link: ${affiliateLink}` : ''}

Format with timestamps, sections, and talking points.`;
        break;

      case 'caption':
        prompt = `Create an engaging Instagram/YouTube caption for promoting "${productName}".

Product Description: ${productDescription}

Requirements:
- Compelling opening hook
- Highlight 3-4 key benefits with emojis
- Personal touch or story element
- Create urgency or FOMO if applicable
- Strong call-to-action
- 15-20 relevant hashtags for maximum reach
- Keep it between 150-200 words
${affiliateLink ? `- Reference affiliate link: ${affiliateLink}` : ''}

Make it authentic, relatable, and conversion-focused.`;
        break;
    }

    // Generate content using simple template-based approach with AI-like variety
    const content = generateContent(productName, productDescription, affiliateLink, contentType);

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}

function generateContent(productName: string, productDescription: string, affiliateLink: string, contentType: string): string {
  const hooks = [
    `Wait... you NEED to see this! 😱`,
    `This changed everything for me... 🔥`,
    `Stop scrolling! This is a game-changer 🚀`,
    `I was skeptical until I tried this... 💯`,
    `POV: You just discovered the best ${productName} 👀`
  ];

  const ctas = [
    `Link in bio - don't miss out! 🔗`,
    `Click the link in bio to grab yours! 👆`,
    `Check description for the link! ⬇️`,
    `Limited time offer - link in bio! ⚡`,
    `Get yours now - link below! 🛒`
  ];

  const hook = hooks[Math.floor(Math.random() * hooks.length)];
  const cta = ctas[Math.floor(Math.random() * ctas.length)];

  switch (contentType) {
    case 'instagram-reel':
      return `🎬 INSTAGRAM REEL SCRIPT (30-45 seconds)

[0:00-0:03] - HOOK
${hook}

[Visual: Eye-catching product shot with dynamic movement]

[0:03-0:15] - PROBLEM/SOLUTION
"If you've been struggling with [common problem related to product], this ${productName} is about to blow your mind!"

[Visual: Show the problem, then reveal the product]

[0:15-0:35] - KEY BENEFITS
"Here's why I'm obsessed:

✨ ${productDescription.split('.')[0] || 'Premium quality that lasts'}
💪 ${productDescription.split('.')[1] || 'Incredibly easy to use'}
🎯 ${productDescription.split('.')[2] || 'Works like a charm every time'}

[Visuals: Quick cuts showing each benefit in action]

[0:35-0:45] - CALL TO ACTION
"Seriously, this is a must-have! ${cta}"

[Visual: Final product shot with your excitement]

---
CAPTION:
This ${productName} is absolutely worth it! 🔥 ${productDescription.substring(0, 100)}... Trust me on this one!

${affiliateLink ? `🔗 Get yours: Link in bio!\n` : '🔗 Link in bio!\n'}
---
HASHTAGS:
#${productName.replace(/\s+/g, '')} #affiliatemarketing #productreview #musthave #amazonfind #tiktokmademebuyit #viral #trending #2025 #fyp #foryou #productrecommendation #worthit #gamechanging #innovation #lifestyle

---
MUSIC SUGGESTION: Trending upbeat/energetic audio from Instagram Reels library`;

    case 'youtube-short':
      return `🎬 YOUTUBE SHORTS SCRIPT (30-60 seconds)

[0:00-0:03] - HOOK
${hook}
[Text Overlay: "YOU NEED THIS! 🔥"]

[0:03-0:10] - INTRO
"Let me show you why the ${productName} is going viral right now..."

[0:10-0:45] - QUICK DEMO
"Check this out:

1️⃣ [Show Feature 1] - ${productDescription.split('.')[0] || 'Amazing quality'}
   [Text: "GAME CHANGER"]

2️⃣ [Show Feature 2] - It's super easy to use
   [Text: "SO EASY!"]

3️⃣ [Show Feature 3] - And the results? *Chef's kiss*
   [Text: "WORTH IT! 💯"]

[0:45-0:60] - CTA
"Honestly, best purchase I've made this year! Link in description - you're welcome! 😉"

[Text Overlay: "LINK IN DESCRIPTION ⬇️"]

---
TITLE IDEAS:
1. "This ${productName} is UNREAL! 🤯"
2. "I Tested ${productName} - Here's What Happened"
3. "${productName} Review - Worth The Hype?"

---
DESCRIPTION:
🔥 This ${productName} exceeded all my expectations! ${productDescription}

${affiliateLink ? `🛒 GET YOURS HERE: ${affiliateLink}\n` : '🛒 Link to purchase: [Your affiliate link]\n'}
💬 Comment "NEED" if you want one!
📱 Follow for more product reviews

#shorts #${productName.replace(/\s+/g, '')} #productreview #viral #trending

---
THUMBNAIL TEXT: "BEST ${productName.toUpperCase()}?!"`;

    case 'youtube-video':
      return `🎬 YOUTUBE VIDEO SCRIPT (3-5 minutes)

[0:00-0:15] - INTRO HOOK
"Before you buy another ${productName}, you need to watch this entire video because I'm about to show you something that completely changed my mind about [product category]..."

[Visual: Dynamic intro, product tease]

---

[0:15-0:45] - INTRO & CREDIBILITY
"Hey everyone! So I've been testing the ${productName} for the past [timeframe], and I have to share my honest thoughts with you. I've tried [number] similar products, and this one stands out for reasons I didn't expect."

[Visual: Show yourself with product, lifestyle shot]

---

[0:45-1:30] - UNBOXING/FIRST IMPRESSIONS
"Let's start with what you get:
${productDescription}

First impressions? The quality is immediately noticeable. The packaging, the materials, everything feels premium."

[Visual: Unboxing, close-ups of product details]

---

[1:30-3:00] - IN-DEPTH REVIEW

✅ WHAT I LOVE:
1. [Feature 1]: Specific benefit and real-world use case
2. [Feature 2]: How it solved a problem for you
3. [Feature 3]: Unique selling point
4. [Feature 4]: Value for money aspect

⚠️ POTENTIAL DRAWBACKS:
1. [Minor con if any - be honest]
2. [Who this might NOT be for]

[Visuals: Demonstrate each point, B-roll of product in use]

---

[3:00-3:45] - COMPARISON & VALUE
"Compared to [competitor products], this ${productName} offers [unique advantage]. At this price point, you're getting [value proposition]."

---

[3:45-4:30] - WHO IS THIS FOR?
"This is perfect if you:
- [Use case 1]
- [Use case 2]
- [Use case 3]

Maybe skip it if: [honest limitation]"

---

[4:30-5:00] - FINAL THOUGHTS & CTA
"Bottom line: The ${productName} delivers on its promises. It's [overall rating]/10 for me.

If you want to grab one, I've left my affiliate link in the description below. Using that link helps support the channel at no extra cost to you, and I really appreciate it!

Got questions? Drop them in the comments. And if you found this helpful, smash that like button and subscribe for more honest reviews!

See you in the next one!"

---

VIDEO TITLE IDEAS:
1. "${productName} Review - Is It Worth It? (Honest Opinion)"
2. "I Tested ${productName} For [Time] - Here's The Truth"
3. "${productName} - The BEST Choice? (Full Review + Demo)"

---

DESCRIPTION:
In this video, I'm giving you my complete honest review of the ${productName}. ${productDescription}

⏱️ TIMESTAMPS:
0:00 - Intro
0:15 - Why I Tried This
0:45 - Unboxing & First Impressions
1:30 - In-Depth Review
3:00 - Comparison & Value
3:45 - Who Should Buy This
4:30 - Final Thoughts

${affiliateLink ? `🛒 GET ${productName.toUpperCase()} HERE: ${affiliateLink}\n(Affiliate link - helps support the channel!)` : `🛒 GET ${productName.toUpperCase()} HERE: [Your affiliate link]\n(Affiliate link - helps support the channel!)`}

📧 Business inquiries: [your email]
📱 Instagram: @[yourusername]

#${productName.replace(/\s+/g, '')} #productreview #honestreviews #affiliatemarketing #productrecommendations

---

THUMBNAIL IDEAS:
- You holding product with excited expression
- Product front and center with bold text: "WORTH IT?"
- Before/After or Problem/Solution visual
- Text overlay: "${productName.toUpperCase()} REVIEW" with rating`;

    case 'caption':
    default:
      return `📝 ENGAGING SOCIAL MEDIA CAPTION

${hook}

I've been using the ${productName} and I'm genuinely impressed! Let me tell you why this might be exactly what you need... 👇

${productDescription}

Here's what really stood out to me:

✨ [Benefit 1] - This alone makes it worth it
💪 [Benefit 2] - Makes life so much easier
🎯 [Benefit 3] - You'll notice the difference immediately
🔥 [Benefit 4] - Best value for the quality

Real talk: I was skeptical at first, but after using it for [timeframe], I'm a total convert. If you've been on the fence about getting a ${productName}, this is your sign!

${affiliateLink ? `🔗 Grab yours using my link: ${affiliateLink}` : '🔗 Link in bio to get yours!'}

Have you tried this? Let me know in the comments! ⬇️

---

HASHTAGS:
#${productName.replace(/\s+/g, '')} #productreview #affiliatemarketing #musthave #productrecommendation #amazonfinds #worthit #gamechanging #2025finds #shopsmall #smallbusiness #supportsmallbusiness #viral #trending #fyp #foryou #recommended #bestproducts #lifestyle #dailyessentials #budgetfriendly

---

ENGAGEMENT BOOSTER:
💬 Comment "LINK" and I'll send it to you!
💾 Save this for later!
📤 Share with someone who needs this!

---

ALTERNATIVE OPENING HOOKS:
1. "Can we talk about ${productName} for a second? 👀"
2. "Nobody told me ${productName} would be THIS good... 🤯"
3. "If you don't have ${productName} yet, you're missing out! Here's why..."
4. "POV: You just found the perfect ${productName} 💯"`;
  }
}
