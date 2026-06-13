"use client";

import { useState } from "react";
import "./cadastrar.css";

export default function Cadastrar() {
  const [modelo, setModelo] = useState("");
  const [cor, setCor] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function cadastrarDrone() {
    if (!modelo || !cor) {
      setMensagem("Selecione um modelo e uma cor.");
      return;
    }

    try {
      const response = await fetch("/api/drones", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          modelo,
          cor,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMensagem(data.erro || "Erro ao cadastrar drone.");
        return;
      }

      setMensagem(
        `Drone ${data.numeroSerieDrone} cadastrado com sucesso!`
      );
    } catch {
      setMensagem("Erro ao conectar com o servidor.");
    }
  }

  return (
    <main className="background">
      <div className="container-cadastro">
        <h1 className="titulo">
          Cadastro de Drone
        </h1>

        <div className="card-cadastro">

          <h2 className="subtitulo">
            Escolha o Modelo
          </h2>

          <div className="modelos-grid">

            <div
              className={`modelo-card ${
                modelo === "COLIBRI_LITE"
                  ? "selecionado"
                  : ""
              }`}
              onClick={() =>
                setModelo("COLIBRI_LITE")
              }
            >
              <img
                src="/imagens/ColibriL.png"
                alt="Colibri Lite"
              />

              <h3>Colibri Lite</h3>
            </div>

            <div
              className={`modelo-card ${
                modelo === "COLIBRI_PRO"
                  ? "selecionado"
                  : ""
              }`}
              onClick={() =>
                setModelo("COLIBRI_PRO")
              }
            >
              <img
                src="/imagens/ColibriP.png"
                alt="Colibri Pro"
              />

              <h3>Colibri Pro</h3>
            </div>

          </div>

          <h2 className="subtitulo">
            Escolha a Cor
          </h2>

          <div className="cores-grid">

            {[
              { nome: "Roxo", emoji: "🟣" },
              { nome: "Flavio", emoji: "🩷" },
              { nome: "Amarelo", emoji: "🟡" },
              { nome: "Azul", emoji: "🔵" },
              { nome: "Vermelho", emoji: "🔴" },
              { nome: "Preto", emoji: "⚫" },
              { nome: "Verde", emoji: "🟢" },
            ].map((item) => (
              <div
                key={item.nome}
                className={`cor-card ${
                  cor === item.nome
                    ? "selecionado"
                    : ""
                }`}
                onClick={() =>
                  setCor(item.nome)
                }
              >
                <span>{item.emoji}</span>
                <p>{item.nome}</p>
              </div>
            ))}

          </div>

          <button
            className="botao-cadastrar"
            onClick={cadastrarDrone}
          >
            Cadastrar Drone
          </button>

          {mensagem && (
            <div className="mensagem">
              {mensagem}
            </div>
          )}

        </div>
      </div>
    </main>
  );
}