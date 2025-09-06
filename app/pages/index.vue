<template>
  <div class="h-screen">
    <ChatArea 
      :title="title"
      :subtitle="subtitle"
      :placeholder="placeholder"
      :chat-mode="chatMode"
      :messages="messages"
      :is-typing="isTyping"
      :selected-model="selectedModel"
      :available-models="availableModels"
      @start-chat="handleStartChat"
      @send-message="handleSendMessage"
      @use-search="handleUseSearch"
      @reset-to-search="resetToSearch"
      @clear-chat="clearChat"
      @model-change="handleModelChange"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ChatArea from '~/components/ChatArea.vue'

// Import our composables
import { useAI } from '~/composables/useAI'
import { useModels } from '~/composables/useModels'
import { useChat } from '~/composables/useChat'

// Use composables
const { sendToAI, isTyping } = useAI()
const { availableModels, selectedModel, loadModels } = useModels()
const { 
  messages, 
  chatMode, 
  addMessage, 
  clearChat, 
  startChat, 
  resetToSearch, 
  scrollToBottom 
} = useChat()

// Page configuration
const title = ref('Secure AI, built for pharma')
const subtitle = ref('Ask questions about drug development, research, and pharmaceutical data')
const placeholder = ref('What does CXCR4 target in drug development?')

// Initialize the app
onMounted(async () => {
  await loadModels()
})

// Event handlers
const handleStartChat = async (query) => {
  // Start chat with initial message
  startChat(query)
  
  // Get AI response
  await handleSendToAI()
}

const handleSendMessage = async (message) => {
  // Add user message
  addMessage('user', message)
  
  // Get AI response
  await handleSendToAI()
}

const handleUseSearch = async (query) => {
  await handleStartChat(query)
}

const handleModelChange = (modelId) => {
  selectedModel.value = modelId
}

// Handle sending messages to AI using the composable
const handleSendToAI = async () => {
  // Add empty assistant message for streaming
  addMessage('assistant', '')
  
  // Send to AI with callbacks
  await sendToAI(
    messages.value,
    selectedModel.value,
    // On message update (streaming)
    (content) => {
      const lastIndex = messages.value.length - 1
      if (lastIndex >= 0) {
        messages.value[lastIndex] = {
          ...messages.value[lastIndex],
          content: content
        }
      }
      scrollToBottom()
    },
    // On complete
    (finalContent) => {
      scrollToBottom()
    },
    // On error
    (errorMessage) => {
      const lastIndex = messages.value.length - 1
      if (lastIndex >= 0) {
        messages.value[lastIndex] = {
          ...messages.value[lastIndex],
          content: errorMessage
        }
      }
      scrollToBottom()
    }
  )
}
</script>