import { describe, expect, it } from 'vitest';
import { safeNextPath } from './safe-next-path';

describe('safeNextPath', () => {
  it('keeps a local path', () => {
    expect(safeNextPath('/patient?x=1')).toBe('/patient?x=1');
  });

  it.each([null, 'https://evil.test', '//evil.test', '/\\evil.test', '/\t/evil.test'])(
    'rejects %j',
    (value) => {
      expect(safeNextPath(value)).toBeNull();
    },
  );
});
