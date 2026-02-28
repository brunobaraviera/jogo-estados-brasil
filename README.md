# 🇧🇷 Brasil em 5 Dicas

Um jogo simples onde o jogador precisa **adivinhar um estado brasileiro** com base em até **5 dicas progressivas**.

Este projeto foi desenvolvido como **projeto de portfólio full‑stack**, demonstrando integração entre **React, Node.js, Express e MongoDB (MERN stack)**.

---

## 🎮 Como funciona o jogo

1. O sistema sorteia aleatoriamente um estado brasileiro.
2. O jogador recebe a **primeira dica**.
3. Se errar, recebe uma nova dica.
4. O jogador tem **até 5 tentativas**.
5. Quanto menos dicas usar para acertar, **maior a pontuação**.

Exemplo:

| Tentativa | Dica                             |
| --------- | -------------------------------- |
| 1         | Fica na região Sudeste           |
| 2         | Possui a maior cidade do Brasil  |
| 3         | É o estado com maior PIB do país |
| 4         | Sua capital é São Paulo          |
| 5         | A sigla é SP                     |

---

## 🧠 Objetivo do projeto

Este projeto foi criado para demonstrar habilidades em:

- desenvolvimento **full‑stack**
- criação de **APIs REST**
- gerenciamento de **estado no React**
- integração **frontend ↔ backend**
- modelagem de dados com **MongoDB**
- organização de código em projetos reais

---

## 🛠️ Tecnologias utilizadas

### Frontend

- React
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express
- MongoDB
- Mongoose

---

## 📂 Estrutura do projeto

```
jogo-estados-brasil
│
├ backend
│  ├ src
│  │  ├ controllers
│  │  ├ models
│  │  ├ routes
│  │  └ server.js
│  └ package.json
│
├ frontend
│  ├ src
│  │  ├ pages
│  │  └ services
│  └ package.json
│
├ .gitignore
└ README.md
```

---

## ⚙️ Como rodar o projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/brunobaraviera/jogo-estados-brasil
cd jogo-estados-brasil
```

---

### 2️⃣ Instalar dependências

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd ../frontend
npm install
```

---

### 3️⃣ Rodar o backend

```bash
cd backend
npm run dev
```

O servidor normalmente roda em:

```
http://localhost:5000
```

---

### 4️⃣ Rodar o frontend

Em outro terminal:

```bash
cd frontend
npm run dev
```

Abra no navegador:

```
http://localhost:5173
```

---

## 🗄️ Banco de dados

O projeto utiliza **MongoDB**.

Você pode rodar:

- MongoDB local
- MongoDB Atlas

Configure a variável de ambiente:

```
MONGO_URI=
```

no arquivo:

```
backend/.env
```

---

## 📡 Endpoints principais da API

### Iniciar partida

```
POST /game/start
```

Resposta:

```
{
  "sessionId": "...",
  "hint": "Primeira dica"
}
```

---

### Enviar resposta

```
POST /game/guess
```

Body:

```
{
  "sessionId": "...",
  "answer": "São Paulo"
}
```

---

## 👨‍💻 Autor

Projeto desenvolvido por **Bruno Baraviera** como projeto de portfólio.
