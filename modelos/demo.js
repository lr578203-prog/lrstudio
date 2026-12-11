/* Barra LR Studio + janela de pedido para os modelos de demonstração */
(function(){
  var WA = (window.LR_CONFIG && window.LR_CONFIG.whatsapp) || '5565999758849';
  var name = document.body.dataset.modelo || 'Modelo';
  function wa(t){ return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  var css = document.createElement('style');
  css.textContent =
    '.lr-bar{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:8px;padding:7px 7px 7px 14px;border-radius:999px;background:rgba(8,8,10,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(212,175,106,.45);box-shadow:0 18px 40px rgba(0,0,0,.45);font:600 13px/1.2 Manrope,system-ui,sans-serif;color:#f3efe6;max-width:calc(100vw - 20px)}' +
    '.lr-bar b{color:#f0d79c;font-weight:800;white-space:nowrap}.lr-bar .lr-n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.lr-bar a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;text-decoration:none;white-space:nowrap;font-weight:800}' +
    '.lr-bar .lr-back{color:#f3efe6;border:1px solid rgba(243,239,230,.2)}.lr-bar .lr-go{background:#d4af6a;color:#130e04}' +
    '@media(max-width:560px){.lr-bar .lr-n{display:none}.lr-bar{padding-left:7px}}' +
    '.lr-sheet{position:fixed;inset:0;z-index:10000;display:grid;place-items:end center;background:rgba(0,0,0,.55)}.lr-sheet[hidden]{display:none}' +
    '.lr-card{width:min(520px,100%);max-height:92vh;overflow:auto;background:#0b141a;color:#e9edef;border-radius:22px 22px 0 0;padding:22px 20px calc(22px + env(safe-area-inset-bottom,0px));font:15px/1.5 Manrope,system-ui,sans-serif}' +
    '@media(min-width:700px){.lr-sheet{place-items:center}.lr-card{border-radius:22px}}' +
    '.lr-card h3{margin:0 0 4px;font-size:19px}.lr-card p{margin:0 0 14px;color:#9fb0b9;font-size:14px}' +
    '.lr-bub{background:#005c4b;border-radius:12px 12px 2px 12px;padding:12px 14px;white-space:pre-line;font-size:14px;margin-bottom:16px}' +
    '.lr-card .row{display:grid;gap:10px}.lr-card a,.lr-card button{min-height:48px;border-radius:999px;border:0;font:800 14px Manrope,system-ui,sans-serif;cursor:pointer;text-decoration:none;display:grid;place-items:center}' +
    '.lr-card .ok{background:#25d366;color:#04210f}.lr-card .x{background:transparent;color:#e9edef;border:1px solid rgba(233,237,239,.25)}';
  document.head.appendChild(css);

  var preview = /preview$/.test(location.hash);
  addEventListener('hashchange', function(){ location.reload(); });
  if (preview) css.textContent += 'html{scrollbar-width:none}::-webkit-scrollbar{display:none}';
  var bar = document.createElement('div');
  if (preview) bar.hidden = true;
  bar.className = 'lr-bar';
  bar.innerHTML = '<a class="lr-back" href="../index.html#modelos">← LR Studio</a><span class="lr-n">Modelo <b></b></span><a class="lr-go" target="_blank" rel="noopener">Quero um site assim</a>';
  bar.querySelector('b').textContent = name;
  bar.querySelector('.lr-go').href = wa('Olá, Leonardo! Vi o modelo "' + name + '" no site da LR Studio e quero um parecido para o meu negócio. Podemos conversar sobre o que é mais viável para mim?');
  document.body.appendChild(bar);

  var sheet = document.createElement('div');
  sheet.className = 'lr-sheet'; sheet.hidden = true;
  sheet.innerHTML = '<div class="lr-card" role="dialog" aria-modal="true" aria-labelledby="lrT"><h3 id="lrT"></h3><p>Esta é a mensagem que chegaria pronta no WhatsApp da sua empresa:</p><div class="lr-bub"></div><div class="row"><a class="ok" target="_blank" rel="noopener">Quero esse sistema no meu negócio</a><button class="x" type="button">Continuar testando</button></div></div>';
  document.body.appendChild(sheet);
  sheet.querySelector('.x').onclick = function(){ sheet.hidden = true; };
  sheet.addEventListener('click', function(e){ if (e.target === sheet) sheet.hidden = true; });
  addEventListener('keydown', function(e){ if (e.key === 'Escape') sheet.hidden = true; });

  window.LR = {
    wa: wa,
    brl: function(v){ return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); },
    order: function(title, msg){
      sheet.querySelector('h3').textContent = title;
      sheet.querySelector('.lr-bub').textContent = msg;
      sheet.querySelector('.ok').href = wa('Olá, Leonardo! Testei o modelo "' + name + '" no site da LR Studio e quero esse sistema (pedido direto no WhatsApp) no meu negócio.');
      sheet.hidden = false;
      sheet.querySelector('.x').focus();
    }
  };
})();
