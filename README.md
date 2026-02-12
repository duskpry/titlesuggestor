# Title Suggester Web App

A powerful, lightweight web application designed to generate engaging and SEO-friendly titles for your content. whether you are writing a blog post or creating a YouTube video, this tool analyzes your text and provides ranked title suggestions to maximize your reach.

## Features

-   **Smart Analysis**: Extracts key topics and keywords from your improved text.
-   **Ranked Suggestions**: diverse title templates are scored based on engagement potential (e.g., questions, "how-to" guides, lists).
-   **Instant Feedback**: Real-time generation with a clean, responsive UI.
-   **Privacy Focused**: All processing happens locally on the server; no external APIs or data storage.

## Tech Stack

-   **Frontend**: Native HTML5, CSS3, and Vanilla JavaScript. No heavy frameworks.
-   **Backend**: Node.js (Raw HTTP Server) for maximum performance and minimal dependencies.
-   **Architecture**: RESTful API design with a clear separation of concerns.

## Installation

1.  **Clone the repository:**
    ```bash
    git clone git@github.com:duskpry/titlesuggestor.git
    cd titlesuggestor
    ```

2.  **Install dependencies:**
    This project uses standard Node.js modules.
    ```bash
    npm install
    ```

3.  **Start the server:**
    ```bash
    npm start
    ```

4.  **Access the app:**
    Open your browser and navigate to `http://localhost:3000`.

## API Reference

### Generate Titles

**Endpoint**: `POST /api/suggest-titles`

**Request Body**:
```json
{
  "content": "Paste your article or transcript text here (minimum 80 characters)..."
}
```

**Response**:
```json
{
  "suggestions": [
    {
      "title": "The Ultimate Guide to content Creation",
      "score": 8
    },
    ...
  ]
}
```

## Project Structure

-   `server.js`: Core application logic, HTTP server handling, and title generation algorithm.
-   `public/`: Static assets (HTML, CSS, Client-side JS).
    -   `app.js`: Client logic for form handling and state management.
    -   `index.html`: Main application interface.
    -   `style.css`: Styling and responsiveness.

## License

This project is open source and available under the [MIT License](LICENSE).
