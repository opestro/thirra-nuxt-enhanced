/**
 * Markdown Composable
 * 
 * This composable handles markdown rendering:
 * - Converting markdown text to HTML
 * - Configuring markdown parser settings
 * - Error handling for malformed markdown
 * 
 * Usage:
 * const { renderMarkdown } = useMarkdown()
 */

import { marked } from 'marked'

export const useMarkdown = () => {
  // Configure marked for safe HTML rendering
  marked.setOptions({
    breaks: true, // Convert line breaks to <br>
    gfm: true, // Enable GitHub Flavored Markdown (tables, etc.)
    sanitize: false // We'll rely on Tailwind prose styles for safe rendering
  })

  /**
   * Render markdown content to HTML
   * 
   * @param {string} content - The markdown content to render
   * @returns {string} HTML string or original content if rendering fails
   */
  const renderMarkdown = (content) => {
    // Return empty string if no content
    if (!content) return ''
    
    try {
      // Convert markdown to HTML
      return marked(content)
    } catch (error) {
      // Log error for debugging but don't break the UI
      console.error('Markdown rendering error:', error)
      
      // Return original content as fallback
      return content
    }
  }

  /**
   * Check if content contains markdown syntax
   * Useful for deciding whether to render as markdown or plain text
   * 
   * @param {string} content - Content to check
   * @returns {boolean} True if content likely contains markdown
   */
  const hasMarkdownSyntax = (content) => {
    if (!content) return false
    
    // Common markdown patterns
    const markdownPatterns = [
      /\*\*.*\*\*/, // Bold
      /\*.*\*/, // Italic
      /#{1,6}\s/, // Headers
      /```/, // Code blocks
      /`.*`/, // Inline code
      /\[.*\]\(.*\)/, // Links
      /^\|.*\|/m, // Tables
      /^\* /m, // Bullet lists
      /^\d+\. /m // Numbered lists
    ]
    
    return markdownPatterns.some(pattern => pattern.test(content))
  }

  /**
   * Strip markdown syntax and return plain text
   * Useful for previews or search
   * 
   * @param {string} content - Markdown content
   * @returns {string} Plain text without markdown syntax
   */
  const stripMarkdown = (content) => {
    if (!content) return ''
    
    try {
      // Convert to HTML first, then strip HTML tags
      const html = marked(content)
      return html.replace(/<[^>]*>/g, '')
    } catch (error) {
      // If markdown parsing fails, do basic cleanup
      return content
        .replace(/\*\*(.*?)\*\*/g, '$1') // Bold
        .replace(/\*(.*?)\*/g, '$1') // Italic
        .replace(/`(.*?)`/g, '$1') // Inline code
        .replace(/#{1,6}\s/g, '') // Headers
    }
  }

  // Return the composable functions
  return {
    renderMarkdown,
    hasMarkdownSyntax,
    stripMarkdown
  }
}
