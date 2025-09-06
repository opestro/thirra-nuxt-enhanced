/**
 * AI Chat Composable
 * 
 * This composable handles all AI-related functionality:
 * - Sending messages to AI
 * - Streaming responses in real-time
 * - Error handling
 * 
 * Usage:
 * const { sendToAI, isTyping } = useAI()
 */

import { ref, nextTick } from 'vue'

export const useAI = () => {
  // State for typing indicator
  const isTyping = ref(false)

  /**
   * Send messages to AI and handle streaming response
   * 
   * @param {Array} messages - Array of message objects with role and content
   * @param {string} selectedModel - The AI model to use (e.g., 'gpt-4o-mini')
   * @param {Function} onMessageUpdate - Callback function called when message content updates
   * @param {Function} onComplete - Callback function called when streaming is complete
   * @param {Function} onError - Callback function called when an error occurs
   */
  const sendToAI = async (messages, selectedModel, onMessageUpdate, onComplete, onError) => {
    isTyping.value = true

    try {
      // Prepare messages for API (clean format)
      const messagesToSend = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }))

      // Call the chat API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messagesToSend,
          model: selectedModel
        })
      })

      // Check if request was successful
      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`)
      }

      isTyping.value = false

      // Create a reader for the response stream
      const reader = response.body?.getReader()
      if (!reader) {
        throw new Error('No readable stream available')
      }

      const decoder = new TextDecoder()
      let buffer = ''
      let accumulatedContent = ''

      try {
        // Read the stream chunk by chunk
        while (true) {
          const { done, value } = await reader.read()
          
          if (done) break

          // Decode the chunk and add to buffer
          const chunk = decoder.decode(value, { stream: true })
          buffer += chunk

          // Split by lines and process each complete line
          const lines = buffer.split('\n')
          buffer = lines.pop() || '' // Keep incomplete line in buffer

          // Process each complete line
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const jsonStr = line.substring(6).trim()
                if (jsonStr === '[DONE]') return
                if (!jsonStr) continue
                
                const data = JSON.parse(jsonStr)
                
                // Handle text delta messages (streaming content)
                if (data.type === 'text-delta' && data.delta) {
                  accumulatedContent += data.delta
                  
                  // Call the update callback with new content
                  if (onMessageUpdate) {
                    onMessageUpdate(accumulatedContent)
                  }
                  
                  // Allow UI to update
                  await nextTick()
                }
              } catch (e) {
                // Skip malformed JSON lines
                continue
              }
            }
          }
        }

        // Call completion callback
        if (onComplete) {
          onComplete(accumulatedContent)
        }

      } finally {
        // Always release the stream lock
        reader.releaseLock()
      }

    } catch (error) {
      console.error('AI API Error:', error)
      isTyping.value = false
      
      // Call error callback with user-friendly message
      if (onError) {
        onError(`Sorry, I encountered an error: ${error.message}. Please make sure your OpenRouter API key is configured.`)
      }
    }
  }

  // Return the composable functions and state
  return {
    sendToAI,
    isTyping
  }
}
