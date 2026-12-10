import { describe, expect, it } from 'vitest';
import { isRuntimeSkip, lateRuntimeSkipError } from '../../src/internal/skip.ts';

it('recognizes a runtime skip by its registered brand, as another copy of e2e of the same version throws it', () => {
  const thrown: unknown = { [Symbol.for('e2e.runtimeSkip.v1')]: true, reason: 'not here', cause: 'fixme' };
  expect(isRuntimeSkip(thrown)).toBe(true);
  expect(isRuntimeSkip({ reason: 'not here', cause: 'fixme' })).toBe(false);
});

it('rejects a branded skip whose cause is not one a skip reports', () => {
  const brand = Symbol.for('e2e.runtimeSkip.v1');
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: 'explicit' })).toBe(true);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here' })).toBe(false);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: 'skipped' })).toBe(false);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: new Error('no') })).toBe(false);
});

describe('lateRuntimeSkipError', () => {
  it('names the API that skipped and says the verdict is already reached', () => {
    expect(lateRuntimeSkipError({ reason: 'r', cause: 'explicit' })).toMatchObject({
      code: 'INVALID_ARGUMENT',
      message: 'test.skip() cannot skip a test from an afterEach hook or a fixture teardown: its verdict is already reached',
    });
    expect(lateRuntimeSkipError({ reason: 'r', cause: 'fixme' })).toMatchObject({
      code: 'INVALID_ARGUMENT',
      message: 'test.fixme() cannot mark a test from an afterEach hook or a fixture teardown: its verdict is already reached',
    });
  });

  it('names work the test did not await, or the engine reported outside a step, instead of a teardown', () => {
    expect(lateRuntimeSkipError({ reason: 'r', cause: 'explicit' }, 'stray')).toMatchObject({
      message: 'test.skip() cannot skip a test from a promise nobody awaited: call it in the test body or a beforeEach hook',
    });
    expect(lateRuntimeSkipError({ reason: 'r', cause: 'fixme' }, 'settled')).toMatchObject({
      message: 'test.fixme() cannot mark a test from work the engine ran outside a step: call it in the test body or a beforeEach hook',
    });
  });
});
