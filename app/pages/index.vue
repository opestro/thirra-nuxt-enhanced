<template>
  <div class="min-h-screen bg-white">
    <!-- Search Mode -->
    <div v-if="!chatMode" class="flex flex-col items-center justify-center min-h-screen px-4">
      <!-- Logo/Title -->
      <div class="mb-8 text-center">
        <h1 class="text-4xl font-light text-gray-800 mb-2">ChatSearch</h1>
        <p class="text-gray-600 text-sm">Ask me anything</p>
      </div>
      
      <!-- Search Input -->
      <div class="w-full max-w-2xl relative">
        <div class="relative">
          <Icon name="heroicons:magnifying-glass" class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            v-model="searchQuery"
            @keyup.enter="handleStartChat"
            type="text"
            placeholder="Search or ask a question..."
            class="w-full pl-12 pr-12 py-4 text-lg border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-all duration-300 search-input"
          />
          <button
            @click="handleStartChat"
            :disabled="!searchQuery.trim()"
            class="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-2 py-1 rounded-full transition-colors"
          >
            <Icon name="heroicons:arrow-right" class="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <!-- Suggested Questions -->
      <div class="mt-8 flex flex-wrap gap-3 justify-center max-w-2xl">
        <button
          v-for="suggestion in suggestions"
          :key="suggestion"
          @click="selectSuggestion(suggestion)"
          class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm transition-all duration-200 suggestion-btn"
        >
          {{ suggestion }}
        </button>
      </div>
    </div>

    <!-- Chat Mode -->
    <div v-else class="flex flex-col h-screen">
      <!-- Header -->
      <header class="border-b border-gray-200 bg-white px-4 py-3">
        <div class="flex items-center justify-between max-w-4xl mx-auto">
          <div class="flex items-center space-x-3">
            <button
              @click="resetToSearch"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Icon name="heroicons:arrow-left" class="w-5 h-5" />
            </button>
            <h1 class="text-lg font-medium text-gray-800">ChatSearch</h1>
            
            <!-- Model Selector -->
            <div class="flex items-center space-x-2 ml-4">
              <span class="text-sm text-gray-600">Model:</span>
              <select
                v-model="selectedModel"
                class="text-sm border border-gray-200 rounded-lg px-2 py-1 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option v-for="model in availableModels" :key="model.id" :value="model.id">
                  {{ model.name }}
                </option>
              </select>
            </div>
          </div>
          <button
            @click="clearChat"
            class="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Clear chat
          </button>
        </div>
      </header>

      <!-- Messages Container -->
      <div class="flex-1 overflow-y-auto bg-gray-50 chat-scroll">
        <div class="max-w-4xl mx-auto px-4 py-6">
          <div v-for="(message, index) in messages" :key="index" class="mb-6">
            <!-- User Message -->
            <div v-if="message.role === 'user'" class="flex justify-end">
              <div class="bg-blue-600 text-white px-4 py-3 rounded-2xl rounded-br-md max-w-xs md:max-w-md lg:max-w-lg">
                {{ message.content }}
              </div>
            </div>
            
            <!-- Assistant Message -->
            <div v-else class="flex justify-start">
              <div class="flex space-x-3">
                <div class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="heroicons:sparkles" class="w-4 h-4 text-gray-600" />
                </div>
                <div class="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm max-w-xs md:max-w-2xl lg:max-w-4xl">
                  <div 
                    v-html="renderMarkdown(message.content)" 
                    class="prose prose-sm max-w-none prose-headings:mt-2 prose-headings:mb-2 prose-p:my-1 prose-table:text-xs prose-th:px-2 prose-th:py-1 prose-td:px-2 prose-td:py-1"
                  ></div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Typing Indicator -->
          <div v-if="isTyping" class="flex justify-start">
            <div class="flex space-x-3">
              <div class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <Icon name="heroicons:sparkles" class="w-4 h-4 text-gray-600" />
              </div>
              <div class="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                <div class="flex space-x-1">
                  <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                  <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Input Area -->
      <div class="border-t border-gray-200 bg-white px-4 py-4">
        <div class="max-w-4xl mx-auto">
          <div class="relative">
            <input
              v-model="currentMessage"
              @keyup.enter="handleSendMessage"
              type="text"
              placeholder="Type your message..."
              class="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <button
              @click="handleSendMessage"
              :disabled="!currentMessage.trim()"
              class="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white p-2 rounded-full transition-colors"
            >
              <Icon name="heroicons:arrow-up" class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Import our composables
import { useAI } from '~/composables/useAI'
import { useModels } from '~/composables/useModels'
import { useMarkdown } from '~/composables/useMarkdown'
import { useChat } from '~/composables/useChat'

// Use composables
const { sendToAI, isTyping } = useAI()
const { availableModels, selectedModel, loadModels, isLoadingModels } = useModels()
const { renderMarkdown } = useMarkdown()
const { 
  messages, 
  chatMode, 
  addMessage, 
  appendToLastMessage, 
  clearChat, 
  startChat, 
  resetToSearch, 
  scrollToBottom 
} = useChat()

// Component state
const searchQuery = ref('')
const currentMessage = ref('')

// Suggestions for the search page
const suggestions = ref([
  "What is artificial intelligence?",
  "How to learn programming?",
  "Explain quantum computing",
  "Best practices for web development",
  "What is machine learning?"
])

// Initialize the app
onMounted(async () => {
  await loadModels()
})

// Methods
const handleStartChat = async () => {
  if (!searchQuery.value.trim()) return
  
  // Start chat with initial message
  startChat(searchQuery.value.trim())
  
  // Get AI response
  await handleSendToAI()
  
  // Clear search input
  searchQuery.value = ''
}

const selectSuggestion = (suggestion) => {
  searchQuery.value = suggestion
  handleStartChat()
}

const handleSendMessage = async () => {
  if (!currentMessage.value.trim()) return
  
  // Add user message
  addMessage('user', currentMessage.value.trim())
  
  // Clear input
  currentMessage.value = ''
  
  // Get AI response
  await handleSendToAI()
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