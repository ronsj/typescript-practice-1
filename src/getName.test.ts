import { expect, it } from "vitest";
import { getName, getName2 } from "./getName";

it("Should work with just the first name", () => {
  const name = getName({
    first: "Matt",
  });

  expect(name).toEqual("Matt");
});

it("Should work with the first and last name", () => {
  const name = getName({
    first: "Matt",
    last: "Pocock",
  });

  expect(name).toEqual("Matt Pocock");
});

it("Should work with just the first name", () => {
  const name = getName2("Matt");

  expect(name).toEqual("Matt");
});

it("Should work with the first and last name", () => {
  const name = getName2("Matt", "Pocock");

  expect(name).toEqual("Matt Pocock");
});
