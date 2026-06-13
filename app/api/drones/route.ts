import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const serie = searchParams.get("serie");

    if (!serie) {
      return NextResponse.json(
        { erro: "Número de série não informado" },
        { status: 400 }
      );
    }

    const drone = await prisma.drone.findFirst({
      where: {
        numeroSerieDrone: serie,
      },
    });

    if (!drone) {
      return NextResponse.json(
        { erro: "Drone não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(drone);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { erro: "Erro ao consultar drone" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { modelo, cor } = await request.json();

    if (!modelo || !cor) {
      return NextResponse.json(
        { erro: "Modelo e cor são obrigatórios" },
        { status: 400 }
      );
    }

    const ultimoDrone = await prisma.drone.findFirst({
      orderBy: {
        id: "desc",
      },
    });

    const sequencia = (ultimoDrone?.id ?? 0) + 1;
    const numero = String(sequencia).padStart(6, "0");

    const prefixo =
      modelo === "COLIBRI_PRO"
        ? "CP"
        : "CL";

    const drone = await prisma.drone.create({
      data: {
        modelo,
        cor,

        numeroSerieDrone: `${prefixo}-${numero}`,
        numeroSerieControladora: `FC-${numero}`,
        numeroSerieBateria: `BAT-${numero}`,
        numeroSerieRadio: `TX-${numero}`,
      },
    });

    return NextResponse.json(drone, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { erro: "Erro ao cadastrar drone" },
      { status: 500 }
    );
  }
}