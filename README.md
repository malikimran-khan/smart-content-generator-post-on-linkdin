# Smart Content Generator & LinkedIn Poster

## About this project

This repository contains a two-part application that generates professional LinkedIn post copy from a topic prompt and then publishes it automatically to LinkedIn.

- **Frontend**: React + Vite UI for entering a topic, previewing generated content, and sending the post request.
- **Backend**: Express API with OpenAI / LangChain content generation, MongoDB storage, and Puppeteer-based LinkedIn automation.
- **Automation**: The backend logs in to LinkedIn using supplied credentials, opens the post composer, fills content, and publishes.

The goal is to reduce friction between idea generation and publishing on LinkedIn by connecting topic input, AI generation, manual preview, and automated posting.

## Repository structure

- `client/` - React application built with Vite.
- `server/` - Express server and Puppeteer post automation.
  - `config/db.js` - MongoDB connection helper.
  - `controllers/generateController.js` - OpenAI + LangChain content generation.
  - `controllers/postController.js` - Saves post metadata and invokes LinkedIn automation.
  - `models/Post.js` - MongoDB post schema.
  - `puppeteer/linkedinPoster.js` - LinkedIn posting automation.
  - `routes/generate.js` - `/api/generate` endpoint.
  - `routes/post.js` - `/api/post` endpoint.

## Features

- Enter a topic to generate a professional LinkedIn post draft.
- Preview and edit generated post content before publishing.
- Post content directly to LinkedIn using Puppeteer.
- Save post history and status to MongoDB.

## Prerequisites

- Node.js 18+ and npm
- MongoDB connection URI (Atlas or local)
- OpenAI API key
- LinkedIn account credentials
- Chrome/Chromium available for Puppeteer

## Clone the repository

```bash
git clone https://github.com/malikimran-khan/smart-content-generator-post-on-linkdin.git
cd smart-content-generator-post-on-linkdin
```

## Setup

### 1. Install dependencies

Install the backend dependencies:

```bash
cd server
npm install
```

Install the frontend dependencies:

```bash
cd ../client
npm install
```

### 2. Configure environment variables

Create a `.env` file in `server/` with your own settings. Do not commit secrets to source control.

Example `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/<dbname>?retryWrites=true&w=majority
OPENAI_API_KEY=sk-XXXXXX
LINKEDIN_EMAIL=your-linkedin-email@example.com
LINKEDIN_PASSWORD=yourLinkedInPassword
```

Optional client environment override (for custom backend URL):

Create `client/.env` with:

```env
VITE_BACKEND_URL=http://localhost:5000
```

> Note: `client/config.js` defaults to `http://localhost:5000` if `VITE_BACKEND_URL` is not defined.

## Run the app

### Start the backend server

```bash
cd server
npm run dev
```

This starts the Express API and connects to MongoDB.

### Start the frontend app

```bash
cd client
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

## How to use

1. Open the app in your browser.
2. Enter a topic or prompt for your LinkedIn post.
3. Click **Generate post**.
4. Review the generated draft on the preview screen.
5. Edit the text if needed.
6. Click **Post to LinkedIn** to publish through the backend automation.

## API endpoints

- `POST /api/generate` - Accepts `{ topic }` and returns `{ content }`.
- `POST /api/post` - Accepts `{ topic, content }`, attempts to post to LinkedIn, and returns `{ success, status }`.

## Notes and warnings

- The LinkedIn posting feature uses Puppeteer to automate browser actions. A browser window will open during posting.
- LinkedIn may block or require additional verification if it detects automated login. Use a trusted account and avoid excessive automation.
- Keep your `.env` secrets private and do not push them to GitHub.
- If login fails, verify `LINKEDIN_EMAIL` and `LINKEDIN_PASSWORD` and ensure LinkedIn is accessible.
- If the app cannot find the post composer or button, LinkedIn may have changed its UI and the Puppeteer script may need updates.

## Troubleshooting

- If MongoDB connection fails, verify `MONGODB_URI` and network access.
- If content generation fails, verify `OPENAI_API_KEY` and account limits.
- If LinkedIn posting fails, check console output in the backend server for screenshots and error details.

## Customization

- Update `server/controllers/generateController.js` to change prompt style, tone, or AI model settings.
- Update `server/puppeteer/linkedinPoster.js` to adapt to LinkedIn UI changes or to support different posting flows.
- Update `client/src/config.js` if you want a different default backend URL.

## License

This project is provided as-is. Customize it for your own workflow and ensure credentials remain secure.
