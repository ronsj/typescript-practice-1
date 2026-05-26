import { expect, it } from 'vitest';

type GetNameParams = {
  first: string;
  last?: string;
};

export const getName = (params: GetNameParams) => {
  if (params.last) {
    return `${params.first} ${params.last}`;
  }
  return params.first;
};

export const getName2 = (first: string, last?: string) => {
  if (last) {
    return `${first} ${last}`;
  }
  return first;
};

it('Should work with just the first name', () => {
  const name = getName({
    first: 'Ron',
  });

  expect(name).toEqual('Ron');
});

it('Should work with the first and last name', () => {
  const name = getName({
    first: 'Ron',
    last: 'San Jose',
  });

  expect(name).toEqual('Ron San Jose');
});

it('Should work with just the first name', () => {
  const name = getName2('Ron');

  expect(name).toEqual('Ron');
});

it('Should work with the first and last name', () => {
  const name = getName2('Ron', 'San Jose');

  expect(name).toEqual('Ron San Jose');
});
