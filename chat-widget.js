/**
 * Steven Garcia Quick Answers Widget
 * Static panel with preset questions and fixed answers.
 * No API calls, no keys, no backend. Everything answered here is public website content.
 */
(function() {
  'use strict';

  var ANSWERS = {
    who: "Steven Garcia is a New Car Manager at a high-volume Kia store in San Antonio, TX. He runs 200+ units a month and builds AI systems that handle the admin work: morning reports, CRM cleanup, email triage, and follow-up. He is also a military veteran. Full bio: https://stevengarcia.me/about/",
    operators: "If you run a store, start with the blog. Steven writes up the systems he actually runs at his own store, what works and what does not: https://stevengarcia.me/blog/",
    template: "The morning report template is free. One page, 21 metrics, the same structure Steven uses every morning. Get it here: https://stevengarcia.me/template/",
    investors: "New to investing? Steven invests every paycheck in dividend stocks and posts every payout in public. His free beginner starter guide walks through the first steps he took: https://stevengarcia.me/start/",
    contact: "The best way to reach Steven is LinkedIn: https://www.linkedin.com/in/stevengarcia4/ or by email at coachstevengarcia@gmail.com."
  };

  var QUESTIONS = [
    { label: 'Who is Steven Garcia?', key: 'who' },
    { label: 'I run a dealership. Where do I start?', key: 'operators' },
    { label: 'Get the free morning report template', key: 'template' },
    { label: 'I am new to investing. Where do I start?', key: 'investors' },
    { label: 'How do I reach Steven?', key: 'contact' }
  ];

  var FALLBACK = "I can point you to a few things. Pick one of the questions above, or try the blog (https://stevengarcia.me/blog/), the free template (https://stevengarcia.me/template/), or the free investing guide (https://stevengarcia.me/start/).";

  function answerFor(text) {
    var t = text.toLowerCase();
    if (t.indexOf('template') !== -1 || t.indexOf('morning report') !== -1) return ANSWERS.template;
    if (t.indexOf('invest') !== -1 || t.indexOf('dividend') !== -1 || t.indexOf('stock') !== -1 || t.indexOf('beginner') !== -1 || t.indexOf('guide') !== -1) return ANSWERS.investors;
    if (t.indexOf('contact') !== -1 || t.indexOf('reach') !== -1 || t.indexOf('email') !== -1 || t.indexOf('linkedin') !== -1 || t.indexOf('talk') !== -1) return ANSWERS.contact;
    if (t.indexOf('dealer') !== -1 || t.indexOf('store') !== -1 || t.indexOf('blog') !== -1 || t.indexOf('ai') !== -1 || t.indexOf('automat') !== -1 || t.indexOf('crm') !== -1) return ANSWERS.operators;
    if (t.indexOf('who') !== -1 || t.indexOf('steven') !== -1 || t.indexOf('about') !== -1) return ANSWERS.who;
    return FALLBACK;
  }

  let isOpen = false;

  // Inject styles
  const style = document.createElement('style');
  style.textContent = `
    #sg-chat-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: #C0392B;
      border: none;
      cursor: pointer;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(192,57,43,0.4);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    #sg-chat-btn:hover {
      transform: scale(1.08);
      box-shadow: 0 6px 24px rgba(192,57,43,0.5);
    }
    #sg-chat-btn svg {
      width: 26px;
      height: 26px;
      fill: #FFFFFF;
    }

    #sg-chat-window {
      position: fixed;
      bottom: 92px;
      right: 24px;
      width: 380px;
      max-width: calc(100vw - 32px);
      height: 520px;
      max-height: calc(100vh - 120px);
      background: #0A0A0A;
      border: 1px solid #1F1F1F;
      border-radius: 16px;
      z-index: 99999;
      display: none;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 12px 48px rgba(0,0,0,0.6);
      font-family: 'DM Sans', -apple-system, sans-serif;
    }
    #sg-chat-window.open {
      display: flex;
    }

    #sg-chat-header {
      padding: 16px 20px;
      border-bottom: 1px solid #1F1F1F;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }
    #sg-chat-header h3 {
      color: #FFFFFF;
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 600;
      font-size: 16px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin: 0;
    }
    #sg-chat-header span {
      color: #666;
      font-size: 11px;
      font-weight: 400;
    }
    #sg-chat-close {
      background: none;
      border: none;
      color: #666;
      font-size: 20px;
      cursor: pointer;
      padding: 4px 8px;
      line-height: 1;
      transition: color 0.15s;
    }
    #sg-chat-close:hover { color: #FFFFFF; }

    #sg-chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    #sg-chat-messages::-webkit-scrollbar { width: 4px; }
    #sg-chat-messages::-webkit-scrollbar-track { background: transparent; }
    #sg-chat-messages::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

    .sg-msg {
      max-width: 85%;
      padding: 10px 14px;
      border-radius: 12px;
      font-size: 14px;
      line-height: 1.5;
      color: #FFFFFF;
      word-wrap: break-word;
    }
    .sg-msg.bot {
      align-self: flex-start;
      background: #1A1A1A;
      border: 1px solid #2A2A2A;
      border-top-left-radius: 4px;
    }
    .sg-msg.user {
      align-self: flex-end;
      background: #C0392B;
      border-top-right-radius: 4px;
    }

    .sg-msg a {
      color: #E74C3C;
      text-decoration: underline;
    }

    .sg-chips {
      align-self: flex-start;
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-width: 90%;
    }
    .sg-chip {
      background: transparent;
      border: 1px solid #C0392B;
      color: #FFFFFF;
      border-radius: 999px;
      padding: 8px 14px;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      text-align: left;
      cursor: pointer;
      transition: background 0.15s;
    }
    .sg-chip:hover { background: rgba(192,57,43,0.18); }

    #sg-chat-input-area {
      padding: 12px 16px;
      border-top: 1px solid #1F1F1F;
      display: flex;
      gap: 8px;
      flex-shrink: 0;
    }
    #sg-chat-input {
      flex: 1;
      background: #111;
      border: 1px solid #2A2A2A;
      border-radius: 8px;
      padding: 10px 14px;
      color: #FFFFFF;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      outline: none;
      transition: border-color 0.15s;
    }
    #sg-chat-input::placeholder { color: #555; }
    #sg-chat-input:focus { border-color: #C0392B; }

    #sg-chat-send {
      background: #C0392B;
      border: none;
      border-radius: 8px;
      padding: 10px 16px;
      color: #FFFFFF;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      font-weight: 500;
      transition: background 0.15s;
      flex-shrink: 0;
    }
    #sg-chat-send:hover { background: #E74C3C; }

    .sg-chat-hidden { display: none !important; }

    /* Mobile overlay - wraps the chat window to prevent iOS scroll issues */
    #sg-chat-overlay {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 999999;
      background: #0A0A0A;
    }
    #sg-chat-overlay.open {
      display: flex;
      flex-direction: column;
    }
    #sg-chat-overlay #sg-chat-header-m {
      padding: 12px 16px;
      padding-top: 54px;
      border-bottom: 1px solid #1F1F1F;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
      background: #0A0A0A;
    }
    #sg-chat-overlay #sg-chat-header-m h3 {
      color: #FFFFFF;
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 600;
      font-size: 16px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin: 0;
    }
    #sg-chat-overlay #sg-chat-header-m span {
      color: #666;
      font-size: 11px;
    }
    #sg-chat-overlay .sg-close-m {
      background: none;
      border: none;
      color: #FFFFFF;
      font-size: 32px;
      cursor: pointer;
      padding: 8px 16px;
      min-width: 48px;
      min-height: 48px;
      line-height: 1;
    }
    #sg-chat-overlay #sg-chat-messages-m {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      -webkit-overflow-scrolling: touch;
    }
    #sg-chat-overlay .sg-msg {
      max-width: 85%;
      padding: 10px 14px;
      border-radius: 12px;
      font-size: 14px;
      line-height: 1.5;
      color: #FFFFFF;
      word-wrap: break-word;
    }
    #sg-chat-overlay .sg-msg.bot {
      align-self: flex-start;
      background: #1A1A1A;
      border: 1px solid #2A2A2A;
      border-top-left-radius: 4px;
    }
    #sg-chat-overlay .sg-msg.user {
      align-self: flex-end;
      background: #C0392B;
      border-top-right-radius: 4px;
    }
    #sg-chat-overlay .sg-msg a {
      color: #E74C3C;
      text-decoration: underline;
    }
    #sg-chat-overlay #sg-chat-input-area-m {
      padding: 12px 16px;
      padding-bottom: 20px;
      border-top: 1px solid #1F1F1F;
      display: flex;
      gap: 8px;
      flex-shrink: 0;
      background: #0A0A0A;
    }
    #sg-chat-overlay #sg-chat-input-m {
      flex: 1;
      background: #111;
      border: 1px solid #2A2A2A;
      border-radius: 8px;
      padding: 10px 14px;
      color: #FFFFFF;
      font-family: 'DM Sans', sans-serif;
      font-size: 16px;
      outline: none;
      -webkit-appearance: none;
    }
    #sg-chat-overlay #sg-chat-input-m::placeholder { color: #555; }
    #sg-chat-overlay #sg-chat-input-m:focus { border-color: #C0392B; }
    #sg-chat-overlay #sg-chat-send-m {
      background: #C0392B;
      border: none;
      border-radius: 8px;
      padding: 10px 16px;
      color: #FFFFFF;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      font-weight: 500;
      flex-shrink: 0;
    }

    @media (max-width: 600px) {
      #sg-chat-btn { bottom: 20px; right: 20px; width: 50px; height: 50px; }
      #sg-chat-btn svg { width: 22px; height: 22px; }
    }
  `;
  document.head.appendChild(style);

  // Chat button
  const btn = document.createElement('button');
  btn.id = 'sg-chat-btn';
  btn.setAttribute('aria-label', 'Open quick answers');
  btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/></svg>';
  btn.onclick = toggleChat;
  document.body.appendChild(btn);

  // Chat window
  const win = document.createElement('div');
  win.id = 'sg-chat-window';
  win.innerHTML = `
    <div id="sg-chat-header">
      <div>
        <h3>Quick Answers</h3>
        <span>stevengarcia.me</span>
      </div>
      <button id="sg-chat-close" aria-label="Close chat">&times;</button>
    </div>
    <div id="sg-chat-messages"></div>
    <div id="sg-chat-input-area">
      <input id="sg-chat-input" type="text" placeholder="Type a question..." autocomplete="off" />
      <button id="sg-chat-send">Send</button>
    </div>
  `;
  document.body.appendChild(win);

  // Mobile overlay — completely separate DOM element
  var overlay = document.createElement('div');
  overlay.id = 'sg-chat-overlay';
  overlay.innerHTML = '<div id="sg-chat-header-m"><div><h3>Quick Answers</h3><span>stevengarcia.me</span></div><button class="sg-close-m" aria-label="Close">&times;</button></div><div id="sg-chat-messages-m"></div><div id="sg-chat-input-area-m"><input id="sg-chat-input-m" type="text" placeholder="Type a question..." autocomplete="off" /><button id="sg-chat-send-m">Send</button></div>';
  document.body.appendChild(overlay);

  // Desktop bindings
  document.getElementById('sg-chat-close').onclick = toggleChat;
  document.getElementById('sg-chat-send').onclick = sendMessage;
  document.getElementById('sg-chat-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });

  // Mobile bindings
  overlay.querySelector('.sg-close-m').onclick = toggleChat;
  document.getElementById('sg-chat-send-m').onclick = sendMessage;
  document.getElementById('sg-chat-input-m').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });

  // Preset question chips (event delegation, survives the mobile message sync)
  document.addEventListener('click', function(e) {
    var chip = e.target.closest ? e.target.closest('.sg-chip') : null;
    if (!chip) return;
    var key = chip.getAttribute('data-q');
    var label = chip.textContent;
    addUserMessage(label);
    addBotMessage(ANSWERS[key] || FALLBACK);
  });

  // Welcome message and preset questions
  addBotMessage("Hey. Most people land here for one of two things: the systems Steven runs at his store, or the dividend investing he posts about. Pick a question and I will point you the right way.");
  addChips();

  function isMobile() { return window.innerWidth <= 600; }

  function toggleChat() {
    isOpen = !isOpen;
    if (isMobile()) {
      overlay.classList.toggle('open', isOpen);
      btn.classList.toggle('sg-chat-hidden', isOpen);
      if (isOpen) {
        syncMessages();
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
      } else {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
      }
    } else {
      win.classList.toggle('open', isOpen);
      if (isOpen) {
        document.getElementById('sg-chat-input').focus();
      }
    }
  }

  function syncMessages() {
    var src = document.getElementById('sg-chat-messages');
    var dst = document.getElementById('sg-chat-messages-m');
    dst.innerHTML = src.innerHTML;
    dst.scrollTop = dst.scrollHeight;
  }

  function getMessageContainers() {
    var containers = [document.getElementById('sg-chat-messages')];
    var mc = document.getElementById('sg-chat-messages-m');
    if (mc) containers.push(mc);
    return containers;
  }

  function addBotMessage(text) {
    getMessageContainers().forEach(function(messages) {
      var div = document.createElement('div');
      div.className = 'sg-msg bot';
      div.textContent = text;
      div.innerHTML = div.textContent.replace(
        /(https?:\/\/[^\s<]+|stevengarcia\.me[^\s<]*)/g,
        '<a href="$1" target="_blank" rel="noopener">$1</a>'
      ).replace(
        /href="(?!https?:\/\/)/g,
        'href="https://'
      );
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    });
  }

  function addUserMessage(text) {
    getMessageContainers().forEach(function(messages) {
      var div = document.createElement('div');
      div.className = 'sg-msg user';
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    });
  }

  function addChips() {
    getMessageContainers().forEach(function(messages) {
      var wrap = document.createElement('div');
      wrap.className = 'sg-chips';
      QUESTIONS.forEach(function(q) {
        var b = document.createElement('button');
        b.className = 'sg-chip';
        b.setAttribute('data-q', q.key);
        b.textContent = q.label;
        wrap.appendChild(b);
      });
      messages.appendChild(wrap);
      messages.scrollTop = messages.scrollHeight;
    });
  }

  function sendMessage() {
    var inputId = isMobile() ? 'sg-chat-input-m' : 'sg-chat-input';
    const input = document.getElementById(inputId);
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    addUserMessage(text);
    addBotMessage(answerFor(text));
  }
})();
