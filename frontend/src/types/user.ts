export type CreateUserPayload = {
  username: string; // min 5
  email: string;
  password: string;
  roleid?: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};
