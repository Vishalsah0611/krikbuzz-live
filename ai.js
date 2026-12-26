const { LLM_URL, LLM_KEY, LLM_MODEL } = process.env;
// after a rate limit (429), stop calling for a while
let pausedUntil = 0;
export async function llm(system, user, maxTokens = 200, timeout = 4000) {
  if (!LLM_KEY || Date.now() < pausedUntil) return null;
  try {
    const r = await fetch(LLM_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(timeout),
      headers: {
        authorization: `Bearer ${LLM_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: LLM_MODEL,
        temperature: 0.4,
        max_tokens: maxTokens,
        // gpt-oss models think first; keep that short
        ...(LLM_MODEL?.includes('gpt-oss') && { reasoning_effort: 'low' }),
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    });
    if (!r.ok) {
      console.error('LLM error', r.status);
      if (r.status === 429) {
        const seconds = Number(r.headers.get('retry-after')) || 60;
        pausedUntil = Date.now() + seconds * 1000;
      }
      return null;
    }
    return (await r.json()).choices[0].message.content?.trim() || null;
  } catch {
    return null;
  }
}