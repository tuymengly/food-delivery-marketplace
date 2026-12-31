// A short-lived, single-use code keeps bearer tokens out of redirect URLs.
export async function handoffUrl(target, token, apiBase) {
  const url = new URL(target, window.location.origin);
  if (!token) return url.href;
  const response = await fetch(apiBase + '/auth/handoff', {
    method: 'POST',
    headers: { Accept: 'application/json', Authorization: 'Bearer ' + token },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.data?.code) throw new Error('Could not create sign-in handoff.');
  url.hash = new URLSearchParams({ handoff: data.data.code }).toString();
  return url.href;
}

let exchangePromise;
export function consumeHandoff(apiBase) {
  if (!exchangePromise) exchangePromise = exchangeHandoff(apiBase);
  return exchangePromise;
}

async function exchangeHandoff(apiBase) {
  const url = new URL(window.location.href);
  const fragment = new URLSearchParams(url.hash.slice(1));
  const code = fragment.get('handoff');
  if (!code) return null;
  fragment.delete('handoff');
  url.hash = fragment.toString();
  // Remove the code before making any network request.
  window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  const response = await fetch(apiBase + '/auth/handoff/exchange', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ code }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.data?.token) throw new Error('Sign-in code expired or was already used.');
  return data.data.token;
}
