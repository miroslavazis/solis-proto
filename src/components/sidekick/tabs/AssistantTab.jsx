/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { AIChatContainer } from '../chat/AIChatContainer';
import { ChatInputBar } from '../chat/ChatInputBar';
import { useSidekick } from '../../../context/SidekickContext';

const CONVERSATION_STARTERS = [
  {
    title: 'Learn what actions you can take',
    prompt: 'Which tools and actions do I have access to right now?',
  },
  {
    title: 'Search documentation',
    prompt: 'Tell me more about this product and what it can do.',
  },
  {
    title: 'Get guidance',
    prompt: 'Show me how to create a new Presto engine',
  },
  {
    title: 'Try an action with Guardium',
    prompt: 'Show me vulnerabilities on my data stores',
  },
  {
    title: 'Try an action with App Connect',
    prompt: 'Create an integration to move application data into my bucket',
  },
  {
    title: 'Try an action with Maximo',
    prompt: 'What are my open work orders?',
  },
];

export const AssistantTab = () => {
  const { messages, isLoading, sendMessage } = useSidekick();
  const isEmpty = messages.length === 0 && !isLoading;

  return (
    <div className="cs--assistant-tab">
      {isEmpty ? (
        <>
          <div className="cs--chat-empty-state">
            <div className="cs--chat-empty-state__header">
              <div className="cs--chat-empty-state__icon" aria-hidden="true">
                wx
              </div>
              <p className="cs--chat-empty-state__greeting">
                How can I help you today?
              </p>
            </div>
            <div className="cs--chat-starters" role="list">
              {CONVERSATION_STARTERS.map(({ title, prompt }) => (
                <button
                  key={title}
                  type="button"
                  className="cs--chat-starter-card"
                  role="listitem"
                  onClick={() => sendMessage(prompt)}
                >
                  <span className="cs--chat-starter-card__title">{title}</span>
                  <span className="cs--chat-starter-card__prompt">{prompt}</span>
                </button>
              ))}
            </div>
          </div>
          <ChatInputBar />
        </>
      ) : (
        <AIChatContainer />
      )}
    </div>
  );
};
