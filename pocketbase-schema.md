# PocketBase Schema Migration Guide

This document describes how to set up your PocketBase collections to replace the current PostgreSQL/Drizzle schema.

## Collections to Create

### 1. users (extends the default users collection)
**Collection Type:** auth  
**Collection Name:** users

Additional fields to add to the default users collection:
- `name` (text, optional)
- `supabaseId` (text, optional) - for migration purposes
- `composioData` (json, optional) - stores Composio authentication and connected accounts data
- `createdAt` (date, auto-set on create)
- `updatedAt` (date, auto-set on update)

### 2. conversations
**Collection Type:** base  
**Collection Name:** conversations

Fields:
- `userId` (relation to users, required)
- `title` (text, optional)
- `createdAt` (date, auto-set on create)  
- `updatedAt` (date, auto-set on update)
- `archivedAt` (date, optional)

API Rules:
- List: `@request.auth.id != "" && userId = @request.auth.id`
- View: `@request.auth.id != "" && userId = @request.auth.id`
- Create: `@request.auth.id != "" && @request.body.userId = @request.auth.id`
- Update: `@request.auth.id != "" && userId = @request.auth.id`
- Delete: `@request.auth.id != "" && userId = @request.auth.id`

### 3. shots (messages)
**Collection Type:** base  
**Collection Name:** shots

Fields:
- `conversationId` (relation to conversations, required)
- `authorUserId` (relation to users, optional)
- `role` (select: system, user, assistant, tool, required)
- `content` (json, required)
- `modelUsed` (text, optional)
- `inputTokens` (number, default 0)
- `outputTokens` (number, default 0)
- `latencyMs` (number, optional)
- `toolCalls` (json, optional)
- `parentId` (relation to shots, optional)
- `createdAt` (date, auto-set on create)

API Rules:
- List: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- View: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Create: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Update: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Delete: `@request.auth.id != "" && conversationId.userId = @request.auth.id`

### 4. shotAttachments
**Collection Type:** base  
**Collection Name:** shotAttachments

Fields:
- `shotId` (relation to shots, required)
- `file` (file, required)
- `mimeType` (text, required) 
- `bytes` (number, optional)
- `createdAt` (date, auto-set on create)

API Rules:
- List: `@request.auth.id != "" && shotId.conversationId.userId = @request.auth.id`
- View: `@request.auth.id != "" && shotId.conversationId.userId = @request.auth.id`
- Create: `@request.auth.id != "" && shotId.conversationId.userId = @request.auth.id`
- Update: `@request.auth.id != "" && shotId.conversationId.userId = @request.auth.id`
- Delete: `@request.auth.id != "" && shotId.conversationId.userId = @request.auth.id`

### 5. conversationSummaries
**Collection Type:** base  
**Collection Name:** conversationSummaries

Fields:
- `conversationId` (relation to conversations, required, unique)
- `summaryText` (text, required)
- `totalMessagesCount` (number, default 0)
- `summarizedUntilShotId` (relation to shots, optional)
- `summarizedMessagesCount` (number, default 0)
- `tokensUsed` (number, default 0)
- `modelUsed` (text, optional)
- `createdAt` (date, auto-set on create)
- `updatedAt` (date, auto-set on update)

API Rules:
- List: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- View: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Create: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Update: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Delete: `@request.auth.id != "" && conversationId.userId = @request.auth.id`

### 6. tokenWallets
**Collection Type:** base  
**Collection Name:** tokenWallets

Fields:
- `userId` (relation to users, required, unique)
- `cachedBalance` (number, default 0)
- `createdAt` (date, auto-set on create)
- `updatedAt` (date, auto-set on update)

API Rules:
- List: `@request.auth.id != "" && userId = @request.auth.id`
- View: `@request.auth.id != "" && userId = @request.auth.id`
- Create: `@request.auth.id != "" && @request.body.userId = @request.auth.id`
- Update: `@request.auth.id != "" && userId = @request.auth.id`
- Delete: `@request.auth.id != "" && userId = @request.auth.id`

### 7. tokenLedger
**Collection Type:** base  
**Collection Name:** tokenLedger

Fields:
- `walletId` (relation to tokenWallets, required)
- `deltaTokens` (number, required)
- `reason` (text, required)
- `refConversation` (relation to conversations, optional)
- `refShot` (relation to shots, optional)
- `expiresAt` (date, optional)
- `metadata` (json, optional)
- `createdAt` (date, auto-set on create)

API Rules:
- List: `@request.auth.id != "" && walletId.userId = @request.auth.id`
- View: `@request.auth.id != "" && walletId.userId = @request.auth.id`
- Create: `@request.auth.id != "" && walletId.userId = @request.auth.id`
- Update: `@request.auth.id != "" && walletId.userId = @request.auth.id`
- Delete: `@request.auth.id != "" && walletId.userId = @request.auth.id`

### 8. plans
**Collection Type:** base  
**Collection Name:** plans

Fields:
- `code` (text, required, unique)
- `name` (text, required)
- `monthlyTokenQuota` (number, required)
- `monthlyMessageQuota` (number, required)
- `maxConcurrency` (number, default 1)
- `priceCents` (number, default 0)
- `createdAt` (date, auto-set on create)

API Rules:
- List: `""` (public read)
- View: `""` (public read)
- Create: `@request.auth.id != ""` (admin only - adjust as needed)
- Update: `@request.auth.id != ""` (admin only - adjust as needed)
- Delete: `@request.auth.id != ""` (admin only - adjust as needed)

### 9. userSubscriptions
**Collection Type:** base  
**Collection Name:** userSubscriptions

Fields:
- `userId` (relation to users, required)
- `planId` (relation to plans, required)
- `status` (select: active, trialing, paused, canceled, default active)
- `currentPeriodStart` (date, required)
- `currentPeriodEnd` (date, required)
- `cancelAtPeriodEnd` (bool, default false)
- `createdAt` (date, auto-set on create)

API Rules:
- List: `@request.auth.id != "" && userId = @request.auth.id`
- View: `@request.auth.id != "" && userId = @request.auth.id`
- Create: `@request.auth.id != "" && @request.body.userId = @request.auth.id`
- Update: `@request.auth.id != "" && userId = @request.auth.id`
- Delete: `@request.auth.id != "" && userId = @request.auth.id`

### 10. subscriptionUsage
**Collection Type:** base  
**Collection Name:** subscriptionUsage

Fields:
- `userId` (relation to users, required)
- `periodStart` (date, required)
- `periodEnd` (date, required)
- `tokensUsed` (number, default 0)
- `messagesCount` (number, default 0)
- `updatedAt` (date, auto-set on update)

API Rules:
- List: `@request.auth.id != "" && userId = @request.auth.id`
- View: `@request.auth.id != "" && userId = @request.auth.id`
- Create: `@request.auth.id != "" && @request.body.userId = @request.auth.id`
- Update: `@request.auth.id != "" && userId = @request.auth.id`
- Delete: `@request.auth.id != "" && userId = @request.auth.id`

### 11. composioConnections
**Collection Type:** base  
**Collection Name:** composioConnections

Fields:
- `userId` (relation to users, required)
- `connectedAccountId` (text, required) - Composio connected account ID
- `appName` (text, required) - e.g., "gmail", "github", "calendar"
- `accountIdentifier` (text, optional) - email or username for the connected account
- `connectionData` (json, required) - stores connection metadata from Composio
- `isActive` (bool, default true)
- `lastUsed` (date, optional)
- `createdAt` (date, auto-set on create)
- `updatedAt` (date, auto-set on update)

API Rules:
- List: `@request.auth.id != "" && userId = @request.auth.id`
- View: `@request.auth.id != "" && userId = @request.auth.id`
- Create: `@request.auth.id != "" && @request.body.userId = @request.auth.id`
- Update: `@request.auth.id != "" && userId = @request.auth.id`
- Delete: `@request.auth.id != "" && userId = @request.auth.id`

### 12. composioConnectionRequests (temporary storage)
**Collection Type:** base  
**Collection Name:** composioConnectionRequests ops

Fields:
- `userId` (relation to users, required)
- `serviceName` (text, required) - e.g., "gmail", "github"
- `authConfigId` (text, required) - Composio auth config ID
- `connectionRequestId` (text, required) - Composio connection request ID
- `redirectUrl` (text, required) - OAuth redirect URL
- `expiresAt` (date, required) - When this request expires
- `createdAt` (date, auto-set on create)

API Rules:
- List: `@request.auth.id != "" && userId = @request.auth.id`
- View: `@request.auth.id != "" && userId = @request.auth.id`
- Create: `@request.auth.id != "" && @request.body.userId = @request.auth.id`
- Update: `@request.auth.id != "" && userId = @request.auth.id`
- Delete: `@request.auth.id != "" && userId = @request.auth.id`

### 13. conversationCaches
**Collection Type:** base  
**Collection Name:** conversationCaches

Fields:
- `conversationId` (relation to conversations, required, unique)
- `cachedContentId` (text, required) - Google cached content ID
- `lastSummarizedMessageId` (relation to shots, optional)
- `contentHash` (text, optional) - For validation
- `createdAt` (date, auto-set on create)
- `updatedAt` (date, auto-set on update)
- `expiresAt` (date, required) - When cache expires

API Rules:
- List: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- View: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Create: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Update: `@request.auth.id != "" && conversationId.userId = @request.auth.id`
- Delete: `@request.auth.id != "" && conversationId.userId = @request.auth.id`

### 14. anonymousUsers
**Collection Type:** base  
**Collection Name:** anonymousUsers

Fields:
- `sessionId` (text, required, unique)
- `messagesCount` (number, default 0)
- `tokensUsed` (number, default 0)
- `createdAt` (date, auto-set on create)
- `updatedAt` (date, auto-set on update)

API Rules:
- List: `""` (admin only)
- View: `""` (admin only)
- Create: `""` (public create for anonymous tracking)
- Update: `""` (public update for anonymous tracking)
- Delete: `""` (admin only)

## Environment Variables Needed

Add these to your `.env` file:

```env
POCKETBASE_URL=https://your-pocketbase-instance.pockethost.io
POCKETBASE_ADMIN_EMAIL=your-admin@email.com
POCKETBASE_ADMIN_PASSWORD=your-admin-password

# Composio Integration
COMPOSIO_API_KEY=your-composio-api-key
COMPOSIO_APP_ID=your-composio-app-id
COMPOSIO_BASE_URL=https://api.composio.dev
COMPOSIO_REDIRECT_URL=http://localhost:3000/oauth2callback

# Google API for Caching (Optional)
GOOGLE_API_KEY=your-google-api-key
```

## Migration Notes

1. **Authentication**: PocketBase has built-in user authentication, so you'll use that instead of Supabase Auth
2. **File Storage**: Use PocketBase's built-in file storage for `shotAttachments`
3. **Real-time**: PocketBase has built-in real-time subscriptions
4. **API Rules**: Each collection has security rules that ensure users can only access their own data
5. **Indexes**: PocketBase automatically indexes relation fields and commonly queried fields
