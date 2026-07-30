"use client";

import Link from "next/link";
import { useState } from "react";
import "./consultar.css";

interface DroneConsulta {
  numeroSerieDrone: string;
  modelo: {
    codigo: string;
    nome: string;
    fotoUrl: string;
  };
  controladora: {
    marca: string;
    modelo: string;
    numeroSerie: string;
    fotoUrl: string;
  };
  bateria: {
    nome: string;
    numeroCelulas: number;
    fotoUrl: string;
  };
  motor: {
    modelo: string;
    kv: number;
    fotoUrl: string;
  };
  status: string;
  destino?: string | null;
}

export default function Consultar() {
  const [serie, setSerie] = useState("");
  const [drone, setDrone] = useState<DroneConsulta | null>(null);
  const [erro, setErro] = useState("");

  async function pesquisarDrone() {
    setErro("");
    setDrone(null);

    try {
      const response = await fetch(
        `/api/drones?serie=${encodeURIComponent(serie)}`
      );

      const data = await response.json();

      if (!response.ok) {
        setErro(data.erro);
        return;
      }

      setDrone(data);
    } catch {
      setErro("Erro ao consultar o drone.");
    }
  }

  return (
    <main className="background">
      <Link href="/" className="back-button">
        Voltar
      </Link>

      <div className="container-consulta">
        <h1 className="titulo">Digite o Número de Série</h1>

        <div className="form-consulta">
          <input
            type="text"
            placeholder="Número de Série"
            className="input-serie"
            value={serie}
            onChange={(e) => setSerie(e.target.value)}
          />

          <button
            className="botao-pesquisar"
            onClick={pesquisarDrone}
          >
            Pesquisar
          </button>
        </div>

        {erro && (
          <div className="mensagem-erro">
            {erro}
          </div>
        )}

        {drone && (
          <div className="card-drone">
            <h2>{drone.numeroSerieDrone}</h2>

            <div className="info-grid">
              <p>
                <strong>Modelo:</strong> {drone.modelo.nome}
              </p>

              <p>
                <strong>Controladora:</strong>{" "}
                {drone.controladora.marca} {drone.controladora.modelo}
              </p>

              <p>
                <strong>Bateria:</strong>{" "}
                {drone.bateria.nome}
              </p>

              <p>
                <strong>Motor:</strong>{" "}
                {drone.motor.modelo}
              </p>

              <p>
                <strong>Status:</strong> {drone.status}
              </p>

              <p>
                <strong>KV:</strong> {drone.motor.kv}
              </p>

              <p>
                <strong>Células:</strong> {drone.bateria.numeroCelulas}
              </p>

              <p>
                <strong>Série da controladora:</strong>{" "}
                {drone.controladora.numeroSerie}
              </p>

              {drone.destino && (
                <p>
                  <strong>Destino:</strong>{" "}
                  {drone.destino}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}