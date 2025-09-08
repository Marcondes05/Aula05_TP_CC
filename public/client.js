const socket = io();

let nome = "";
let tempoRestante = 15;
let timer;

// Entrar no jogo
document.getElementById("entrar").addEventListener("click", () => {
  nome = document.getElementById("nome").value.trim();
  if (nome) {
    socket.emit("entrar", nome);
    document.getElementById("login").style.display = "none";
    document.getElementById("game").style.display = "block";
  }
});

// Quando receber um escudo + alternativas
socket.on("escudo", (data) => {
  document.getElementById("escudo").src = data.url;

  const alternativasDiv = document.getElementById("alternativas");
  alternativasDiv.innerHTML = "";

  data.opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.textContent = opcao;
    btn.onclick = () => responder(opcao, data.nome);
    alternativasDiv.appendChild(btn);
  });

  // Timer
  clearInterval(timer);
  tempoRestante = 15;
  document.getElementById("timer").textContent = "Tempo: " + tempoRestante;
  timer = setInterval(() => {
    tempoRestante--;
    document.getElementById("timer").textContent = "Tempo: " + tempoRestante;
    if (tempoRestante <= 0) clearInterval(timer);
  }, 1000);
});

// Responder
function responder(resposta, correta) {
  socket.emit("responder", { nome, resposta, correta });
}

// Feedback da resposta
socket.on("feedback", ({ correta, respostaJogador }) => {
  const botoes = document.querySelectorAll("#alternativas button");
  botoes.forEach(btn => {
    if (btn.textContent === correta) btn.style.background = "green";
    else if (btn.textContent === respostaJogador) btn.style.background = "red";
    btn.disabled = true;
  });
});

// Ranking
socket.on("ranking", (ranking) => {
  const lista = document.getElementById("lista-ranking");
  lista.innerHTML = "";
  ranking.forEach(j => {
    const li = document.createElement("li");
    li.textContent = `${j.nome}: ${j.pontos} pontos`;
    lista.appendChild(li);
  });
});
