# 🛡️ Jogo dos Escudos

Um jogo interativo onde o jogador deve adivinhar a qual time pertence o escudo exibido na tela.  
O projeto utiliza **Node.js + Express** no backend e **HTML/CSS/JS** no frontend.

---

## 🚀 Como rodar o projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/jogo-escudos.git
   ```
2. Acesse a pasta:
   ```bash
   cd jogo-escudos
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   node server.js
   ```
5. Abra no navegador:
   ```
   http://localhost:3000
   ```

---

## 🎮 Como funciona

- Um **escudo** é mostrado na tela.  
- O jogador tem **15 segundos** para escolher a alternativa correta.  
- Se **não responder**:
  - Então troca automaticamente de escudo.  

---

## 🏆 Ranking

- Cada acerto vale **1 pontos**.  
- O ranking é exibido em uma **caixa em baixo das alternativas na tela**, mostrando a pontuação acumulada.  

---

## 📂 Estrutura do Projeto

```
├── server.js           # Servidor Node.js
├── data/
│   ├── escudos.json    # Lista de escudos
│   └── nomes_falsos.json # Alternativas falsas
├── public/
│   ├── index.html      # Página do jogo
│   ├── styles.css      # Estilos (layout e design)
│   └── client.js       # Lógica do jogo no navegador
└── package.json
```

---

## 🛠️ Tecnologias

- **Node.js + Express** (servidor)
- **HTML5, CSS3, JavaScript** (frontend)

---

