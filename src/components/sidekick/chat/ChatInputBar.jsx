/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState } from 'react';
import { SendAlt } from '@carbon/icons-react';
import { useSidekick } from '../../../context/SidekickContext';

/**
 * Standalone chat input bar. Used in the empty state of AssistantTab and at
 * the bottom of OverviewTab. Shares the same sendMessage from SidekickContext.
 *
 * @param {function} [onAfterSend] - optional callback fired after sending (e.g. navigate to chat tab)
 * @param {string} [placeholder]
 */
export const ChatInputBar = ({ onAfterSend, placeholder = 'Type something...' }) => {
  const [value, setValue] = useState('');
  const { sendMessage, isLoading } = useSidekick();

  const submit = () => {
    const text = value.trim();
    if (!text || isLoading) return;
    setValue('');
    sendMessage(text);
    onAfterSend?.();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="cs--chat-input-bar">
      <textarea
        className="cs--chat-input-bar__textarea"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        disabled={isLoading}
        aria-label="Chat message input"
      />
      <button
        type="button"
        className="cs--chat-input-bar__send"
        onClick={submit}
        disabled={!value.trim() || isLoading}
        aria-label="Send message"
      >
        <SendAlt size={16} />
      </button>
    </div>
  );
};
