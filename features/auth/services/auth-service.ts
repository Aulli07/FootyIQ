import { authClient } from "@/lib/auth-client";
import { SignInFields, SignUpFields } from "../types/form-fields";

export function submitSignIn(data: SignInFields) {
  const isEmail = data.identifier.includes("@");

  return isEmail
    ? authClient.signIn.email({ email: data.identifier, password: data.password })
    : authClient.signIn.username({ username: data.identifier, password: data.password });
}

export function submitSignUp(data: SignUpFields) {
  return authClient.signUp.email({
    email: data.email,
    password: data.password,
    name: `${data.firstName} ${data.lastName}`,
    username: data.username,
    displayUsername: data.username,
    phoneNo: data.phoneNo,
  });
}
