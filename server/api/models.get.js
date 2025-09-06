// Available AI models configuration
const AVAILABLE_MODELS = [
  {
    id: 'gpt-5-mini',
    name: 'GPT-5',
    provider: 'OpenAI',
    description: 'Fast and efficient model for general tasks'
  },
  {
    id: 'gemini-2.5-flash-lite',
    name: 'Gemini-2.5',
    provider: 'Google',
    description: 'Google\'s latest multimodal model'
  },
  {
    id: 'gpt-5-mini-web',
    name: 'GPT-5 Search',
    provider: 'OpenAI',
    description: 'Fast and efficient model for general tasks'
  },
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
      default: 'gpt-5-mini'
    }

  } catch (error) {
    console.error('Models API Error:', error)
    
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Internal Server Error'
    })
  }
})
