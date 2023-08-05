import { ApiCore } from "./apiCore";

const api = new ApiCore();

// account
function login(params: { email: string; password: string }) {
  const baseUrl = "/users/auth";
  return api.create(`${baseUrl}`, params);
}

function logout() {
  const baseUrl = "/users/logout/";
  return api.create(`${baseUrl}`, {});
}

function signup(params: { fullname: string; email: string; password: string }) {
  const baseUrl = "/register/";
  return api.create(`${baseUrl}`, params);
}

function forgotPassword(params: { email: string }) {
  const baseUrl = "/forget-password/";
  return api.create(`${baseUrl}`, params);
}

export { login, logout, signup, forgotPassword };
