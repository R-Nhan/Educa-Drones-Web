import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const motores = await prisma.motor.findMany({
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(motores);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ erro: "Erro ao listar motores" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const modelo = String(formData.get("modelo") ?? "").trim();
    const kv = Number(formData.get("kv") ?? "");
    const foto = formData.get("foto");

    if (!modelo || !Number.isInteger(kv) || !(foto instanceof File)) {
      return NextResponse.json(
        { erro: "Modelo, kv e foto são obrigatórios" },
        { status: 400 }
      );
    }

    const imagensDir = join(process.cwd(), "public", "imagens", "motores");
    await mkdir(imagensDir, { recursive: true });

    const extensao = foto.name.includes(".") ? `.${foto.name.split(".").pop()}` : "";
    const nomeArquivo = `${modelo.toLowerCase().replace(/\s+/g, "-")}-${randomUUID()}${extensao}`;
    const caminhoArquivo = join(imagensDir, nomeArquivo);

    await writeFile(caminhoArquivo, Buffer.from(await foto.arrayBuffer()));

    const motor = await prisma.motor.create({
      data: {
        modelo,
        kv,
        fotoUrl: `/imagens/motores/${nomeArquivo}`,
      },
    });

    return NextResponse.json(motor, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ erro: "Erro ao cadastrar motor" }, { status: 500 });
  }
}