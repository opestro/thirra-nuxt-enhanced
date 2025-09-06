<template>
  <div class="drawer-side">
    <label for="drawer-toggle" class="drawer-overlay"></label>
    
    <!-- Sidebar Content -->
    <aside class="bg-base-200 min-h-full w-80 p-4">
      <!-- Logo/Brand -->
      <div class="flex items-center gap-3 px-4 py-6 border-b border-base-300">
        <div class="avatar placeholder">
          <div>
            
          <div class=" text-primary rounded-full w-8 h-8 flex items-center justify-center">
            <Icon name="heroicons:sparkles" class="text-2xl bg-primary-content rounded-full" />
          </div>
          
        </div>
        </div>
        <div>
          <h1 class="text-lg font-semibold">ChatSearch</h1>
          <p class="text-sm text-base-content/60">AI-Powered Assistant</p>
        </div>
      </div>

      <!-- Navigation Menu -->
      <nav class="mt-6">
        <ul class="menu menu-lg w-full">
          <!-- Home -->
          <li>
            <a 
              @click="navigateToHome"
              :class="{ 'active': currentRoute === 'home' }"
              class="flex items-center gap-3"
            >
              <Icon name="heroicons:home" class="w-5 h-5" />
              Home
            </a>
          </li>

          <!-- Chat History -->
          <li>
            <a 
              @click="navigateToHistory"
              :class="{ 'active': currentRoute === 'history' }"
              class="flex items-center gap-3"
            >
              <Icon name="heroicons:chat-bubble-left-right" class="w-5 h-5" />
              Chat History
            </a>
          </li>

          <!-- Templates -->
          <li>
            <a 
              @click="navigateToTemplates"
              :class="{ 'active': currentRoute === 'templates' }"
              class="flex items-center gap-3"
            >
              <Icon name="heroicons:document-duplicate" class="w-5 h-5" />
              Templates
            </a>
          </li>

          <!-- Settings -->
          <li>
            <a 
              @click="navigateToSettings"
              :class="{ 'active': currentRoute === 'settings' }"
              class="flex items-center gap-3"
            >
              <Icon name="heroicons:cog-6-tooth" class="w-5 h-5" />
              Settings
            </a>
          </li>
        </ul>
      </nav>

      <!-- Recent Chats Section -->
      <div class="mt-8">
        <div class="px-4 mb-4 flex items-center justify-between">
          <h3 class="text-sm font-medium text-base-content/60 uppercase tracking-wide">Recent</h3>
          <button 
            @click="clearRecentChats" 
            class="btn btn-ghost btn-xs"
            title="Clear recent chats"
          >
            Clear
          </button>
        </div>
        
        <ul class=" menu-sm ">
          <li v-for="chat in recentChats" :key="chat.id">
            <a 
              @click="openChat(chat)"
              class="flex items-center gap-3 py-2"
              :title="chat.title"
            >
              <Icon name="heroicons:chat-bubble-oval-left" class="w-4 h-4 opacity-60" />
              <span class="truncate flex-1">{{ chat.title }}</span>
              <span class="text-xs opacity-50">{{ formatTime(chat.timestamp) }}</span>
            </a>
          </li>
        </ul>

        <!-- Empty State -->
        <div v-if="recentChats.length === 0" class="px-4 py-8 text-center">
          <Icon name="heroicons:chat-bubble-oval-left" class="w-8 h-8 mx-auto opacity-30 mb-2" />
          <p class="text-sm text-base-content/50">No recent chats</p>
        </div>
      </div>

      <!-- Popular Searches Section -->
      <div class="mt-8">
        <div class="px-4 mb-4">
          <h3 class="text-sm font-medium text-base-content/60 uppercase tracking-wide">Popular Searches</h3>
        </div>
        
        <ul class="menu-sm w-full">
          <li v-for="search in popularSearches" :key="search.id">
            <a 
              @click="usePopularSearch(search.query)"
              class="flex items-center gap-3 py-2"
            >
              <Icon name="heroicons:magnifying-glass" class="w-4 h-4 opacity-60" />
              <span class="truncate flex-1">{{ search.query }}</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Upgrade Section (like in the image) -->
      <div class="mt-auto pt-8">
        <div class="card bg-primary/10 border border-primary/20">
          <div class="card-body p-4">
            <h4 class="card-title text-sm">Upgrade to Premium</h4>
            <ul class="text-xs space-y-1 text-base-content/70">
              <li class="flex items-center gap-2">
                <Icon name="heroicons:check" class="w-3 h-3 text-success" />
                Extended Usage Limits
              </li>
              <li class="flex items-center gap-2">
                <Icon name="heroicons:check" class="w-3 h-3 text-success" />
                Priority Access
              </li>
              <li class="flex items-center gap-2">
                <Icon name="heroicons:check" class="w-3 h-3 text-success" />
                Enhanced Capabilities
              </li>
              <li class="flex items-center gap-2">
                <Icon name="heroicons:check" class="w-3 h-3 text-success" />
                Faster Response Time
              </li>
            </ul>
            <div class="card-actions mt-3">
              <button class="btn btn-primary btn-sm w-full">Upgrade</button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Props
defineProps({
  currentRoute: {
    type: String,
    default: 'home'
  }
})

// Emits
const emit = defineEmits(['navigate', 'openChat', 'useSearch'])

// Sample data for recent chats
const recentChats = ref([
  {
    id: 1,
    title: "What's the pipeline for CXCR4?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
  },
  {
    id: 2,
    title: "CXCR4-Targeted Therapeutics Pipeline Analysis",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    id: 3,
    title: "Have adverse drug events been reported for modulating PROKR1?",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
  }
])

// Popular searches (like in the image)
const popularSearches = ref([
  { id: 1, query: "What's the pipeline for CXCR4?" },
  { id: 2, query: "CXCR4-Targeted Therapeutics Pipeline Analysis" },
  { id: 3, query: "Have adverse drug events been reported for modulating PROKR1?" }
])

// Navigation methods
const navigateToHome = () => emit('navigate', 'home')
const navigateToHistory = () => emit('navigate', 'history')
const navigateToTemplates = () => emit('navigate', 'templates')
const navigateToSettings = () => emit('navigate', 'settings')

// Chat methods
const openChat = (chat) => emit('openChat', chat)
const usePopularSearch = (query) => emit('useSearch', query)

// Clear recent chats
const clearRecentChats = () => {
  recentChats.value = []
}

// Format timestamp
const formatTime = (timestamp) => {
  const now = new Date()
  const diff = now - timestamp
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days > 0) return `${days}d`
  if (hours > 0) return `${hours}h`
  return 'now'
}
</script>
