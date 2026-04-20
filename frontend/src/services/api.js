export async function checkHealth() {
  const response = await fetch("http://localhost:3000/health");

  if (!response.ok) {
    throw new Error("Error al conectar");
  }

  return response.json();
}