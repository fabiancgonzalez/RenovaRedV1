import { verifyToken } from "@/lib/jwt";
import { response } from "@/lib/response";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("auth_token")?.value;

    
    if (!token) {
      const res = response(401, "No estás autenticado");
      res.cookies.delete("auth_token");

      return res;
    }

    const payload = verifyToken(token);

    
    if (!payload) {
      const res = response(401, "No estás autenticado");
      res.cookies.delete("auth_token");

      return res;
    }

    return response(200, payload);
  } catch (err) {
   
    console.error(`error : ${(err as Error).message}`);
    return response(500, "Ocurrió un error en el servidor");
  }
}
