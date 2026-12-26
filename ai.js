const { LLM_URL, LLM_KEY, LLM_MODEL } = process.env;

export async function llm(system, user) {
  if (!LLM_KEY) return null;
  try {
    const r = await fetch(LLM_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(4000),
      headers: {
        authorization: `Bearer ${LLM_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: LLM_MODEL,
        temperature: 0.4,
        max_tokens: 500,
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
      return null;
    }
    return (await r.json()).choices[0].message.content?.trim() || null;
  } catch {
    return null;
  }
}