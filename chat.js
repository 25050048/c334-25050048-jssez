import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat@1.46.5/dist/chat.bundle.es.js';

createChat({
  webhookUrl: 'https://agenticflows.tokencraze.org/webhook/3f84607f-da4a-4142-8a1c-7fefb0eb663f/chat',
  mode: 'window',
  loadPreviousSession: false,
  initialMessages: [
    'How can I help with your JS-SEZ plan?',
    'Ask me about a zone or the SETUP framework.'
  ],
  i18n: {
    en: {
      title: 'JS-SEZ advisor',
      subtitle: '',
      footer: '',
      getStarted: 'Start a conversation',
      inputPlaceholder: 'Ask a JS-SEZ question',
      closeButtonTooltip: 'Close chat'
    }
  }
});

const openChatButton = document.querySelector('#open-chat');

openChatButton?.addEventListener('click', () => {
  const chatToggle = document.querySelector(
    '[data-chat-toggle], [aria-label*="chat" i], .n8n-chat button, #n8n-chat button'
  );
  chatToggle?.click();
});
