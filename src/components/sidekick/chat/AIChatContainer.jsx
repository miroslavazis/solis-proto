/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useRef, useEffect } from 'react';
import { marked } from 'marked';
import { useSidekick } from '../../../context/SidekickContext';

// Render markdown to HTML for clabs-chat-message's html-text element type.
// The textElement component splits content by newlines before calling unsafeHTML
// on each line, which breaks multi-line HTML blocks (e.g. tables) into orphaned
// fragments. Stripping newlines keeps the entire HTML as a single token.
const toHtmlElement = (markdown) => ({
  type: 'html-text',
  content: marked.parse(markdown || '').replace(/\n/g, ' '),
});

/**
 * Wraps the @carbon-labs/ai-chat <clabs-chat> web component.
 *
 * The component is used WITHOUT auto-update — it fires an `on-submit` event
 * when the user sends a message instead of calling any API. We intercept that
 * event, run our own /api/chat call via SidekickContext.sendMessage, then sync
 * the updated messages array back to the web component via the `conversation`
 * property.
 *
 * Web components with object props must be set imperatively via a ref because
 * React serialises all JSX props to strings.
 */
export const AIChatContainer = () => {
  const chatRef = useRef(null);
  const { messages, isLoading, sendMessage } = useSidekick();

  // Register web components on the client only (no SSR).
  useEffect(() => {
    Promise.all([
      import('@carbon-labs/ai-chat/es/components/chat/chat.js'),
      import('@carbon-labs/ai-chat/es/components/message/message.js'),
      import('@carbon-labs/ai-chat/es/components/messages/messages.js'),
      import('@carbon-labs/ai-chat/es/components/footer/footer.js'),
      import('@carbon-labs/ai-chat/es/components/header/header.js'),
      import('@carbon-labs/ai-chat/es/components/textElement/textElement.js'),
      import('@carbon-labs/ai-chat/es/components/listElement/listElement.js'),
      import('@carbon-labs/ai-chat/es/components/codeElement/codeElement.js'),
      import('@carbon-labs/ai-chat/es/components/tableElement/tableElement.js'),
    ]).catch(console.error);
  }, []);

  // Sync React messages → web component `conversation` property.
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    el.conversation = messages.map((m) => {
      if (m.role === 'user') {
        return {
          text: m.content,
          origin: 'user',
          hasError: false,
          time: m.timestamp ?? '',
          userSubmitted: true,
        };
      }
      // Assistant: convert markdown to HTML and pass via `elements` so the
      // clabs-chat-message component skips its own text parser (which doesn't
      // handle **bold**, headings, or pipe tables) and renders HTML directly.
      const markdown = m.rawText ?? m.segments?.[0]?.text ?? '';
      return {
        text: '',
        origin: 'assistant',
        hasError: false,
        time: m.timestamp ?? '',
        elements: [toHtmlElement(markdown)],
      };
    });
  }, [messages]);

  // Reflect loading state on the web component.
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    el.loading = isLoading;
  }, [isLoading]);

  // Intercept user submissions from the web component's built-in input.
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;

    const handleSubmit = (e) => {
      const text = e.detail?.message?.text ?? e.detail?.textInputValue;
      if (text) sendMessage(text);
    };

    el.addEventListener('on-submit', handleSubmit);
    return () => el.removeEventListener('on-submit', handleSubmit);
  }, [sendMessage]);

  return (
    <div className="cs--ai-chat-container">
      {/* clabs-chat without auto-update fires on-submit instead of calling an API */}
      <clabs-chat
        ref={chatRef}
        user-name="user"
        agent-name="assistant"
        disable-header-buttons
        disable-header-fullscreen
        disable-header-close
        disable-header-minimize
      />
    </div>
  );
};
