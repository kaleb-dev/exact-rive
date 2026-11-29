// bun test web/clock.test.mjs: the frame clock is the browser's unless the host is under the agent.
import { test, expect } from 'bun:test';
import { implementation } from './index.js';

test('real time in a browser, the host clock under the agent', () => {
  const host = () => 42;
  expect(implementation({ now: host }).now()).not.toBe(42);
  expect(implementation({ agent: true, now: host }).now()).toBe(42);
});
