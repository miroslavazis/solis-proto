/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Button } from '@carbon/react';
import { ThumbsUp, ThumbsDown, Restart } from '@carbon/icons-react';

// Renders a structured assistant response (paragraphs and bullet lists)
const AssistantBody = ({ segments }) => (
  <div className="cs--chat-message__body">
    {segments.map((segment, i) => {
      if (segment.type === 'paragraph') {
        return (
          <p key={i} className="cs--chat-message__paragraph">
            {segment.text}
          </p>
        );
      }
      if (segment.type === 'list') {
        return (
          <ul key={i} className="cs--chat-message__list">
            {segment.items.map((item, j) => (
              <li key={j} className="cs--chat-message__list-item">
                <span className="cs--chat-message__list-label">
                  {item.label}:{' '}
                </span>
                <span className="cs--chat-message__list-text">{item.text}</span>
              </li>
            ))}
          </ul>
        );
      }
      return null;
    })}
  </div>
);

export const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={`cs--chat-message cs--chat-message--${message.role}`}
      role="article"
      aria-label={
        isUser ? 'Your message' : `${message.name || 'Assistant'} response`
      }
    >
      {/* Metadata row: avatar + sender + timestamp */}
      <div className="cs--chat-message__meta">
        {!isUser && (
          <div className="cs--chat-message__avatar" aria-hidden="true">
            wx
          </div>
        )}
        {!isUser && (
          <span className="cs--chat-message__sender">
            {message.name || 'Assistant'}
          </span>
        )}
        {message.timestamp && (
          <time
            className="cs--chat-message__timestamp"
            dateTime={message.timestamp}
          >
            {message.timestamp}
          </time>
        )}
      </div>

      {/* Message content */}
      {isUser ? (
        <div className="cs--chat-message__bubble">{message.content}</div>
      ) : (
        <AssistantBody
          segments={
            message.segments || [{ type: 'paragraph', text: message.content }]
          }
        />
      )}

      {/* Assistant message actions */}
      {!isUser && (
        <div className="cs--chat-message__actions">
          <Button
            kind="ghost"
            size="sm"
            hasIconOnly
            renderIcon={ThumbsUp}
            iconDescription="Helpful"
            onClick={() => console.log('thumbs up', message.id)}
          />
          <Button
            kind="ghost"
            size="sm"
            hasIconOnly
            renderIcon={ThumbsDown}
            iconDescription="Not helpful"
            onClick={() => console.log('thumbs down', message.id)}
          />
          <Button
            kind="ghost"
            size="sm"
            hasIconOnly
            renderIcon={Restart}
            iconDescription="Regenerate response"
            onClick={() => console.log('regenerate', message.id)}
          />
        </div>
      )}
    </div>
  );
};
