export interface authLoginProps {
  email: string;
  password: string;
}

export interface authSignUpProps extends authLoginProps {
  username: string;
}
