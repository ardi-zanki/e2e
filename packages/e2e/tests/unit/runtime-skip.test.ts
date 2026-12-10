import { describe, expect, it } from 'vitest';
import { isRuntimeSkip, lateRuntimeSkipError } from '../../src/internal/skip.ts';

it('recognizes a runtime skip by its registered brand, as another copy of e2e of the same version throws it', () => {
  const thrown: unknown = { [Symbol.for('e2e.runtimeSkip.v1')]: true, reason: 'not here', cause: 'fixme', api: 'test.fixme' };
  expect(isRuntimeSkip(thrown)).toBe(true);
  expect(isRuntimeSkip({ reason: 'not here', cause: 'fixme', api: 'test.fixme' })).toBe(false);
});

it('rejects a branded skip whose cause or API is not one a skip reports', () => {
  const brand = Symbol.for('e2e.runtimeSkip.v1');
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: 'explicit', api: 'test.skip' })).toBe(true);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', api: 'test.skip' })).toBe(false);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: 'skipped', api: 'test.skip' })).toBe(false);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: new Error('no'), api: 'test.skip' })).toBe(false);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: 'explicit' })).toBe(false);
  expect(isRuntimeSkip({ [brand]: true, reason: 'not here', cause: 'explicit', api: 'something else' })).toBe(false);
});

describe('lateRuntimeSkipError', () => {
  it('names the API that skipped and says the verdict is already reached', () => {
    expect(lateRuntimeSkipError({ reason: 'r', cause: 'explicit', api: 'test.skip' })).toMatchObject({
      code: 'INVALID_ARGUMENT',
      message: 'test.skip() cannot skip a test from an afterEach hook or a fixture teardown: its verdict is already reached',
    });
    expect(lateRuntimeSkipError({ reason: 'r', cause: 'fixme', api: 'test.fixme' })).toMatchObject({
      code: 'INVALID_ARGUMENT',
      message: 'test.fixme() cannot mark a test from an afterEach hook or a fixture teardown: its verdict is already reached',
    });
  });
});
