import { NextRequest } from "next/server";

import { response } from "@/lib/response";
import { validate } from "@/lib/validate";

import { loginSchema } from "@/schemas/auth-schema";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/jwt";
import { APP_ENV } from "@/lib/config";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    const validated = await validate(loginSchema, data);

    // jika gagal validasi
    if (!validated.success) {
      return response(400, validated.error);
    }

    const { email, password } = validated.data;

    const user = await db.user.findUnique({
      where: { email },
      select: { password: true, id: true, name: true, email: true, role: true },
    });

    // if user not registered
    if (!user) return response(404, "El usuario aún no está registrado");

    // compare password dari input dengan password dari database
    const isPasswordMatching = await bcrypt.compare(password, user.password);

    // if comparison fails
    if (!isPasswordMatching)
      return response(401, "El correo electrónico o la contraseña no coinciden");

    // membuat token jwt
    const token = signToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    // kembalikan response dengan cookies
    const res = response(201, {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    res.cookies.set({
      name: "auth_token",
      value: token,
      httpOnly: true,
      secure: APP_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return res;
  } catch (err) {
    // catch server error
    console.error(`error : ${(err as Error).message}`);
    return response(500, "Ocurrió un error");
  }
}
