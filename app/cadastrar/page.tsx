"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import "./cadastrar.css";

interface ModeloDroneItem {
  id: number;
  codigo: string;
  nome: string;
  fotoUrl: string;
}

interface ControladoraItem {
  id: number;
  marca: string;
  modelo: string;
  numeroSerie: string;
  fotoUrl: string;
}

interface BateriaItem {
  id: number;
  nome: string;
  numeroCelulas: number;
  fotoUrl: string;
}

interface MotorItem {
  id: number;
  modelo: string;
  kv: number;
  fotoUrl: string;
}

interface RailSectionProps<T extends { id: number; fotoUrl: string }> {
  titulo: string;
  itens: T[];
  selecionadoId: string;
  onSelecionar: (valor: string) => void;
  adicionarHref: string;
  adicionarLabel: string;
  getTitulo: (item: T) => string;
}

function RailSection<T extends { id: number; fotoUrl: string }>({
  titulo,
  itens,
  selecionadoId,
  onSelecionar,
  adicionarHref,
  adicionarLabel,
  getTitulo,
}: RailSectionProps<T>) {
  const trilhoRef = useRef<HTMLDivElement | null>(null);
  const arrasto = useRef({ ativo: false, inicioX: 0, scrollLeft: 0 });
  const [arrastando, setArrastando] = useState(false);

  function lidarComPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    const trilho = trilhoRef.current;

    if (!trilho) {
      return;
    }

    arrasto.current = {
      ativo: true,
      inicioX: event.clientX,
      scrollLeft: trilho.scrollLeft,
    };

    setArrastando(true);
  }

  function lidarComPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const trilho = trilhoRef.current;

    if (!trilho || !arrasto.current.ativo) {
      return;
    }

    const deltaX = event.clientX - arrasto.current.inicioX;

    trilho.scrollLeft = arrasto.current.scrollLeft - deltaX;
  }

  function finalizarArrasto() {
    arrasto.current.ativo = false;
    setArrastando(false);
  }

  return (
    <section className="bloco-cadastro">
      <div className="cabecalho-bloco">
        <h2>{titulo}</h2>
      </div>

      <div
        ref={trilhoRef}
        className={`modelos-grid ${arrastando ? "arrastando" : ""}`}
        onPointerDown={lidarComPointerDown}
        onPointerMove={lidarComPointerMove}
        onPointerUp={finalizarArrasto}
        onPointerLeave={finalizarArrasto}
      >
        {itens.map((item) => {
          const tituloItem = getTitulo(item);

          return (
            <button
              key={item.id}
              type="button"
              className={`modelo-card ${
                selecionadoId === String(item.id) ? "selecionado" : ""
              }`}
              onClick={() => onSelecionar(String(item.id))}
            >
              <img src={item.fotoUrl} alt={tituloItem} />
              <h3>{tituloItem}</h3>
            </button>
          );
        })}

        <Link href={adicionarHref} className="modelo-card modelo-card-adicionar">
          <img src="/imagens/simbolo+.png" alt={adicionarLabel} />
          <h3>{adicionarLabel}</h3>
        </Link>
      </div>
    </section>
  );
}

export default function Cadastrar() {
  const [modelos, setModelos] = useState<ModeloDroneItem[]>([]);
  const [controladoras, setControladoras] = useState<ControladoraItem[]>([]);
  const [baterias, setBaterias] = useState<BateriaItem[]>([]);
  const [motores, setMotores] = useState<MotorItem[]>([]);
  const [modeloId, setModeloId] = useState("");
  const [controladoraId, setControladoraId] = useState("");
  const [bateriaId, setBateriaId] = useState("");
  const [motorId, setMotorId] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarCatalogos() {
      try {
        const [modelosResponse, controladorasResponse, bateriasResponse, motoresResponse] = await Promise.all([
          fetch("/api/modelos"),
          fetch("/api/controladoras"),
          fetch("/api/baterias"),
          fetch("/api/motores"),
        ]);

        const [modelosData, controladorasData, bateriasData, motoresData] = await Promise.all([
          modelosResponse.json(),
          controladorasResponse.json(),
          bateriasResponse.json(),
          motoresResponse.json(),
        ]);

        if (!modelosResponse.ok) {
          setErro(modelosData.erro || "Erro ao carregar modelos.");
          return;
        }

        if (!controladorasResponse.ok) {
          setErro(controladorasData.erro || "Erro ao carregar controladoras.");
          return;
        }

        if (!bateriasResponse.ok) {
          setErro(bateriasData.erro || "Erro ao carregar baterias.");
          return;
        }

        if (!motoresResponse.ok) {
          setErro(motoresData.erro || "Erro ao carregar motores.");
          return;
        }

        setModelos(modelosData);
        setControladoras(controladorasData);
        setBaterias(bateriasData);
        setMotores(motoresData);
      } catch {
        setErro("Erro ao carregar catálogos.");
      }
    }

    carregarCatalogos();
  }, []);

  async function cadastrarDrone() {
    if (!modeloId || !controladoraId || !bateriaId || !motorId) {
      setMensagem("Selecione um modelo, uma controladora, uma bateria e um motor.");
      return;
    }

    try {
      const response = await fetch("/api/drones", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          modeloId: Number(modeloId),
          controladoraId: Number(controladoraId),
          bateriaId: Number(bateriaId),
          motorId: Number(motorId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMensagem(data.erro || "Erro ao cadastrar drone.");
        return;
      }

      setMensagem(`Drone ${data.numeroSerieDrone} cadastrado com sucesso!`);
      setModeloId("");
      setControladoraId("");
      setBateriaId("");
      setMotorId("");
    } catch {
      setMensagem("Erro ao conectar com o servidor.");
    }
  }

  return (
    <main className="background">
      <Link href="/" className="back-button">
        Voltar
      </Link>

      <div className="container-cadastro">
        <h1 className="titulo">Cadastro de Drone</h1>

        <div className="card-cadastro">
          {erro && (
            <div className="mensagem mensagem-erro-modelos">
              {erro}
            </div>
          )}

          <RailSection
            titulo="Escolha o modelo"
            itens={modelos}
            selecionadoId={modeloId}
            onSelecionar={setModeloId}
            adicionarHref="/cadastrar/modelo"
            adicionarLabel="Novo modelo"
            getTitulo={(item) => item.nome}
          />

          <RailSection
            titulo="Escolha a controladora"
            itens={controladoras}
            selecionadoId={controladoraId}
            onSelecionar={setControladoraId}
            adicionarHref="/cadastrar/controladora"
            adicionarLabel="Nova controladora"
            getTitulo={(item) => `${item.marca} ${item.modelo}`}
          />

          <RailSection
            titulo="Escolha a bateria"
            itens={baterias}
            selecionadoId={bateriaId}
            onSelecionar={setBateriaId}
            adicionarHref="/cadastrar/bateria"
            adicionarLabel="Nova bateria"
            getTitulo={(item) => item.nome}
          />

          <RailSection
            titulo="Escolha o motor"
            itens={motores}
            selecionadoId={motorId}
            onSelecionar={setMotorId}
            adicionarHref="/cadastrar/motor"
            adicionarLabel="Novo motor"
            getTitulo={(item) => item.modelo}
          />

          <button className="botao-cadastrar" onClick={cadastrarDrone}>
            Cadastrar Drone
          </button>

          {mensagem && <div className="mensagem">{mensagem}</div>}
        </div>
      </div>
    </main>
  );
}