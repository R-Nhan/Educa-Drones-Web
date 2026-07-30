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
      include: {
        modelo: true,
        controladora: true,
        bateria: true,
        motor: true,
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

    const message = error instanceof Error ? error.message : "Erro desconhecido";

    return NextResponse.json(
      {
        erro: process.env.NODE_ENV === "production"
          ? "Erro ao consultar drone"
          : `Erro ao consultar drone: ${message}`,
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { modeloId, controladoraId, bateriaId, motorId } = await request.json();

    if (!modeloId || !controladoraId || !bateriaId || !motorId) {
      return NextResponse.json(
        { erro: "Modelo, controladora, bateria e motor são obrigatórios" },
        { status: 400 }
      );
    }

    const modelo = await prisma.modeloDrone.findUnique({
      where: { id: Number(modeloId) },
    });

    const controladora = await prisma.controladora.findUnique({
      where: { id: Number(controladoraId) },
    });

    const bateria = await prisma.bateria.findUnique({
      where: { id: Number(bateriaId) },
    });

    const motor = await prisma.motor.findUnique({
      where: { id: Number(motorId) },
    });

    if (!modelo || !controladora || !bateria || !motor) {
      return NextResponse.json(
        { erro: "Uma ou mais peças selecionadas não foram encontradas" },
        { status: 404 }
      );
    }

    const ultimoDrone = await prisma.drone.findFirst({
      orderBy: {
        id: "desc",
      },
    });

    const sequencia = (ultimoDrone?.id ?? 0) + 1;
    const numero = String(sequencia).padStart(6, "0");
    const numeroSerieDrone = `${modelo.codigo}-${bateria.numeroCelulas}C-${motor.kv}KV-${numero}`;

    const drone = await prisma.drone.create({
      data: {
        modeloId: modelo.id,
        controladoraId: controladora.id,
        bateriaId: bateria.id,
        motorId: motor.id,
        numeroSerieDrone,
      },
      include: {
        modelo: true,
        controladora: true,
        bateria: true,
        motor: true,
      },
    });

    return NextResponse.json(drone, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    const message = error instanceof Error ? error.message : "Erro desconhecido";

    return NextResponse.json(
      {
        erro: process.env.NODE_ENV === "production"
          ? "Erro ao cadastrar drone"
          : `Erro ao cadastrar drone: ${message}`,
      },
      { status: 500 }
    );
  }
}