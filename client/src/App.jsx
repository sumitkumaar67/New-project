import { useEffect } from "react";
import api from "./api/axios.js";

function App() {
  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await api.get("/health");
        console.log(response.data);
      } catch (error) {
        console.error("Could not connect to backend:", error);
      }
    }
    checkBackend();
  }, []);
  return <h1>Hey Spidey </h1>;
}

export default App;