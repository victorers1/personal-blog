import assert from 'node:assert/strict';
import test from 'node:test';
import { runEventLoopExample } from '../src/lib/event-loop-example.ts';

test('the runnable snippet logs synchronous code, a microtask, and a timer in order', async () => {
  const messages = [];
  const finished = runEventLoopExample((message) => messages.push(message));

  assert.deepEqual(messages, ['Script starts', 'Script ends']);
  await Promise.resolve();
  assert.deepEqual(messages, [
    'Script starts',
    'Script ends',
    'Promise callback',
  ]);
  await finished;
  assert.deepEqual(messages, [
    'Script starts',
    'Script ends',
    'Promise callback',
    'Timer callback',
  ]);
});
