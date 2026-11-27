# Little Laughs — Random Joke Generator

A cheerful, responsive single-page joke generator powered by the [Official Joke API](https://official-joke-api.appspot.com/). It uses plain HTML, CSS, and JavaScript—no framework, backend, API key, or build step required.

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a browser. If your browser restricts network requests from local files, serve the folder over HTTP instead:

   ```bash
   python3 -m http.server 8000
   ```

3. Visit `http://localhost:8000` and click **Make me laugh**.

A working internet connection is required to fetch jokes. The app shows an error message if the API is unavailable and supports copying a joke after it loads.

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then click **Save**.
5. Open the published Pages URL shown in the Pages settings.

## Project files

- `index.html` — accessible page structure and joke display.
- `styles.css` — responsive, cozy visual design.
- `app.js` — API requests, loading/error states, and copy action.

## Privacy and API

The page does not store personal data. When you ask for a joke, your browser requests a random joke directly from `https://official-joke-api.appspot.com/random_joke`. The external API's availability and content are outside this project's control. Google Fonts are loaded from Google Fonts; system serif/sans-serif fallbacks are provided if they are unavailable.
