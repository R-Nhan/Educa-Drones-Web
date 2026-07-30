"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "../modelo/modelo.css";

export default function NovaControladora() {
  const router = useRouter();
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [numeroSerie, setNumeroSerie] = useState("");
  const [foto, setFoto] = useState<File | null>(null);
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function criarControladora() {
    if (!marca || !modelo || !numeroSerie || !foto) {
      setMensagem("Preencha marca, modelo, número de série e foto.");
      return;
    }

    setSalvando(true);
    setMensagem("");

    try {
      const formData = new FormData();
      formData.append("marca", marca);
      formData.append("modelo", modelo);
      formData.append("numeroSerie", numeroSerie);
      formData.append("foto", foto);

      const response = await fetch("/api/controladoras", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setMensagem(data.erro || "Erro ao cadastrar controladora.");
        return;
      }

      setMensagem("Controladora cadastrada com sucesso.");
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
          <h1>Adicionar controladora</h1>

          <div className="campo">
            <label htmlFor="marca">Marca</label>
            <input
              id="marca"
              type="text"
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              placeholder="Ex.: DJI"
            />
          </div>

          <div className="campo">
            <label htmlFor="modelo">Modelo</label>
            <input
              id="modelo"
              type="text"
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
              placeholder="Ex.: RC-2"
            />
          </div>

          <div className="campo">
            <label htmlFor="numeroSerie">Número de série</label>
            <input
              id="numeroSerie"
              type="text"
              value={numeroSerie}
              onChange={(e) => setNumeroSerie(e.target.value)}
              placeholder="Ex.: CTRL-0001"
            />
          </div>

          <div className="campo">
            <label htmlFor="foto">Foto da controladora</label>
            <input
              id="foto"
              type="file"
              accept="image/*"
              onChange={(e) => setFoto(e.target.files?.[0] ?? null)}
            />
          </div>

          <button
            className="botao-salvar"
            onClick={criarControladora}
            disabled={salvando}
          >
            {salvando ? "Salvando..." : "Salvar controladora"}
          </button>

          {mensagem && <div className="mensagem-modelo">{mensagem}</div>}
        </div>
      </div>
    </main>
  );
}
