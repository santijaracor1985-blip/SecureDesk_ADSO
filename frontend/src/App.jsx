import { useEffect, useState } from "react";
import { checkHealth } from "./services/api";

function App() {
  const [message, setMessage] = useState("Conectando...");

  useEffect(() => {
    checkHealth()
      .then(() => {
        setMessage("Backend conectado");
      })
      .catch(() => {
        setMessage("Error de conexión");
      });
  }, []);

  return (
    <div>
      <h1>SecureDesk ADSO</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;