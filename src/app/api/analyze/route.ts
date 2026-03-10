import { NextResponse } from 'next/server';

// Simple in-memory rate limiting map
// In a serverless environment (like Vercel), this state might reset across cold starts,
// but it still provides a basic layer of protection against rapid abuse.
// For production scale, an external store like Redis is recommended.
const rateLimit = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowData = rateLimit.get(ip);

  if (!windowData) {
    rateLimit.set(ip, { count: 1, lastReset: now });
    return true;
  }

  if (now - windowData.lastReset > RATE_LIMIT_WINDOW_MS) {
    // Reset window
    rateLimit.set(ip, { count: 1, lastReset: now });
    return true;
  }

  if (windowData.count >= MAX_REQUESTS_PER_WINDOW) {
    return false; // Rate limit exceeded
  }

  windowData.count++;
  return true;
}

export async function POST(req: Request) {
  try {
    // 1. Rate Limiting Protection (Identify by IP or basic fallback)
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
    if (!checkRateLimit(ip)) {
      return NextResponse.json({ error: 'Too Many Requests - Please try again later.' }, { status: 429 });
    }

    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // 2. Strict Input Validation (Prevent SSRF/Command Injection)
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error('Invalid protocol');
      }
    } catch {
      return NextResponse.json({ error: 'Invalid URL provided' }, { status: 400 });
    }

    const apiKey = process.env.PAGESPEED_API_KEY;
    if (!apiKey) {
      console.error('PAGESPEED_API_KEY is not defined in environment variables.');
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 }); // Generic error
    }

    const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(
      parsedUrl.href
    )}&category=performance&category=seo&category=accessibility&category=best-practices&key=${apiKey}`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
      // 3. Secure Error Handling - Do not leak third party errors in full to client
      const errorData = await response.json();
      console.error('PageSpeed API Error:', errorData);
      return NextResponse.json({ error: 'Failed to analyze website. The provided URL might be unreachable or returning an error.' }, { status: response.status === 400 ? 400 : 500 });
    }

    const data = await response.json();

    // Extract categories safely
    const categories = data?.lighthouseResult?.categories || {};

    const performanceScore = Math.round((categories.performance?.score || 0) * 100);
    let seoScore = Math.round((categories.seo?.score || 0) * 100);
    const bestPracticesScore = Math.round((categories['best-practices']?.score || 0) * 100);
    const accessibilityScore = Math.round((categories.accessibility?.score || 0) * 100);

    // Provide a more realistic SEO score by blending it with performance
    if (performanceScore < 50) {
      seoScore = Math.max(50, seoScore - 20); // Penalty for very slow sites
    } else if (performanceScore < 75) {
      seoScore = Math.max(70, seoScore - 10); // Penalty for mediocre speed
    }

    const scores = {
      performance: performanceScore,
      accessibility: accessibilityScore,
      bestPractices: bestPracticesScore,
      seo: seoScore,
    };

    return NextResponse.json({ scores });
  } catch (error) {
    // Secure Error Handling - Log full error server-side, send generic message to client
    console.error('Error analyzing website:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
