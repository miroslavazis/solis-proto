/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState } from 'react';
import { TextInput, Button } from '@carbon/react';
import { SendAlt } from '@carbon/icons-react';

export const ChatInput = ({ onSend, disabled }) => {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="cs--chat-input">
      <TextInput
        id="sidekick-chat-input"
        labelText="Ask the assistant"
        hideLabel
        placeholder="Ask a question or type a prompt"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        autoComplete="off"
      />
      <Button
        kind="ghost"
        size="md"
        hasIconOnly
        renderIcon={SendAlt}
        iconDescription="Send message"
        onClick={handleSubmit}
        disabled={!value.trim() || disabled}
      />
    </div>
  );
};
