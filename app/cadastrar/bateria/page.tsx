"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "../modelo/modelo.css";

export default function NovaBateria() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [numeroCelulas, setNumeroCelulas] = useState("");
  const [foto, setFoto] = useState<File | null>(null);
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function criarBateria() {
    if (!nome || !numeroCelulas || !foto) {
      setMensagem("Preencha nome, número de células e foto.");
      return;
    }

    setSalvando(true);
    setMensagem("");

    try {
      const formData = new FormData();
      formData.append("nome", nome);
      formData.append("numeroCelulas", numeroCelulas);
      formData.append("foto", foto);

      const response = await fetch("/api/baterias", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setMensagem(data.erro || "Erro ao cadastrar bateria.");
        return;
      }

      setMensagem("Bateria cadastrada com sucesso.");
      setTimeout(() => {
        router.push("/cadastrar");
        router.refresh();
      }, 900);
    } catch {
      setMensagem("Erro ao conectar com o servidor.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <main className="background-modelo">
      <Link href="/cadastrar" className="back-button">
        Voltar
      </Link>

      <div className="container-modelo">
        <div className="card-modelo">
          <h1>Adicionar bateria</h1>

          <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Bateria FPV 6S"
            />
          </div>

          <div className="campo">
            <label htmlFor="numeroCelulas">Número de células</label>
            <input
              id="numeroCelulas"
              type="number"
              value={numeroCelulas}
              onChange={(e) => setNumeroCelulas(e.target.value)}
              placeholder="Ex.: 6"
            />
          </div>

          <div className="campo">
            <label htmlFor="foto">Foto da bateria</label>
            <input
              id="foto"
              type="file"
              accept="image/*"
              onChange={(e) => setFoto(e.target.files?.[0] ?? null)}
            />
          </div>

          <button
            className="botao-salvar"
            onClick={criarBateria}
            disabled={salvando}
          >
            {salvando ? "Salvando..." : "Salvar bateria"}
          </button>

          {mensagem && <div className="mensagem-modelo">{mensagem}</div>}
        </div>
      </div>
    </main>
  );
}
