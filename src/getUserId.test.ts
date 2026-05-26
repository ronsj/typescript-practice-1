import { expect, it } from "vitest";
import { getUserId, type User } from "./getUserId";

/**
 * How do we ensure that defaultUser is of type User
 * at THIS LINE - not further down in the code?
 */
const defaultUser: User = {
  id: 1,
  firstName: "Ron",
  lastName: "San Jose",
  isAdmin: true,
};

it("Should get the user id", () => {
  expect(getUserId(defaultUser)).toEqual(1);
});
