

import api from "./api";

export const CreateAccount = async (data: { name: string; email: string; password: string; phone?: string }) => {
  const res = await api.post("auth/register", data);
  return res.data;
};
export const VerifyRegistration = async (data: { email: string; code: string }) => {
  const res = await api.post("auth/verify-registration", data);
  return res.data;
};
export const ResendRegistrationCode = async (email: string) => {
  const res = await api.post("auth/resend-registration-code", { email });
  return res.data;
};
export const LoginUser = async (data: { email: string; password: string }) => {
  const res = await api.post("auth/login", data);
  return res.data;
};
