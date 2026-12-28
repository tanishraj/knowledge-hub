export type AuthUser = {
  id: number;
  name: string | null;
  email: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = LoginInput & {
  name?: string;
};

export type AuthResponse = {
  message: string;
  user?: AuthUser;
};
