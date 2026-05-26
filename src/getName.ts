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
