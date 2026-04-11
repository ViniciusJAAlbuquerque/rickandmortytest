import { app } from "./app";

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});