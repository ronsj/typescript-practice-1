import { expect, it } from 'vitest';

const addTwoNumbers = (a: number, b: number): number => {
  return a + b;
};

type AddTwoObjectNumbersParams = {
  first: number;
  second: number;
};

export const addTwoObjectNumbers = (params: AddTwoObjectNumbersParams) => {
  return params.first + params.second;
};

it('Should add the two numbers together', () => {
  expect(addTwoNumbers(2, 4)).toEqual(6);
  expect(addTwoNumbers(10, 10)).toEqual(20);
});

it('Should add the two numbers together', () => {
  expect(
    addTwoObjectNumbers({
      first: 2,
      second: 4,
    }),
  ).toEqual(6);

  expect(
    addTwoObjectNumbers({
      first: 10,
      second: 20,
    }),
  ).toEqual(30);
});
