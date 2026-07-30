import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const baterias = await prisma.bateria.findMany({
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(baterias);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ erro: "Erro ao listar baterias" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const nome = String(formData.get("nome") ?? "").trim();
    const numeroCelulas = Number(formData.get("numeroCelulas") ?? "");
    const foto = formData.get("foto");

    if (!nome || !Number.isInteger(numeroCelulas) || !(foto instanceof File)) {
      return NextResponse.json(
        { erro: "Nome, número de células e foto são obrigatórios" },
        { status: 400 }
      );
    }

    const imagensDir = join(process.cwd(), "public", "imagens", "baterias");
    await mkdir(imagensDir, { recursive: true });

    const extensao = foto.name.includes(".") ? `.${foto.name.split(".").pop()}` : "";
    const nomeArquivo = `${nome.toLowerCase().replace(/\s+/g, "-")}-${randomUUID()}${extensao}`;
    const caminhoArquivo = join(imagensDir, nomeArquivo);

    await writeFile(caminhoArquivo, Buffer.from(await foto.arrayBuffer()));

    const bateria = await prisma.bateria.create({
      data: {
        nome,
        numeroCelulas,
        fotoUrl: `/imagens/baterias/${nomeArquivo}`,
      },
    });

    return NextResponse.json(bateria, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ erro: "Erro ao cadastrar bateria" }, { status: 500 });
  }
}