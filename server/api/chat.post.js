import { createOpenRouter } from '@openrouter/ai-sdk-provider'
import { streamText } from 'ai'

// Available models configuration
const AVAILABLE_MODELS = {
  'gpt-5-mini': 'openai/gpt-5-mini',
  'gemini-2.5-flash-lite': 'google/gemini-2.5-flash-lite',
  'gpt-5-mini-web': 'openai/gpt-5-mini:online'
}

export default defineEventHandler(async (event) => {
  try {
    // Only allow POST requests
    if (event.method !== 'POST') {
      throw createError({
        statusCode: 405,
        statusMessage: 'Method Not Allowed'
      })
    }

    // Get request body
    const body = await readBody(event)
    const { messages, model = 'gpt-5-mini' } = body

    // Validate required fields
    if (!messages || !Array.isArray(messages)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Messages array is required'
      })
    }

    // Validate model
    if (!AVAILABLE_MODELS[model]) {
      throw createError({
        statusCode: 400,
        statusMessage: `Invalid model. Available models: ${Object.keys(AVAILABLE_MODELS).join(', ')}`
      })
    }

    // Get runtime config
    const config = useRuntimeConfig()
    
    // Get API key from runtime config
    const apiKey = config.openrouterApiKey
    if (!apiKey) {
      throw createError({
        statusCode: 500,
        statusMessage: 'OpenRouter API key not configured. Please set OPENROUTER_API_KEY environment variable.'
      })
    }

    // Create OpenRouter instance
    const openrouter = createOpenRouter({
      apiKey: apiKey,
      defaultHeaders: {
        'HTTP-Referer': config.openrouterAppUrl,
        'X-Title': config.openrouterAppName
      }
    })

    // Generate streaming response
    const result = streamText({
      model: openrouter.chat(AVAILABLE_MODELS[model]),
      messages: messages,
      temperature: 0.7,
      maxTokens: 1000,
      // Enable faster streaming
    //   streamOptions: {
    //     includeUsage: false
    //   }
    })

    // Set proper headers for Server-Sent Events
    setHeader(event, 'Content-Type', 'text/event-stream')
    setHeader(event, 'Cache-Control', 'no-cache')
    setHeader(event, 'Connection', 'keep-alive')
    setHeader(event, 'Access-Control-Allow-Origin', '*')
    setHeader(event, 'Access-Control-Allow-Headers', 'Content-Type')

    // Return the stream
    return result.toUIMessageStreamResponse()

  } catch (error) {
    console.error('Chat API Error:', error)
    
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Internal Server Error'
    })
  }
})
