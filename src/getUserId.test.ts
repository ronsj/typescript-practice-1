import { expect, it } from 'vitest';
import { getUserId, type User } from './getUserId';

/**
 * How do we ensure that defaultUser is of type User
 * at THIS LINE - not further down in the code?
 */
const defaultUser: User = {
  id: 1,
  firstName: 'Ron',
  lastName: 'San Jose',
  role: 'admin',
  posts: [
    {
      id: 1,
      title: 'How I eat so much cheese',
    },
    {
      id: 2,
      title: "Why I don't eat more vegetables",
    },
  ],
};

it('Should get the user id', () => {
  expect(getUserId(defaultUser)).toEqual(1);
});
