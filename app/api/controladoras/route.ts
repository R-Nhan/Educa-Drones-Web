import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const controladoras = await prisma.controladora.findMany({
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(controladoras);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ erro: "Erro ao listar controladoras" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const marca = String(formData.get("marca") ?? "").trim();
    const modelo = String(formData.get("modelo") ?? "").trim();
    const numeroSerie = String(formData.get("numeroSerie") ?? "").trim();
    const foto = formData.get("foto");

    if (!marca || !modelo || !numeroSerie || !(foto instanceof File)) {
      return NextResponse.json(
        { erro: "Marca, modelo, número de série e foto são obrigatórios" },
        { status: 400 }
      );
    }

    const imagensDir = join(process.cwd(), "public", "imagens", "controladoras");
    await mkdir(imagensDir, { recursive: true });

    const extensao = foto.name.includes(".") ? `.${foto.name.split(".").pop()}` : "";
    const nomeArquivo = `${numeroSerie.toLowerCase()}-${randomUUID()}${extensao}`;
    const caminhoArquivo = join(imagensDir, nomeArquivo);

    await writeFile(caminhoArquivo, Buffer.from(await foto.arrayBuffer()));

    const controladora = await prisma.controladora.create({
      data: {
        marca,
        modelo,
        numeroSerie,
        fotoUrl: `/imagens/controladoras/${nomeArquivo}`,
      },
    });

    return NextResponse.json(controladora, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ erro: "Erro ao cadastrar controladora" }, { status: 500 });
  }
}