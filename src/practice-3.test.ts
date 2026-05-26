import { expect, it } from 'vitest';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  /**
   * How do we ensure that role is only one of:
   * - 'admin'
   * - 'user'
   * - 'super-admin'
   */
  role: 'admin' | 'user' | 'super-admin'; // Union type
  posts: Array<Post>;
}

export interface Post {
  id: number;
  title: string;
}

export const getUserId = (user: User) => {
  return user.id;
};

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

const makeUser = (): User => {
  return {
    id: 0,
    firstName: 'Ron',
    lastName: 'San Jose',
    role: 'admin',
    posts: [
      {
        id: 0,
        title: 'some title',
      },
    ],
  };
};

it('Should return a valid user', () => {
  const user = makeUser();

  expect(user.id).toBeTypeOf('number');
  expect(user.firstName).toBeTypeOf('string');
  expect(user.lastName).toBeTypeOf('string');
  expect(user.role).to.be.oneOf(['super-admin', 'admin', 'user']);

  expect(user.posts[0].id).toBeTypeOf('number');
  expect(user.posts[0].title).toBeTypeOf('string');
});
