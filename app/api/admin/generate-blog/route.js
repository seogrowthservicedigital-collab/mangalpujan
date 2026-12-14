import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { slugify } from '@/lib/blogStore';
import { searchUnsplashPhotos } from '@/lib/unsplash';

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';

async function callGroq(promptMessages) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured');
  }

  const primaryModel = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
  const modelsToTry = [primaryModel, 'openai/gpt-oss-20b'].filter(
    (m, i, arr) => arr.indexOf(m) === i
  );

  let lastError = null;
  for (const model of modelsToTry) {
    const res = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        temperature: 0.65,
        max_tokens: 2600,
        response_format: { type: 'json_object' },
        messages: promptMessages,
      }),
      cache: 'no-store',
    });

    if (res.ok) {
      const data = await res.json();
      const rawContent = data?.choices?.[0]?.message?.content;
      if (rawContent) {
        return { parsed: JSON.parse(rawContent), model };
      }
    } else {
      const errText = await res.text().catch(() => '');
      lastError = new Error(`Groq API (${model}) ${res.status}: ${errText.slice(0, 200)}`);
    }
  }

  throw lastError || new Error('Failed to generate blog from Groq');
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const topic = String(body?.topic || '').trim();
  const category = String(body?.category || 'Vedic Anushthan').trim();
  const language = String(body?.language || 'hi').trim();
  const tone = String(body?.tone || 'devotional').trim();
  const extraKeywords = String(body?.keywords || '').trim();

  if (!topic) {
    return NextResponse.json({ error: 'कृपया ब्लॉग का विषय (Topic) लिखें।' }, { status: 400 });
  }

  const langInstruction =
    language === 'en'
      ? 'Write the entire blog (title, excerpt, seoTitle, seoDescription, content) in clear, respectful English.'
      : language === 'hi-en'
      ? 'Write the blog primarily in Hindi (Devanagari) with clear English terms in brackets where helpful for SEO.'
      : 'Write the blog in natural, respectful Hindi (Devanagari script), using authentic Vedic terminology.';

  const systemPrompt = `You are a senior Vedic content writer & SEO strategist for "Pandit Lokesh Shukl – Mangal Bhat Pujan, Ujjain" (https://mangalpujan.com).
Write authentic, informative, respectful spiritual/astrological articles about Hindu Vedic rituals in Ujjain (Mangal Bhat Puja, Kalsarp Dosh Nivaran, Mahamrityunjay Jaap, Rudrabhishek, Navgrah Shanti, Ujjain Temples).
Keep astrology claims framed respectfully as traditional/Vedic beliefs without exaggerated miracle guarantees.
Return ONLY a valid JSON object with these exact keys:
- "title": string (compelling blog title)
- "slug": string (lowercase ASCII hyphenated URL slug in English transliteration, 4 to 8 words, e.g. "mangal-bhat-pujan-ujjain-vidhi")
- "excerpt": string (concise 140-165 character summary)
- "seoTitle": string (max 62 chars, keyword-rich title)
- "seoDescription": string (140-160 chars meta description)
- "keywords": array of 5-7 relevant SEO keyword strings
- "readTime": string (e.g. "4 min read")
- "imageQuery": string (3-5 English keywords ideal for searching Unsplash for a respectful Hindu temple, diya, puja flowers, or spiritual ritual cover photo)
- "content": string (well-structured Markdown with ## headings, ### subheadings, bullet points "-", numbered steps, and a short concluding invitation to contact Pandit Lokesh Shukl in Ujjain for free Kundali guidance & puja booking; 500-750 words)`;

  const userPrompt = `Topic: ${topic}
Category: ${category}
Tone: ${tone}
Target Keywords: ${extraKeywords || `${category}, Ujjain, Pandit Lokesh Shukl`}
Language Requirement: ${langInstruction}`;

  try {
    const { parsed, model } = await callGroq([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ]);

    const imageQuery = String(parsed.imageQuery || 'indian temple diya ritual').trim();
    let photos = [];
    try {
      photos = await searchUnsplashPhotos(imageQuery, 6, 1);
    } catch {
      photos = [];
    }

    return NextResponse.json({
      model,
      draft: {
        title: String(parsed.title || topic).trim(),
        slug: slugify(parsed.slug || topic),
        excerpt: String(parsed.excerpt || '').trim(),
        seoTitle: String(parsed.seoTitle || parsed.title || topic).trim(),
        seoDescription: String(parsed.seoDescription || parsed.excerpt || '').trim(),
        keywords: Array.isArray(parsed.keywords)
          ? parsed.keywords.map((k) => String(k).trim()).filter(Boolean)
          : [],
        readTime: String(parsed.readTime || '4 min read').trim(),
        category,
        language,
        content: String(parsed.content || '').trim(),
        imageQuery,
        coverImage: photos[0]?.regularUrl || '',
        coverAlt: String(parsed.title || photos[0]?.alt || topic).trim(),
        imageCredit: photos[0]?.photographerName || '',
        imageCreditUrl: photos[0]?.photographerUrl || '',
      },
      photos,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'AI blog generation failed' },
      { status: 500 }
    );
  }
}
