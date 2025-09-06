# Composables Documentation

This directory contains reusable Vue 3 composables that organize the application's functionality. Each composable handles a specific aspect of the app and can be easily understood and modified.

## 📁 File Structure

```
composables/
├── useAI.js          # AI chat functionality
├── useModels.js      # Model management
├── useMarkdown.js    # Markdown rendering
├── useChat.js        # Chat UI operations
└── README.md         # This documentation
```

## 🚀 Quick Start

### Using a Composable

```javascript
// In any Vue component
import { useAI } from '~/composables/useAI'

const { sendToAI, isTyping } = useAI()
```

## 📚 Composables Overview

### 🤖 useAI.js
**Purpose:** Handle AI communication and streaming responses

**What it does:**
- Sends messages to OpenRouter API
- Handles real-time streaming responses
- Manages typing indicators
- Handles API errors gracefully

**Key functions:**
- `sendToAI(messages, model, onUpdate, onComplete, onError)` - Send messages to AI
- `isTyping` - Boolean state for showing typing indicator

**Example:**
```javascript
const { sendToAI, isTyping } = useAI()

await sendToAI(
  messages,           // Array of chat messages
  'gpt-4o-mini',     // Model to use
  (content) => {},   // Called when streaming updates
  (final) => {},     // Called when complete
  (error) => {}      // Called on error
)
```

### 🔧 useModels.js
**Purpose:** Manage available AI models

**What it does:**
- Loads available models from API
- Manages selected model
- Provides fallback models if API fails
- Model selection utilities

**Key functions:**
- `loadModels()` - Load models from API
- `selectModel(id)` - Change selected model
- `getCurrentModel()` - Get current model info

**Example:**
```javascript
const { availableModels, selectedModel, loadModels } = useModels()

// Load models on app start
await loadModels()

// Change model
selectedModel.value = 'gemini-2.0-flash-exp'
```

### 📝 useMarkdown.js
**Purpose:** Handle markdown rendering

**What it does:**
- Converts markdown text to HTML
- Configures markdown parser settings
- Provides utilities for markdown detection
- Handles rendering errors gracefully

**Key functions:**
- `renderMarkdown(content)` - Convert markdown to HTML
- `hasMarkdownSyntax(content)` - Check if text has markdown
- `stripMarkdown(content)` - Remove markdown syntax

**Example:**
```javascript
const { renderMarkdown } = useMarkdown()

const html = renderMarkdown('**Bold text** and `code`')
// Returns: <p><strong>Bold text</strong> and <code>code</code></p>
```

### 💬 useChat.js
**Purpose:** Manage chat UI and messages

**What it does:**
- Manages messages array
- Handles chat mode switching
- Provides message operations
- Manages scrolling behavior

**Key functions:**
- `addMessage(role, content)` - Add new message
- `startChat(message)` - Start chat with initial message
- `clearChat()` - Clear all messages
- `scrollToBottom()` - Scroll to latest message

**Example:**
```javascript
const { messages, addMessage, startChat, clearChat } = useChat()

// Start a new chat
startChat('Hello, how are you?')

// Add a response
addMessage('assistant', 'I am doing well, thank you!')

// Clear the chat
clearChat()
```

## 🛠️ How to Modify

### Adding a New Feature

1. **Choose the right composable** - Put AI features in `useAI.js`, UI features in `useChat.js`, etc.

2. **Add your function** - Follow the existing pattern:
```javascript
const myNewFunction = (param1, param2) => {
  // Your logic here
  return result
}

// Don't forget to return it!
return {
  // ... existing functions
  myNewFunction
}
```

3. **Use it in components** - Import and destructure:
```javascript
const { myNewFunction } = useMyComposable()
```

### Creating a New Composable

1. **Create the file** - `app/composables/useMyFeature.js`

2. **Follow the template**:
```javascript
/**
 * My Feature Composable
 * 
 * Description of what this composable does
 */

import { ref } from 'vue'

export const useMyFeature = () => {
  // State
  const myState = ref('')

  // Functions
  const myFunction = () => {
    // Logic here
  }

  // Return everything
  return {
    myState,
    myFunction
  }
}
```

3. **Update this README** - Add documentation for your new composable

## 🐛 Debugging Tips

### Common Issues

1. **Composable not found** - Check import path: `~/composables/useAI`
2. **Function not available** - Make sure it's returned from the composable
3. **State not reactive** - Use `ref()` or `reactive()` for reactive data
4. **Async issues** - Make sure to `await` async functions

### Logging

Each composable has console.error for important errors. You can add temporary console.log for debugging:

```javascript
console.log('Debug:', myVariable)
```

## 🎯 Best Practices

1. **Keep it simple** - One composable per feature area
2. **Document everything** - Add comments explaining what functions do
3. **Handle errors** - Always have try/catch for API calls
4. **Use clear names** - `handleSendMessage` is better than `send`
5. **Return everything** - Make all functions and state available
6. **Test your changes** - Make sure existing functionality still works

## 📞 Need Help?

- Check the Vue 3 Composition API docs: https://vuejs.org/guide/reusability/composables.html
- Look at existing composables for examples
- Test your changes in the browser console
- Ask questions in team chat

Remember: These composables make the code easier to understand and modify. When in doubt, keep it simple and well-documented!
