# Movie Explorer

Movie Explorer is a simple web app that lets you search for movies and view details using the [OMDb API](https://www.omdbapi.com/). Enter a movie title to see a grid of matching films, each with a poster, title, year, and a link to IMDb.

## Features

- Search for movies by title
- Responsive grid layout for movie cards
- Movie posters, titles, and release years displayed
- Direct IMDb links for each movie

## Project Structure

```
my-web-project/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## How to Use

1. **Clone the repository:**
   ```
   git clone https://github.com/your-username/my-web-project.git
   ```
2. **Get a free OMDb API key:**  
   Visit [OMDb API](https://www.omdbapi.com/apikey.aspx) and request a key.

3. **Replace the API key:**  
   In `js/app.js`, replace `'demo'` with your OMDb API key:
   ```js
   const API_KEY = 'your_api_key_here';
   ```

4. **Open `index.html` in your browser.**

## Deployment

You can deploy this app using [GitHub Pages](https://pages.github.com/):

- Push your code to a GitHub repository.
- In your repo settings, enable GitHub Pages for the `main` branch.
- Share the deployed URL!

## Project Spec

- **Tech stack:** HTML, CSS, JavaScript
- **API:** OMDb API for movie data
- **UI:** Responsive, card-based layout
- **Deployment:** GitHub Pages

---

Made with ❤️ using AI tools.