import { expect, it } from "vitest";
import { addTwoObjectNumbers } from "./addTwoObjectNumbers";

it("Should add the two numbers together", () => {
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
