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
