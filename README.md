🚀 Rick and Morty Admin App

Aplicação fullstack para visualização de episódios e personagens da série Rick and Morty, com autenticação real, interface estilo admin e consumo de API externa.

📌 Sobre o projeto

Este projeto foi desenvolvido como um painel administrativo moderno para explorar episódios e personagens da série Rick and Morty.

Ele inclui:

🔐 Autenticação real (login e cadastro com JWT)
📺 Listagem de episódios com filtros e ordenação
👥 Visualização detalhada de personagens por episódio
🎯 Interface estilo admin (inspirada em shadcn/ui)
⚡ Backend com cache e proteção contra rate limit
💻 Frontend moderno com React + Vite
🧱 Tecnologias utilizadas
Frontend
React
TypeScript
Vite
React Router
CSS custom (design system estilo admin)
Backend
Node.js
TypeScript
Express
Axios
JWT (autenticação)
SQLite (better-sqlite3)
API externa
https://rickandmortyapi.com/

📂 Estrutura do projeto
    rick-and-morty-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middlewares/
│   │   └── db/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── api/
│   │   ├── router/
│   │   └── lib/
│   └── package.json
 
🔐 Funcionalidades
🔑 Autenticação
Cadastro de usuário
Login com JWT
Proteção de rotas
Logout

📺 Episódios
Listagem com:
Filtro por nome
Ordenação por:
Nome
Data
Temporada
Episódio
Skeleton loading
Tratamento de erro

📄 Detalhes do episódio
Informações do episódio:
Nome
Código (S01E01)
Data de exibição
Lista de personagens
Filtros e ordenação nos personagens
Layout em grid (sem carrossel)

⚠️ Problema resolvido: Rate Limit (429)
A API pública possui limitação de requisições.

Solução implementada:
Cache em memória no backend
Redução de chamadas duplicadas
Estrutura preparada para:
Retry com backoff
Cache por tempo (TTL)

▶️ Como rodar o projeto
1. Clonar o repositório
git clone https://github.com/ViniciusJAAlbuquerque/rickandmortytest.git
cd rickandmortytest
2. Backend
cd backend
npm install
npm run dev

Servidor rodando em:
http://localhost:3001

3. Frontend
cd frontend
npm install
npm run dev

App rodando em:

http://localhost:5173
🔗 Rotas principais
Frontend
Rota	Descrição
/login	Login
/register	Cadastro
/	Lista de episódios
/episodes/:id	Detalhes do episódio

Backend
Rota	Descrição
POST /auth/register	Criar usuário
POST /auth/login	Login
GET /episodes	Listar episódios
GET /episodes/:id	Detalhes do episódio

🎨 Design
O projeto segue um estilo visual inspirado em:
shadcn/ui
dashboards administrativos modernos

foco em:
clareza
hierarquia visual
responsividade

🧠 Decisões técnicas
Backend intermediário para evitar rate limit direto no frontend
Uso de SQLite para simplicidade e portabilidade
Separação clara entre:
controllers
services
routes
Uso de hooks + useMemo para performance no frontend
Estrutura pronta para escalar (ex: adicionar paginação real)

🚧 Melhorias futuras
Paginação real no backend
Cache persistente (Redis)
Refresh token
Testes (Jest / Vitest)
Dark mode toggle
Deploy (Vercel + Render)

👨‍💻 Autor
Desenvolvido por:
Vinicius Albuquerque
💼 Desenvolvedor Fullstack
🌐 Foco em React, Node e sistemas web escaláveis

📄 Licença
Este projeto é apenas para fins educacionais e testes técnicos.

