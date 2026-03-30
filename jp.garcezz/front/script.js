const catDisplay = document.getElementById('catDisplay');
const historyContainer = document.getElementById('history');
let history = [];

function getBaseUrl() {
  let url = 'https://cataas.com/cat';
  
  const tags = document.getElementById('tags').value.trim();
  if (tags) {
    url += `/${tags}`;
  }
  
  const text = document.getElementById('text').value.trim();
  if (text) {
    url += `/says/${encodeURIComponent(text)}`;
  }
  
  const type = document.getElementById('type').value;
  if (type === 'gif') {
    url += url.includes('/says') ? '/gif' : '/gif';
  }
  
  // Parâmetros do texto
  const fontSize = document.getElementById('fontSize').value;
  const fontColor = document.getElementById('fontColor').value.replace('#', '');
  
  let params = [];
  if (text) {
    params.push(`fontSize=${fontSize}`);
    if (fontColor !== 'ffffff') {
      params.push(`fontColor=${fontColor}`);
    }
  }
  
  if (params.length > 0) {
    url += '?' + params.join('&');
  }
  
  return url;
}

function gerarGato() {
  catDisplay.innerHTML = `<div class="loading">🐱 Buscando um gato fofo...</div>`;
  
  const url = getBaseUrl();
  
  catDisplay.innerHTML = `
    <img src="${url}" alt="Gato fofo" 
         style="max-width:100%; max-height:480px; border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,0.3);">
  `;

  adicionarAoHistorico(url);
}

function adicionarAoHistorico(url) {
  history.unshift(url);
  if (history.length > 15) history.pop();

  historyContainer.innerHTML = '';
  
  history.forEach((url) => {
    const img = document.createElement('img');
    img.src = url;
    img.className = 'thumb';
    img.title = 'Clique para ver novamente';
    img.onclick = () => {
      catDisplay.innerHTML = `<img src="${url}" style="max-width:100%; max-height:480px; border-radius:12px;">`;
    };
    historyContainer.appendChild(img);
  });
}

// Atualiza o valor do slider em tempo real
document.getElementById('fontSize').addEventListener('input', function() {
  document.getElementById('fontSizeValue').textContent = this.value;
});

// Gerar gato ao carregar a página
window.onload = () => {
  gerarGato();
};

// Gerar gato ao pressionar Enter
document.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') gerarGato();
});