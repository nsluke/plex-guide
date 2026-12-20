const devices = document.querySelector('.devices');
const choices = devices.querySelectorAll('[data-choice]');
function choose(button) {
  for (const option of choices) option.setAttribute('aria-pressed', String(option === button));
  for (const step of document.querySelectorAll('[data-for]')) {
    step.hidden = step.dataset.for !== button.dataset.choice;
  }
  document.querySelector('#device-news').textContent = button.textContent + ' instructions selected. Steps two and three updated.';
}
for (const button of choices) button.addEventListener('click', () => choose(button));
choose(choices[0]);
devices.hidden = false;

function openAnswer() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.querySelector('summary').focus({preventScroll:true});
    target.scrollIntoView();
  }
}
window.addEventListener('hashchange', openAnswer);
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', () => {
    if (location.hash === link.hash) openAnswer();
  });
}
openAnswer();

const copy = document.querySelector('.copy');
const statusLine = document.querySelector('.copy-status');
const template = 'Hey Luke! Could you add [title] ([year]) to Plex? For TV, I’m looking for [season or episode].';
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(template);
    statusLine.textContent = 'Copied! Paste it into a message to Luke and fill in the brackets.';
  } catch {
    statusLine.textContent = template;
    const range = document.createRange();
    range.selectNodeContents(statusLine);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
});
