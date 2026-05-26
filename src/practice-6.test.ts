import { expect, it } from 'vitest';

const createCache = () => {
  const cache: {
    [id: string]: string;
  } = {};
  //   Can also be:
  //   const cache: Record<string, string> = {}

  const add = (id: string, value: string) => {
    cache[id] = value;
  };

  const remove = (id: string) => {
    delete cache[id];
  };

  return {
    cache,
    add,
    remove,
  };
};

it('Should add values to the cache', () => {
  const cache = createCache();

  cache.add('123', 'Ron');

  expect(cache.cache['123']).toEqual('Ron');
});

it('Should remove values from the cache', () => {
  const cache = createCache();

  cache.add('123', 'Ron');
  cache.remove('123');

  expect(cache.cache['123']).toEqual(undefined);
});
