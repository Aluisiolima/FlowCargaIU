export type ResponseApiSucess<T> = {
  data: T;
};

export type ResponseApiHttpErrorValidation<T> = {
  detail: list[ErrorValidation];
};

export type ErrorValidation = {
  loc: string[];
  msg: string;
  type: string;
  input: string;
  ctx: Record<string, unknown>;
};
