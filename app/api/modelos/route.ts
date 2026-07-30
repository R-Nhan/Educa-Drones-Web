import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const modelos = await prisma.modeloDrone.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });

    return NextResponse.json(modelos);
  } catch (error) {
    console.error(error);

    const message = error instanceof Error ? error.message : "Erro desconhecido";

    return NextResponse.json(
      {
        erro: process.env.NODE_ENV === "production"
          ? "Erro ao listar modelos"
          : `Erro ao listar modelos: ${message}`,
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const nome = String(formData.get("nome") ?? "").trim();
    const codigo = String(formData.get("codigo") ?? "").trim().toUpperCase();
    const foto = formData.get("foto");

    if (!nome || !codigo || !(foto instanceof File)) {
      return NextResponse.json(
        { erro: "Nome, código e foto são obrigatórios" },
        { status: 400 }
      );
    }

    const imagensDir = join(process.cwd(), "public", "imagens", "modelos");
    await mkdir(imagensDir, { recursive: true });

    const extensao = foto.name.includes(".")
      ? `.${foto.name.split(".").pop()}`
      : "";
    const nomeArquivo = `${codigo.toLowerCase()}-${randomUUID()}${extensao}`;
    const caminhoArquivo = join(imagensDir, nomeArquivo);

    const buffer = Buffer.from(await foto.arrayBuffer());
    await writeFile(caminhoArquivo, buffer);

    const modelo = await prisma.modeloDrone.create({
      data: {
        nome,
        codigo,
        fotoUrl: `/imagens/modelos/${nomeArquivo}`,
      },
    });

    return NextResponse.json(modelo, { status: 201 });
  } catch (error) {
    console.error(error);

    const message = error instanceof Error ? error.message : "Erro desconhecido";

    return NextResponse.json(
      {
        erro: process.env.NODE_ENV === "production"
          ? "Erro ao cadastrar modelo"
          : `Erro ao cadastrar modelo: ${message}`,
      },
      { status: 500 }
    );
  }
}