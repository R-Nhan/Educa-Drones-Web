import Link from "next/link";
import "./home.css";

export default function Home() {
  return (
    <main className="background">
      <h1>O que deseja fazer?</h1>
      <div className="card-container">
        
        <Link href="/consultar">
          <div className="card">
            <h2>Consultar</h2>
            <p className="card-text">Consulte dados como data de fabricação, modelo, bateria, peças, especificações técnicas, histórico de manutenção e outras informações importantes do seu drone de maneira rápida e fácil.</p>
          </div>
        </Link>

        <Link href="/registrar">
          <div className="card">
            <h2>Registrar</h2>
            <p className="card-text">Registre o drone adquirido em nossa empresa informando os dados do equipamento e o número de registro ANAC. O cadastro garante um controle mais eficiente das informações do seu drone.</p>
          </div>
        </Link>

        <Link href="/cadastrar">
          <div className="card">
            <h2>Cadastrar</h2>
            <p className="card-text">Esta seção é destinada apenas a usuários autorizados para o cadastro de novos drones. Preencha as informações solicitadas para registrar o equipamento no sistema.</p>
          </div>
        </Link>

      </div>
    </main>
  );
}