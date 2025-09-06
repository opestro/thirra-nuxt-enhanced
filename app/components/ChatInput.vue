<template>
  <div class="bg-base-100 border-t border-base-300 p-4">
    <div class="max-w-4xl mx-auto">
      
     
       
    

        <!-- Message Input Row -->
        <div class="form-control">
          <div class="flex gap-2">
            <!-- Input with integrated model selector inside -->
            <div class="relative flex-1">
              <input
                :value="modelValue"
                @input="$emit('update:modelValue', $event.target.value)"
                @keyup.enter="handleSend"
                type="text"
                placeholder="Type your message..."
                :disabled="disabled"
                class="w-full pl-4 pr-40 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              
              <!-- Model Selector inside input field (right side) -->
              <div class="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center">
                <div class="border-l border-gray-300 pl-2">
                  <select 
                    :value="selectedModel" 
                    @change="$emit('modelChange', $event.target.value)"
                    class="bg-transparent text-xs text-gray-400 focus:outline-none cursor-pointer"
                    :disabled="disabled"
                  >
                    <option 
                      v-for="model in availableModels" 
                      :key="model.id" 
                      :value="model.id"
                    >
                      {{ model.name }}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            
            <button
              @click="handleSend"
              :disabled="disabled || !modelValue.trim()"
              class="px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
            >
              <Icon name="heroicons:paper-airplane" class="w-4 h-4" />
            </button>
          </div>
        </div>
      
      <!-- Helper text and actions -->
      <div class="flex justify-between items-center mt-2">
        <span class="label-text-alt text-base-content/50">
          Press Enter to send
        </span>
        <button 
          @click="$emit('clear')" 
          class="btn btn-ghost btn-xs"
          title="Clear chat"
        >
          <Icon name="heroicons:trash" class="w-3 h-3" />
          Clear
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// Props
defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  selectedModel: {
    type: String,
    required: true
  },
  availableModels: {
    type: Array,
    required: true
  }
})

// Emits
const emit = defineEmits(['update:modelValue', 'send', 'modelChange', 'clear'])

// Methods
const handleSend = () => {
  emit('send')
}
</script>
