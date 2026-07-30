"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "./modelo.css";

export default function NovoModelo() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [codigo, setCodigo] = useState("");
  const [foto, setFoto] = useState<File | null>(null);
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function criarModelo() {
    if (!nome || !codigo || !foto) {
      setMensagem("Preencha nome, código e foto.");
      return;
    }

    setSalvando(true);
    setMensagem("");

    try {
      const formData = new FormData();
      formData.append("nome", nome);
      formData.append("codigo", codigo);
      formData.append("foto", foto);

      const response = await fetch("/api/modelos", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setMensagem(data.erro || "Erro ao cadastrar modelo.");
        return;
      }

      setMensagem("Modelo cadastrado com sucesso.");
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
          <h1>Adicionar novo modelo</h1>

          <div className="campo">
            <label htmlFor="nome">Nome do modelo</label>
            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Colibri Ultra"
            />
          </div>

          <div className="campo">
            <label htmlFor="codigo">Código</label>
            <input
              id="codigo"
              type="text"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.toUpperCase())}
              placeholder="Ex.: COLIBRI_ULTRA"
            />
          </div>

          <div className="campo">
            <label htmlFor="foto">Foto do modelo</label>
            <input
              id="foto"
              type="file"
              accept="image/*"
              onChange={(e) => setFoto(e.target.files?.[0] ?? null)}
            />
          </div>

          <button
            className="botao-salvar"
            onClick={criarModelo}
            disabled={salvando}
          >
            {salvando ? "Salvando..." : "Salvar modelo"}
          </button>

          {mensagem && <div className="mensagem-modelo">{mensagem}</div>}
        </div>
      </div>
    </main>
  );
}