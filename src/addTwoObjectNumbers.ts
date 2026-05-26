type AddTwoObjectNumbersParams = {
  first: number;
  second: number;
};

export const addTwoObjectNumbers = (params: AddTwoObjectNumbersParams) => {
  return params.first + params.second;
};
