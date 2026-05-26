import { type Equal, type Expect } from './helpers/type-utils';

interface User {
  id: string;
  firstName: string;
  lastName: string;
}

/**
 * How do we create a new object type with _only_ the
 * firstName and lastName properties of User?
 */

type MyType = Pick<User, 'firstName' | 'lastName'>;
// Omit is the opposite of Pick
// type MyType = Omit<User, 'id'>;

// @ts-expect-error
type tests = [Expect<Equal<MyType, { firstName: string; lastName: string }>>];
