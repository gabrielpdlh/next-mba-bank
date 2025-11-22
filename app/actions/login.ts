"use server";

import axios from "axios";
import { cookies } from "next/headers";
import z from "zod";

const loginFormSchema = z.object({
  username: z.string().min(1, "Email ou Usuário é obrigatório"),
  password: z.string().min(1, "Senha é obrigatória!"),
});

type LoginFormSchema = z.infer<typeof loginFormSchema>;

export const loginAction = async (data: LoginFormSchema) => {
  loginFormSchema.parse(data);

  try {
    const response = await axios.post(
      "https://aula-angular.bcorp.tec.br/api/token/",
      {
        username: data.username,
        password: data.password,
      }
    );

    const { access, refresh } = response.data;

    const cookieStore = await cookies();

    // ACCESS TOKEN — 5 minutos
    cookieStore.set("token", access, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // ⚠ IMPORTANTE NO DEV
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 5,
    });

    // REFRESH TOKEN — 15 minutos
    cookieStore.set("refresh", refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15,
    });

    return { success: true };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    console.error("Erro no login:", err);

    const message =
      err?.response?.data?.detail || err.message || "Falha no login";

    throw new Error(message);
  }
};