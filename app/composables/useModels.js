/**
 * AI Models Composable
 * 
 * This composable handles AI model management:
 * - Loading available models from API
 * - Managing selected model
 * - Providing fallback models if API fails
 * 
 * Usage:
 * const { availableModels, selectedModel, loadModels, isLoadingModels } = useModels()
 */

import { ref } from 'vue'

export const useModels = () => {
  // State for models
  const availableModels = ref([])
  const selectedModel = ref('gpt-4o-mini') // Default model
  const isLoadingModels = ref(false)

  // Fallback models if API fails
  const fallbackModels = [
    {
      id: 'gpt-4o-mini',
      name: 'GPT-4o Mini',
      provider: 'OpenAI',
      description: 'Fast and efficient model for general tasks'
    },
    {
      id: 'gemini-2.0-flash-exp',
      name: 'Gemini 2.0 Flash',
      provider: 'Google',
      description: 'Google\'s latest multimodal model'
    }
  ]

  /**
   * Load available models from the API
   * Falls back to hardcoded models if API fails
   */
  const loadModels = async () => {
    try {
      isLoadingModels.value = true
      
      // Fetch models from API
      const response = await $fetch('/api/models')
      
      // Set models and default selection
      availableModels.value = response.models
      selectedModel.value = response.default
      
    } catch (error) {
      console.error('Failed to load models:', error)
      
      // Use fallback models if API fails
      availableModels.value = fallbackModels
      selectedModel.value = fallbackModels[0].id
      
    } finally {
      isLoadingModels.value = false
    }
  }

  /**
   * Change the selected model
   * 
   * @param {string} modelId - The ID of the model to select
   */
  const selectModel = (modelId) => {
    const model = availableModels.value.find(m => m.id === modelId)
    if (model) {
      selectedModel.value = modelId
    } else {
      console.warn(`Model ${modelId} not found in available models`)
    }
  }

  /**
   * Get information about the currently selected model
   * 
   * @returns {Object|null} Model information object
   */
  const getCurrentModel = () => {
    return availableModels.value.find(m => m.id === selectedModel.value) || null
  }

  // Return the composable functions and state
  return {
    availableModels,
    selectedModel,
    isLoadingModels,
    loadModels,
    selectModel,
    getCurrentModel
  }
}
