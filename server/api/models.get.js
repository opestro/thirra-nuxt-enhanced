// Available AI models configuration
const AVAILABLE_MODELS = [
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'OpenAI',
    description: 'Fast and efficient model for general tasks'
  },
  {
    id: 'gemini-2.5-flash-lite',
    name: 'Gemini 2.5 Flash Lite',
    provider: 'Google',
    description: 'Google\'s latest multimodal model'
  }
]

export default defineEventHandler(async (event) => {
  try {
    // Only allow GET requests
    if (event.method !== 'GET') {
      throw createError({
        statusCode: 405,
        statusMessage: 'Method Not Allowed'
      })
    }

    return {
      models: AVAILABLE_MODELS,
      default: 'gpt-4o-mini'
    }

  } catch (error) {
    console.error('Models API Error:', error)
    
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Internal Server Error'
    })
  }
})
