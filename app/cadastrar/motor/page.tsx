"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "../modelo/modelo.css";

export default function NovoMotor() {
  const router = useRouter();
  const [modelo, setModelo] = useState("");
  const [kv, setKv] = useState("");
  const [foto, setFoto] = useState<File | null>(null);
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function criarMotor() {
    if (!modelo || !kv || !foto) {
      setMensagem("Preencha modelo, kv e foto.");
      return;
    }

    setSalvando(true);
    setMensagem("");

    try {
      const formData = new FormData();
      formData.append("modelo", modelo);
      formData.append("kv", kv);
      formData.append("foto", foto);

      const response = await fetch("/api/motores", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setMensagem(data.erro || "Erro ao cadastrar motor.");
        return;
      }

      setMensagem("Motor cadastrado com sucesso.");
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
          <h1>Adicionar motor</h1>

          <div className="campo">
            <label htmlFor="modelo">Modelo</label>
            <input
              id="modelo"
              type="text"
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
              placeholder="Ex.: 2212"
            />
          </div>

          <div className="campo">
            <label htmlFor="kv">KV</label>
            <input
              id="kv"
              type="number"
              value={kv}
              onChange={(e) => setKv(e.target.value)}
              placeholder="Ex.: 920"
            />
          </div>

          <div className="campo">
            <label htmlFor="foto">Foto do motor</label>
            <input
              id="foto"
              type="file"
              accept="image/*"
              onChange={(e) => setFoto(e.target.files?.[0] ?? null)}
            />
          </div>

          <button
            className="botao-salvar"
            onClick={criarMotor}
            disabled={salvando}
          >
            {salvando ? "Salvando..." : "Salvar motor"}
          </button>

          {mensagem && <div className="mensagem-modelo">{mensagem}</div>}
        </div>
      </div>
    </main>
  );
}
