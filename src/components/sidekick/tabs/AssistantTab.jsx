/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../chat/ChatMessage';
import { ChatInput } from '../chat/ChatInput';
import { INITIAL_MESSAGES, MOCK_ASSISTANT_REPLY } from '../mockData';

export const AssistantTab = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);
  const threadRef = useRef(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = (text) => {
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Mock assistant response after a short delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          ...MOCK_ASSISTANT_REPLY,
          id: Date.now() + 1,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }),
        },
      ]);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="cs--assistant-tab">
      <div
        ref={threadRef}
        className="cs--chat-thread"
        role="log"
        aria-live="polite"
        aria-label="Conversation thread"
      >
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {isLoading && (
          <div className="cs--chat-typing" aria-label="Assistant is typing">
            <div className="cs--typing-dots" aria-hidden="true">
              <span className="cs--typing-dot" />
              <span className="cs--typing-dot" />
              <span className="cs--typing-dot" />
            </div>
            <span className="cs--chat-typing__label">Thinking…</span>
          </div>
        )}
      </div>

      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
};
