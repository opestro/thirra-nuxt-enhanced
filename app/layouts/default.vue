<template>
  <div class="drawer lg:drawer-open min-h-screen" data-theme="BlueSky">
    <!-- Drawer toggle for mobile -->
    <input id="drawer-toggle" type="checkbox" class="drawer-toggle" />
    
    <!-- Main content area -->
    <div class="drawer-content flex flex-col">
      <!-- Page content -->
      <main class="flex-1">
        <NuxtPage />
      </main>
    </div>
    
    <!-- Sidebar -->
    <AppSidebar 
      :current-route="currentRoute"
      @navigate="handleNavigation"
      @open-chat="handleOpenChat"
      @use-search="handleUseSearch"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppSidebar from '~/components/AppSidebar.vue'

// Current route state
const currentRoute = ref('home')

// Handle navigation
const handleNavigation = (route) => {
  currentRoute.value = route
  // Add navigation logic here
  console.log('Navigate to:', route)
}

// Handle opening a chat
const handleOpenChat = (chat) => {
  console.log('Open chat:', chat)
  // Add chat opening logic here
}

// Handle using a search
const handleUseSearch = (query) => {
  console.log('Use search:', query)
  // Add search logic here
}
</script>