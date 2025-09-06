# Components Documentation

This directory contains reusable Vue components that make up the ChatSearch interface.

## 📁 Component Structure

```
components/
├── AppSidebar.vue     # Navigation sidebar with recent chats
├── ChatArea.vue       # Main chat interface container
├── ChatHeader.vue     # Simple chat header with back button
├── ChatInput.vue      # Message input with model selector
├── ChatMessage.vue    # Individual message display
└── README.md          # This documentation
```

## 🧩 Components Overview

### 🏠 AppSidebar.vue
**Purpose:** Navigation sidebar similar to ChatGPT/pharma apps

**Features:**
- Navigation menu (Home, History, Templates, Settings)
- Recent chat history with timestamps
- Popular searches section
- Upgrade promotion section
- Mobile responsive drawer

**Props:** `currentRoute`
**Events:** `navigate`, `openChat`, `useSearch`

### 💬 ChatArea.vue
**Purpose:** Main container that switches between search and chat modes

**Features:**
- Search mode with suggestions and feature cards
- Chat mode with message display
- Handles mode switching
- Responsive layout

**Props:** `title`, `subtitle`, `placeholder`, `chatMode`, `messages`, `isTyping`, `selectedModel`, `availableModels`
**Events:** `startChat`, `sendMessage`, `useSearch`, `resetToSearch`, `clearChat`, `modelChange`

### 📝 ChatHeader.vue
**Purpose:** Simple header for chat mode

**Features:**
- Back button to return to search
- App title/branding
- Clean, minimal design

**Events:** `back`

### ⌨️ ChatInput.vue
**Purpose:** Message input area with controls

**Features:**
- Text input for messages
- Model selector dropdown
- Clear chat button
- Send button with enter key support
- Helper text

**Props:** `modelValue`, `disabled`, `selectedModel`, `availableModels`
**Events:** `update:modelValue`, `send`, `modelChange`, `clear`

### 💬 ChatMessage.vue
**Purpose:** Display individual chat messages

**Features:**
- User and assistant message styling
- Markdown rendering for AI responses
- Avatar display
- Timestamp formatting
- Streaming indicator support

**Props:** `message`, `isStreaming`

## 🎨 Design System

### DaisyUI Components Used:
- `drawer` - Sidebar layout
- `navbar` - Headers
- `chat` - Message bubbles
- `input-group` - Input fields
- `btn` - Buttons
- `select` - Dropdowns
- `card` - Feature cards

### Color Scheme:
- **Primary:** Blue (`#3b82f6`) for main actions
- **Secondary:** Gray for AI responses
- **Base:** White/gray backgrounds
- **Accent:** Cyan for highlights

## 🔧 Usage Examples

### Basic Chat Setup:
```vue
<template>
  <div class="drawer lg:drawer-open">
    <div class="drawer-content">
      <ChatArea 
        :chat-mode="chatMode"
        :messages="messages"
        :is-typing="isTyping"
        :selected-model="selectedModel"
        :available-models="availableModels"
        @start-chat="handleStartChat"
        @send-message="handleSendMessage"
        @model-change="handleModelChange"
      />
    </div>
    <AppSidebar @navigate="handleNavigation" />
  </div>
</template>
```

### Individual Components:
```vue
<!-- Message input with model selector -->
<ChatInput 
  v-model="message"
  :selected-model="currentModel"
  :available-models="models"
  @send="sendMessage"
  @model-change="changeModel"
/>

<!-- Display a message -->
<ChatMessage 
  :message="{ role: 'user', content: 'Hello!' }"
  :is-streaming="false"
/>
```

## 🛠️ Customization

### Adding New Features:
1. **Sidebar items:** Edit `AppSidebar.vue` navigation menu
2. **Input controls:** Modify `ChatInput.vue`
3. **Message styling:** Update `ChatMessage.vue`
4. **Header actions:** Add to `ChatHeader.vue`

### Styling:
- All components use DaisyUI classes
- Custom styles in component `<style>` sections
- Global styles in `app/assets/css/main.css`

## 📱 Responsive Design

- **Desktop:** Sidebar always visible
- **Mobile:** Sidebar becomes drawer with toggle
- **Components:** All responsive with Tailwind classes

## 🔄 Data Flow

```
Parent Component (index.vue)
├── Manages state with composables
├── Passes data down via props
└── Handles events from children

Components
├── Receive props for data
├── Emit events for actions
└── Focus on UI presentation
```

## 🚀 Best Practices

1. **Keep components focused** - One responsibility per component
2. **Use props for data** - Don't manage state in components
3. **Emit events for actions** - Let parent handle logic
4. **Follow DaisyUI patterns** - Use their component structure
5. **Document changes** - Update this README when adding features

This structure makes the code easy to understand, modify, and maintain for developers of all skill levels!
