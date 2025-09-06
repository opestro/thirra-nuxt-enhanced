

<template>
  <header class="navbar bg-base-100 border-b border-base-300 px-6">
    <div class="navbar-start">
      <!-- Mobile Menu Toggle (visible on mobile only) -->
      <label for="drawer-toggle" class="btn btn-square btn-ghost lg:hidden mr-2">
        <Icon name="heroicons:bars-3" class="w-5 h-5" />
      </label>
      
      <!-- Back Button -->
      <button @click="$emit('back')" class="btn btn-ghost btn-sm">
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
      </button>
      
      <!-- Title -->
      <h1 class="text-lg font-semibold ml-3">ChatSearch</h1>
    </div>

    <div class="navbar-center">
      <!-- Optional: Add breadcrumb or status here -->
    </div>

    <div class="navbar-end">
      <!-- Optional: Add additional actions here -->
    </div>
  </header>
</template>

<script setup>
// Emits
defineEmits(['back'])
</script>
