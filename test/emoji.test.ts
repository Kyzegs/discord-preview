import assert from 'node:assert/strict';
import { test } from 'node:test';
import { emojiRegex } from '../src/shared.tsx';

// Safari 16 has no v flag: the u-flag stand-in must find the same emoji, sequences included.
test('emoji: the u-flag fallback matches what the v flag matches', () => {
  const v = emojiRegex('^EMOJI$', '', true);
  const u = emojiRegex('^EMOJI$', '', false);
  for (const e of ['😀', '❤️', '👋🏽', '☝🏻', '🇳🇱', '#️⃣', '👨‍👩‍👧‍👦', '❤️‍🔥', '🏳️‍⚧️', '🧑🏾‍🤝‍🧑🏻', '🏴󠁧󠁢󠁥󠁮󠁧󠁿']) assert.ok(u.test(e) && v.test(e), e);
  for (const s of ['a', '1', '#', '©', '❤', '😀😀', '']) assert.equal(u.test(s), v.test(s), s);
  const text = 'hi👋🏽 there🇳🇱👨‍👩‍👧‍👦 1#️⃣ ❤️‍🔥';
  assert.deepEqual(text.split(emojiRegex('(EMOJI)', '', false)), text.split(emojiRegex('(EMOJI)', '', true)));
  assert.equal(text.replace(emojiRegex('<a?:\\w+:\\d+>|EMOJI', 'g', false), ''), 'hi there 1 ');
});
