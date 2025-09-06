# ChatSearch - AI-Powered Chat Interface

A modern, ChatGPT-like search interface built with Nuxt 3, Tailwind CSS, and OpenRouter AI integration.

## Features

- 🔍 **Google-style Search Interface** - Clean, minimalistic search page
- 💬 **Real-time Chat** - Seamless transition from search to conversation
- 🤖 **Multiple AI Models** - Support for GPT-4o Mini and Gemini 2.0 Flash
- 📱 **Responsive Design** - Works on desktop and mobile
- ⚡ **Streaming Responses** - Real-time AI response streaming
- 🎨 **Modern UI/UX** - Professional design with smooth animations

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Required: Your OpenRouter API key
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Optional: App configuration
OPENROUTER_APP_NAME=ChatSearch
OPENROUTER_APP_URL=http://localhost:3000
```

### 3. Get OpenRouter API Key

1. Visit [OpenRouter.ai](https://openrouter.ai/)
2. Sign up for an account
3. Go to your [API Keys](https://openrouter.ai/keys) page
4. Create a new API key
5. Copy the key to your `.env` file

## Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Available AI Models

- **GPT-4o Mini** (OpenAI) - Fast and efficient for general tasks
- **Gemini 2.0 Flash** (Google) - Latest multimodal model

Users can switch between models using the dropdown in the chat header.

## API Endpoints

- `POST /api/chat` - Send messages to AI models
- `GET /api/models` - Get available AI models

## Technologies Used

- **Frontend**: Nuxt 3, Vue 3, Tailwind CSS
- **AI Integration**: OpenRouter, AI SDK
- **Icons**: Heroicons via Nuxt Icon
- **Streaming**: Server-Sent Events for real-time responses

## Project Structure

```
├── app/
│   ├── pages/
│   │   └── index.vue          # Main chat interface
│   ├── layouts/
│   │   └── default.vue        # App layout
│   └── assets/css/
│       └── main.css          # Custom styles
├── server/api/
│   ├── chat.post.js          # Chat API endpoint
│   └── models.get.js         # Models API endpoint
└── nuxt.config.ts            # Nuxt configuration
```

## Production

Build the application for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENROUTER_API_KEY` | Yes | Your OpenRouter API key |
| `OPENROUTER_APP_NAME` | No | App name for OpenRouter analytics |
| `OPENROUTER_APP_URL` | No | App URL for OpenRouter analytics |

## License

MIT License
