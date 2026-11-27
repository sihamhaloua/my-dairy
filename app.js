const API_URL = 'https://official-joke-api.appspot.com/random_joke';
const jokeType = document.querySelector('#joke-type');
const jokeText = document.querySelector('#joke-text');
const punchline = document.querySelector('#joke-punchline');
const statusText = document.querySelector('#status');
const newJokeButton = document.querySelector('#new-joke');
const buttonLabel = document.querySelector('#button-label');
const copyButton = document.querySelector('#copy-joke');
let currentJoke = null;

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle('error', isError);
}

async function getJoke() {
  newJokeButton.disabled = true;
  copyButton.disabled = true;
  buttonLabel.textContent = 'Finding a joke…';
  setStatus('Searching the joke cupboard…');
  jokeType.textContent = 'One moment';
  jokeText.textContent = 'A fresh giggle is on its way.';
  punchline.hidden = true;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Joke service responded with ${response.status}`);
    const joke = await response.json();
    if (!joke || typeof joke.setup !== 'string' || typeof joke.punchline !== 'string') {
      throw new Error('The joke service returned an unexpected response.');
    }

    currentJoke = joke;
    jokeType.textContent = joke.type ? `${joke.type} joke` : 'A little joke for you';
    jokeText.textContent = joke.setup;
    punchline.textContent = joke.punchline;
    punchline.hidden = false;
    copyButton.disabled = false;
    setStatus('Hope that brought a smile. Want another?');
  } catch (error) {
    currentJoke = null;
    jokeType.textContent = 'The joke cupboard is taking a nap';
    jokeText.textContent = 'Could not fetch a joke right now. Check your connection and try again.';
    punchline.hidden = true;
    setStatus(error.name === 'AbortError' ? 'That took too long — give it another try.' : 'The joke API could not be reached. Please try again.', true);
  } finally {
    window.clearTimeout(timeout);
    newJokeButton.disabled = false;
    buttonLabel.textContent = 'Make me laugh';
  }
}

newJokeButton.addEventListener('click', getJoke);
copyButton.addEventListener('click', async () => {
  if (!currentJoke) return;
  const text = `${currentJoke.setup}\n${currentJoke.punchline}`;
  try {
    await navigator.clipboard.writeText(text);
    setStatus('Joke copied — go make someone smile!');
  } catch {
    setStatus('Could not access the clipboard in this browser.', true);
  }
});
