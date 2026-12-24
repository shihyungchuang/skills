// 分身引導文字：開始前的提醒、結果頁「做完想一想」與「卡住了」
// 五個工具各有一份相同的 guide.js，改文字時五份要一起改
(function () {
  const START = '這不是心理測驗遊戲，是協助你看到自己的工具。<br>找一段能專心的時間，投入完成。';
  const FIRST = '這個結果像你嗎？哪裡像、哪裡不像？舉一件真實發生過的事。';
  const QUESTIONS = {
    holland: ['前兩碼讓你想起生活中哪一件做得很投入的事？', '有沒有一個相關的職業，你願意找人問問看？'],
    skills: ['前三項裡，哪一項說得出一次實際的經驗？', '哪一項是想要、但還沒有的？第一步可以做什麼？'],
    disc: ['什麼樣的工作場合，會讓你這個風格很自在？', '哪一種情況最容易讓你卡住？'],
    values: ['第一名的價值觀，對你來說是什麼意思？', '如果一份工作滿足不了它，你願意接受嗎？'],
    beliefs: [] // 結果頁已有「Steven 莊老師想問你」
  };
  const tool = location.pathname.split('/').filter(x => x && x !== 'index.html').pop();
  if (!QUESTIONS[tool]) return;

  const style = document.createElement('style');
  style.textContent = `
    .g-start { font-size: 15px; text-align: center; margin: 12px 0; font-weight: 600; }
    .g-think { background: #fff; border: 1px solid #e2e0da; border-radius: 14px; padding: 4px 16px; margin: 18px 0 12px; }
    .g-think summary { cursor: pointer; font-weight: 700; padding: 10px 0; }
    .g-think li { margin: 0 0 10px; line-height: 1.6; }
    .g-think p { font-size: 14px; color: #6b6b6b; }
    .g-stuck { text-align: center; font-size: 15px; margin: 12px 0; }`;
  document.head.appendChild(style);

  function add() {
    const intro = document.querySelector('.intro');
    if (intro && !intro.querySelector('.g-start')) {
      const p = document.createElement('p');
      p.className = 'g-start';
      p.innerHTML = START;
      intro.insertBefore(p, intro.querySelector('button'));
    }
    const notice = [...document.querySelectorAll('.notice')].find(n => n.textContent.includes('解讀'));
    if (notice && !document.querySelector('.g-stuck')) {
      const qs = [FIRST, ...QUESTIONS[tool]];
      notice.insertAdjacentHTML('beforebegin', `
        <details class="g-think">
          <summary>做完想一想</summary>
          <ol>${qs.map(q => `<li>${q}</li>`).join('')}</ol>
          <p>結果是參考，不是答案。覺得對不起來的地方，正是值得聊的地方。</p>
        </details>
        <p class="g-stuck">探索的路上可能會卡住。卡住的時候，<br>可以跟我聯繫，我會提供可能的協助。</p>`);
    }
  }
  new MutationObserver(add).observe(document.body, { childList: true, subtree: true });
  add();
})();
