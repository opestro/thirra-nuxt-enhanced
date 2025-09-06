<!--
  Chat Message Component
  
  Displays individual chat messages with proper styling for user and assistant.
  Supports markdown rendering and streaming indicators.
-->

<template>
  <div class="chat" :class="chatClass">
    <!-- Avatar -->
    <div class="chat-image avatar">
      <div class="rounded-full" :class="avatarClass">
        <div class="w-10 h-10  flex items-center justify-center" > 
            <Icon 
            :name="message.role === 'user' ? 'heroicons:user' : 'heroicons:sparkles'" 
            class="text-xl "
            
          />
        </div>
        
      </div>
    </div>
    
    <!-- Message Bubble -->
    <div class="chat-bubble" :class="bubbleClass">
      <!-- Render markdown for assistant messages -->
      <div 
        v-if="message.role === 'assistant'"
        v-html="renderedContent" 
        class="prose prose-sm max-w-none prose-headings:mt-2 prose-headings:mb-2 prose-p:my-1"
      ></div>
      
      <!-- Plain text for user messages -->
      <div v-else class="whitespace-pre-wrap">
        {{ message.content }}
      </div>
      
      <!-- Streaming indicator -->
      <div v-if="isStreaming && !message.content" class="flex items-center gap-2">
        <span class="loading loading-dots loading-xs"></span>
        <span class="text-xs opacity-70">Thinking...</span>
      </div>
    </div>
    
    <!-- Timestamp -->
    <div class="chat-footer opacity-50 text-xs mt-1">
      {{ formatTime(message.timestamp || new Date()) }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMarkdown } from '~/composables/useMarkdown'

// Props
const props = defineProps({
  message: {
    type: Object,
    required: true
  },
  isStreaming: {
    type: Boolean,
    default: false
  }
})

// Use markdown composable
const { renderMarkdown } = useMarkdown()

// Computed properties for styling
const chatClass = computed(() => {
  return props.message.role === 'user' ? 'chat-end' : 'chat-start'
})

const avatarClass = computed(() => {
  return props.message.role === 'user' 
    ? 'bg-primary text-primary-content' 
    : 'bg-secondary text-secondary-content'
})

const iconClass = computed(() => {
  return props.message.role === 'user' 
    ? 'text-primary-content' 
    : 'text-secondary-content'
})

const bubbleClass = computed(() => {
  return props.message.role === 'user' 
    ? 'chat-bubble-primary' 
    : 'chat-bubble-secondary'
})

// Rendered content with markdown
const renderedContent = computed(() => {
  return renderMarkdown(props.message.content)
})

// Format timestamp
const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  })
}
</script>

<style scoped>
/* Custom styles for markdown content in chat bubbles */
.chat-bubble .prose {
  color: inherit;
}

.chat-bubble .prose table {
  font-size: 0.75rem;
  margin: 0.5rem 0;
}

.chat-bubble .prose th {
  background-color: rgba(255, 255, 255, 0.1);
  font-weight: 600;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
}

.chat-bubble .prose td {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
}

.chat-bubble .prose pre {
  font-size: 0.75rem;
  padding: 0.75rem;
  margin: 0.5rem 0;
  background-color: rgba(0, 0, 0, 0.1);
}

.chat-bubble .prose code {
  font-size: 0.75rem;
  padding: 0.125rem 0.25rem;
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: 0.25rem;
}
</style>
