export type AuthCredentials = {
  email: string;
  password: string;
};

export type RegistrationData = AuthCredentials & {
  name: string;
};
