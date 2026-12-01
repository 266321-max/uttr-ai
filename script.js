const form = document.getElementById('chatForm');
const input = document.getElementById('prompt');
const chat = document.getElementById('chat');
const welcome = document.getElementById('welcome');

function addMessage(type, text) {
  welcome.style.display = 'none';

  const row = document.createElement('div');
  row.className = 'message ' + type;

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  row.appendChild(bubble);
  chat.appendChild(row);
}

function sendMessage(text) {
  const value = text.trim();
  if (!value) return;

  addMessage('user', value);
  input.value = '';

  addMessage('assistant',
    'UTTR은 현재 웹사이트 미리보기 버전입니다.\n\n아직 실제 AI 서버가 연결되지 않아 AI 답변을 생성할 수 없습니다. 서버 연결 기능은 추후 업데이트할 예정입니다.'
  );
}

form.addEventListener('submit', function(event) {
  event.preventDefault();
  sendMessage(input.value);
});

document.querySelectorAll('.suggestion').forEach(function(button) {
  button.addEventListener('click', function() {
    sendMessage(button.dataset.prompt);
  });
});

document.getElementById('newChat').addEventListener('click', function() {
  chat.innerHTML = '';
  welcome.style.display = 'block';
});
