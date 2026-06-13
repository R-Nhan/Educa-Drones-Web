"use client";

import { useState } from "react";
import "./consultar.css";

export default function Consultar() {
  const [serie, setSerie] = useState("");
  const [drone, setDrone] = useState<any>(null);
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
                <strong>Modelo:</strong> {drone.modelo}
              </p>

              <p>
                <strong>Cor:</strong> {drone.cor}
              </p>

              <p>
                <strong>Controladora:</strong>{" "}
                {drone.numeroSerieControladora}
              </p>

              <p>
                <strong>Bateria:</strong>{" "}
                {drone.numeroSerieBateria}
              </p>

              <p>
                <strong>Rádio:</strong>{" "}
                {drone.numeroSerieRadio}
              </p>

              <p>
                <strong>Status:</strong> {drone.status}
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