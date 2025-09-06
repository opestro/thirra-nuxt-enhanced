<!--
  Chat Area Component
  
  Main chat interface with search and conversation modes.
  Clean and simple design using DaisyUI components.
-->

<template>
  <div class="flex flex-col h-full bg-base-100">
    
    <!-- Search Mode -->
    <div v-if="!props.chatMode" class="flex flex-col items-center justify-center flex-1 p-8">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-light text-base-content mb-4">{{ props.title }}</h1>
        <p class="text-base-content/60 text-lg">{{ props.subtitle }}</p>
      </div>
      
      <!-- Search Input -->
      <div class="w-full max-w-2xl">
        <div class="form-control">
          <div class="input-group input-group-lg flex gap-2">
            <input
              v-model="searchQuery"
              @keyup.enter="handleStartChat"
              type="text"
              :placeholder="props.placeholder"
              class="input input-bordered input-lg flex-1 bg-base-100 w-full"
            />
            <button
              @click="handleStartChat"
              :disabled="!searchQuery.trim()"
              class="btn btn-primary btn-lg"
            >
              <Icon name="heroicons:arrow-right" class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      <!-- Suggestions -->
      <div class="mt-8 flex flex-wrap gap-3 justify-center max-w-3xl">
        <button
          v-for="suggestion in suggestions"
          :key="suggestion"
          @click="selectSuggestion(suggestion)"
          class="btn btn-ghost btn-sm"
        >
          {{ suggestion }}
        </button>
      </div>

      <!-- Feature Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 w-full max-w-6xl">
        <div v-for="feature in features" :key="feature.title" class="card bg-base-200 shadow-sm">
          <div class="card-body p-6 text-center">
            <Icon :name="feature.icon" class="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 class="card-title text-base justify-center">{{ feature.title }}</h3>
            <p class="text-sm text-base-content/60 mt-2">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Chat Mode -->
    <div v-else class="flex flex-col h-full">
      <!-- Chat Header -->
      <ChatHeader 
        class="sticky top-0"
        @back="resetToSearch"
      />

      <!-- Messages Area -->
      <div class="flex-1 overflow-y-auto bg-base-200/30" ref="messagesContainer">
        <div class="max-w-4xl mx-auto p-6 space-y-6">
          <ChatMessage
            v-for="(message, index) in props.messages"
            :key="message.id || index"
            :message="message"
            :is-streaming="props.isTyping && index === props.messages.length - 1"
          />
          
          <!-- Typing Indicator -->
          <div v-if="props.isTyping" class="flex justify-start">
            <div class="flex items-center space-x-3">
              <div class="avatar placeholder">
                <div class="bg-primary text-primary-content rounded-full w-8">
                  <Icon name="heroicons:sparkles" class="w-4 h-4" />
                </div>
              </div>
              <div class="bg-base-100 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                <span class="loading loading-dots loading-sm"></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Message Input -->
      <ChatInput 
        class="sticky bottom-0"
        v-model="currentMessage"
        :disabled="props.isTyping"
        :selected-model="props.selectedModel"
        :available-models="props.availableModels"
        @send="handleSendMessage"
        @model-change="updateModel"
        @clear="clearChat"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

// Import components
import ChatHeader from './ChatHeader.vue'
import ChatMessage from './ChatMessage.vue'
import ChatInput from './ChatInput.vue'

// Props
const props = defineProps({
  title: {
    type: String,
    default: 'Secure AI, built for pharma'
  },
  subtitle: {
    type: String,
    default: 'Ask questions about drug development, research, and pharmaceutical data'
  },
  placeholder: {
    type: String,
    default: 'What does CXCR4 target in drug development?'
  },
  chatMode: {
    type: Boolean,
    default: false
  },
  messages: {
    type: Array,
    default: () => []
  },
  isTyping: {
    type: Boolean,
    default: false
  },
  selectedModel: {
    type: String,
    default: 'gpt-4o-mini'
  },
  availableModels: {
    type: Array,
    default: () => [
      { id: 'gpt-5-mini', name: 'GPT5-M' },
      { id: 'gemini-2.5-flash-lite', name: 'Gemini2.5-FL' }
    ]
  }
})

// Emits
const emit = defineEmits(['startChat', 'sendMessage', 'useSearch', 'resetToSearch', 'clearChat', 'modelChange'])

// Reactive data
const searchQuery = ref('')
const currentMessage = ref('')
const messagesContainer = ref(null)

// Suggestions for search
const suggestions = ref([
  "What's the pipeline for CXCR4?",
  "Drug development process",
  "Clinical trial phases",
  "FDA approval timeline",
  "Biomarker identification"
])

// Feature cards
const features = ref([
  {
    title: 'Disease & Indications',
    description: 'Research disease mechanisms and therapeutic targets',
    icon: 'heroicons:beaker'
  },
  {
    title: 'Target Selection',
    description: 'Identify and validate drug targets with evidence',
    icon: 'heroicons:target'
  },
  {
    title: 'Drug Development',
    description: 'Navigate the drug development pipeline',
    icon: 'heroicons:chart-bar-square'
  },
  {
    title: 'Company News',
    description: 'Stay updated with pharmaceutical industry news',
    icon: 'heroicons:newspaper'
  }
])

// Methods
const handleStartChat = () => {
  if (!searchQuery.value.trim()) return
  
  emit('startChat', searchQuery.value.trim())
  searchQuery.value = ''
}

const selectSuggestion = (suggestion) => {
  searchQuery.value = suggestion
  handleStartChat()
}

const handleSendMessage = () => {
  if (!currentMessage.value.trim()) return
  
  emit('sendMessage', currentMessage.value.trim())
  currentMessage.value = ''
}

const resetToSearch = () => {
  emit('resetToSearch')
}

const clearChat = () => {
  emit('clearChat')
}

const updateModel = (modelId) => {
  emit('modelChange', modelId)
}

// Auto-scroll to bottom when new messages arrive
watch(() => props.messages, async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}, { deep: true })
</script>
