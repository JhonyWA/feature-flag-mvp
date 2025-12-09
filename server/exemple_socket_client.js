import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import './App.css'

const socket = io("http://localhost:3000");

function App() {
  const [status, setStatus] = useState("desconectado");
  const [lastMessage, setLastMessage] = useState(null);

  useEffect(() => {
    // quando conectar
    socket.on("connect", () => {
      console.log("✅ Conectado ao Socket.io, id:", socket.id);
      setStatus("conectado");
    });

    // quando desconectar
    socket.on("disconnect", () => {
      console.log("❌ Desconectado do Socket.io");
      setStatus("desconectado");
    });

    // exemplo: ouvindo um evento "flag_updated"
    socket.on("flag_updated", (data) => {
      console.log("📡 flag_updated recebido:", data);
      setLastMessage(JSON.stringify(data));
    });

    // cleanup quando o componente desmontar
    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("flag_updated");
      // se quiser encerrar a conexão:
      // socket.disconnect();
    };
  }, []);

  const enviarTeste = () => {
    // exemplo: emite um evento pro servidor
    socket.emit("hello_from_client", { msg: "fala servidor" });
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Teste Socket.io</h1>
      <p>Status: <strong>{status}</strong></p>

      <button onClick={enviarTeste}>
        Enviar mensagem de teste pro servidor
      </button>

      <div style={{ marginTop: 20 }}>
        <h3>Última mensagem recebida:</h3>
        <pre>{lastMessage ?? "Nada ainda..."}</pre>
      </div>
    </div>
  );
}

export default App
