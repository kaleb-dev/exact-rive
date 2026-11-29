// bun test test/clock.test.mjs: the frame clock is the browser's unless the host is under the agent.
import { test, expect } from 'bun:test';
import { implementation } from '../web/index.js';

test('real time in a browser, the host clock under the agent', () => {
  const real = performance.now;
  performance.now = () => 777;
  try {
    const host = () => 42;
    expect(implementation({ now: host }).now()).toBe(777);
    expect(implementation({ agent: true, now: host }).now()).toBe(42);
  } finally { performance.now = real; }
});
