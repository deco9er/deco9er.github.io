const quotes = [
  ['en', 'Hello, friend.'],
  ['ru', 'Ты существуешь только у меня в голове.'],
  ['en', 'Fuck society.'],
  ['ru', 'Контроль — иллюзия.'],
  ['en', 'I see you now.'],
  ['ru', 'Скажи, что ты тоже это видишь.'],
  ['en', 'It’s happening!'],
  ['ru', 'А у нас правда есть выбор?'],
  ['en', 'I’m hacking the FBI.'],
  ['ru', 'В хаосе есть порядок.'],
  ['en', 'Mind awake. Body asleep.'],
  ['ru', 'Не притворяться больно.'],
  ['en', 'This is my best move.'],
  ['ru', 'Я лучше посмотрю, как ты проиграешь, чем выиграю сам.'],
  ['en', 'Kernel panic.'],
  ['ru', 'Ты не проиграл. У тебя просто вышло время.'],
  ['en', 'It’s an exciting time in the world right now.'],
  ['ru', 'Рим не за один день построили, а сгорел он за день.'],
  ['en', 'We don’t have to talk.'],
  ['ru', 'Когда стало нормой притворяться, что всё в порядке?'],
  ['en', 'Goodbye, friend.'],
  ['ru', 'Это сработает, только если ты тоже меня отпустишь.']
];

const bubble = document.getElementById('say');
let remaining = [];
let previous;
let hideTimer;

function pickQuote() {
  if (!remaining.length) remaining = quotes.slice();
  let index = Math.floor(Math.random() * remaining.length);
  if (remaining[index] === previous) {
    index = (index + 1 + Math.floor(Math.random() * (remaining.length - 1))) % remaining.length;
  }
  [previous] = remaining.splice(index, 1);
  return previous;
}

document.getElementById('pet').addEventListener('click', () => {
  const [language, text] = pickQuote();
  bubble.lang = language;
  bubble.textContent = text;
  bubble.classList.add('show');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => bubble.classList.remove('show'), Math.max(2400, text.length * 95));
});
