const chatMessagesEl = document.getElementById('chatMessages');
const chatFormEl = document.getElementById('chatForm');
const chatInputEl = document.getElementById('chatInput');

// Simple in-memory history the frontend can send to the backend
const conversationHistory = [];

function appendMessage({ text, from }) {
  const row = document.createElement('div');
  row.className = `message-row ${from === 'me' ? 'me' : 'other'}`;

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = text;

  const meta = document.createElement('span');
  meta.className = 'message-meta';
  const now = new Date();
  meta.textContent = `${from === 'me' ? 'You' : 'Bot'} · ${now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  bubble.appendChild(document.createElement('br'));
  bubble.appendChild(meta);
  row.appendChild(bubble);
  chatMessagesEl.appendChild(row);

  // scroll to bottom
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

async function botReplyLLM(userText) {
  const trimmed = userText.trim();
  if (!trimmed) return;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: trimmed,
        history: conversationHistory,
      }),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    const replyText = data.reply || "I'm having trouble responding right now.";

    conversationHistory.push({ from: 'bot', text: replyText });
    appendMessage({ text: replyText, from: 'bot' });
  } catch (err) {
    appendMessage({
      text: 'Error contacting chat backend. Check the server and try again.',
      from: 'bot',
    });
    console.error(err);
  }
}

// Seed with a welcome message
const welcomeText =
  'Welcome! I am an LLM-backed bot. Type a message below and I will reply.';
conversationHistory.push({ from: 'bot', text: welcomeText });
appendMessage({
  text: welcomeText,
  from: 'bot',
});

chatFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatInputEl.value;
  if (!text.trim()) return;

  conversationHistory.push({ from: 'user', text });
  appendMessage({ text, from: 'me' });
  chatInputEl.value = '';
  botReplyLLM(text);
});



