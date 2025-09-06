/**
 * Chat Composable
 * 
 * This composable handles chat UI functionality:
 * - Managing messages array
 * - Chat mode switching
 * - Scrolling to bottom
 * - Message operations
 * 
 * Usage:
 * const { messages, chatMode, addMessage, clearChat, scrollToBottom } = useChat()
 */

import { ref, nextTick } from 'vue'

export const useChat = () => {
  // State for chat
  const messages = ref([])
  const chatMode = ref(false)

  /**
   * Add a new message to the chat
   * 
   * @param {string} role - 'user' or 'assistant'
   * @param {string} content - Message content
   * @returns {Object} The added message object
   */
  const addMessage = (role, content = '') => {
    const message = {
      role,
      content,
      id: Date.now() + Math.random() // Simple unique ID
    }
    
    messages.value.push(message)
    return message
  }

  /**
   * Update the content of the last message
   * Used for streaming responses
   * 
   * @param {string} content - New content to set
   */
  const updateLastMessage = (content) => {
    const lastIndex = messages.value.length - 1
    if (lastIndex >= 0) {
      // Create new message object to trigger reactivity
      const currentMessage = messages.value[lastIndex]
      messages.value[lastIndex] = {
        ...currentMessage,
        content: content
      }
    }
  }

  /**
   * Append content to the last message
   * Used for streaming responses
   * 
   * @param {string} deltaContent - Content to append
   */
  const appendToLastMessage = (deltaContent) => {
    const lastIndex = messages.value.length - 1
    if (lastIndex >= 0) {
      const currentMessage = messages.value[lastIndex]
      messages.value[lastIndex] = {
        ...currentMessage,
        content: currentMessage.content + deltaContent
      }
    }
  }

  /**
   * Clear all messages and reset chat
   */
  const clearChat = () => {
    messages.value = []
  }

  /**
   * Switch to chat mode with initial message
   * 
   * @param {string} initialMessage - The first user message
   */
  const startChat = (initialMessage) => {
    chatMode.value = true
    if (initialMessage) {
      addMessage('user', initialMessage)
    }
  }

  /**
   * Reset to search mode
   */
  const resetToSearch = () => {
    chatMode.value = false
    clearChat()
  }

  /**
   * Scroll the chat container to the bottom
   * Used to keep the latest message visible
   */
  const scrollToBottom = async () => {
    // Wait for DOM updates
    await nextTick()
    
    // Find the chat container and scroll to bottom
    const container = document.querySelector('.chat-scroll')
    if (container) {
      container.scrollTop = container.scrollHeight
    }
  }

  /**
   * Get the last message in the chat
   * 
   * @returns {Object|null} Last message or null if no messages
   */
  const getLastMessage = () => {
    return messages.value.length > 0 
      ? messages.value[messages.value.length - 1] 
      : null
  }

  /**
   * Check if the last message is from assistant
   * 
   * @returns {boolean} True if last message is from assistant
   */
  const isLastMessageFromAssistant = () => {
    const lastMessage = getLastMessage()
    return lastMessage?.role === 'assistant'
  }

  // Return the composable functions and state
  return {
    messages,
    chatMode,
    addMessage,
    updateLastMessage,
    appendToLastMessage,
    clearChat,
    startChat,
    resetToSearch,
    scrollToBottom,
    getLastMessage,
    isLastMessageFromAssistant
  }
}
