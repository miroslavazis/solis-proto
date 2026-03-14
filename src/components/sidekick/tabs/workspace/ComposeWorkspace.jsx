/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useReducer, useRef, useState, useEffect } from 'react';
import { Button, Search, Tag, TextInput, TextArea, Toggle } from '@carbon/react';
import { Close, TrashCan, Undo, Redo, Edit, PlayFilledAlt } from '@carbon/icons-react';

// ─── Palette data ─────────────────────────────────────────────────────────────

const PALETTE_ITEMS = [
  // Connectors
  { id: 'hubspot',    category: 'Connectors', label: 'HubSpot',         type: 'hubspot',    color: '#FF7A59', subtitle: 'CRM' },
  { id: 'salesforce', category: 'Connectors', label: 'Salesforce',      type: 'salesforce', color: '#00A1E0', subtitle: 'CRM' },
  { id: 'slack',      category: 'Connectors', label: 'Slack',           type: 'slack',      color: '#4A154B', subtitle: 'Messaging' },
  { id: 'github',     category: 'Connectors', label: 'GitHub',          type: 'github',     color: '#24292E', subtitle: 'Source control' },
  { id: 'jira',       category: 'Connectors', label: 'Jira',            type: 'jira',       color: '#0052CC', subtitle: 'Issue tracking' },
  { id: 'postgres',   category: 'Connectors', label: 'PostgreSQL',      type: 'postgres',   color: '#336791', subtitle: 'Database' },
  { id: 'rest',       category: 'Connectors', label: 'REST API',        type: 'rest',       color: '#6929C4', subtitle: 'HTTP endpoint' },
  { id: 'webhook',    category: 'Connectors', label: 'Webhook',         type: 'webhook',    color: '#198038', subtitle: 'Event trigger' },
  // Transforms
  { id: 'filter',     category: 'Transforms', label: 'Filter',          type: 'filter',     color: '#B28600', subtitle: 'Condition' },
  { id: 'map',        category: 'Transforms', label: 'Map / Transform', type: 'map',        color: '#FF832B', subtitle: 'Field mapping' },
  { id: 'switch',     category: 'Transforms', label: 'Switch',          type: 'switch',     color: '#DA1E28', subtitle: 'Branch logic' },
  { id: 'merge',      category: 'Transforms', label: 'Merge',           type: 'merge',      color: '#0E6027', subtitle: 'Join streams' },
  { id: 'delay',      category: 'Transforms', label: 'Delay',           type: 'delay',      color: '#8A3FFC', subtitle: 'Wait' },
  { id: 'http',       category: 'Transforms', label: 'HTTP Request',    type: 'http',       color: '#003A6D', subtitle: 'Fetch data' },
  // Code
  { id: 'code',       category: 'Code',       label: 'Custom Code',     type: 'code',       color: '#393939', subtitle: 'JavaScript' },
];

const CATEGORIES = ['Connectors', 'Transforms', 'Code'];

// ─── Node geometry ─────────────────────────────────────────────────────────────

const NODE_WIDTH  = 192;
const NODE_HEIGHT = 68;

function getOutputCenter(node) {
  return { x: node.x + NODE_WIDTH, y: node.y + NODE_HEIGHT / 2 };
}

function getInputCenter(node) {
  return { x: node.x, y: node.y + NODE_HEIGHT / 2 };
}

function bezierPath(sx, sy, tx, ty) {
  const pull = Math.max(64, Math.abs(tx - sx) * 0.45);
  return `M ${sx} ${sy} C ${sx + pull} ${sy}, ${tx - pull} ${ty}, ${tx} ${ty}`;
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

// History snapshot (nodes + edges only)
function snap(state) {
  return { nodes: state.nodes, edges: state.edges };
}

const initialState = {
  // Workflow metadata
  title: 'Untitled workflow',
  active: false,
  // Graph
  nodes: [],
  edges: [],
  // Interaction
  selectedNodeId: null,
  connecting: null,           // { fromNodeId }
  pendingEdgeMouse: { x: 0, y: 0 }, // world-space
  pan: { x: 0, y: 0 },
  // Undo/redo history
  past: [],   // array of { nodes, edges } snapshots
  future: [], // array of { nodes, edges } snapshots
};

function reducer(state, { type, payload }) {
  switch (type) {
    // ── History-tracked graph mutations ──────────────────────────────────
    case 'ADD_NODE':
      return {
        ...state,
        past: [...state.past, snap(state)],
        future: [],
        nodes: [...state.nodes, payload],
        selectedNodeId: payload.id,
      };

    case 'UPDATE_NODE':
      return {
        ...state,
        past: [...state.past, snap(state)],
        future: [],
        nodes: state.nodes.map(n =>
          n.id === payload.id ? { ...n, ...payload.changes } : n
        ),
      };

    case 'DELETE_NODE':
      return {
        ...state,
        past: [...state.past, snap(state)],
        future: [],
        nodes: state.nodes.filter(n => n.id !== payload.id),
        edges: state.edges.filter(
          e => e.fromNodeId !== payload.id && e.toNodeId !== payload.id
        ),
        selectedNodeId: state.selectedNodeId === payload.id ? null : state.selectedNodeId,
      };

    case 'FINISH_CONNECT': {
      if (!state.connecting) return state;
      const { fromNodeId } = state.connecting;
      const { toNodeId } = payload;
      if (fromNodeId === toNodeId) return { ...state, connecting: null };
      const alreadyExists = state.edges.some(
        e => e.fromNodeId === fromNodeId && e.toNodeId === toNodeId
      );
      if (alreadyExists) return { ...state, connecting: null };
      return {
        ...state,
        past: [...state.past, snap(state)],
        future: [],
        connecting: null,
        edges: [...state.edges, { id: `edge-${Date.now()}`, fromNodeId, toNodeId }],
      };
    }

    // ── Non-tracked mutations ─────────────────────────────────────────────
    case 'MOVE_NODE':
      return {
        ...state,
        nodes: state.nodes.map(n =>
          n.id === payload.id ? { ...n, x: payload.x, y: payload.y } : n
        ),
      };

    case 'SELECT_NODE':
      return { ...state, selectedNodeId: payload.id };

    case 'START_CONNECT':
      return { ...state, connecting: { fromNodeId: payload.fromNodeId }, selectedNodeId: null };

    case 'UPDATE_PENDING_EDGE':
      return { ...state, pendingEdgeMouse: payload };

    case 'CANCEL_CONNECT':
      return { ...state, connecting: null };

    case 'PAN':
      return { ...state, pan: payload };

    // ── Toolbar actions ───────────────────────────────────────────────────
    case 'SET_TITLE':
      return { ...state, title: payload };

    case 'TOGGLE_ACTIVE':
      return { ...state, active: !state.active };

    case 'UNDO': {
      if (!state.past.length) return state;
      const prev = state.past[state.past.length - 1];
      return {
        ...state,
        past: state.past.slice(0, -1),
        future: [snap(state), ...state.future],
        nodes: prev.nodes,
        edges: prev.edges,
        selectedNodeId: null,
      };
    }

    case 'REDO': {
      if (!state.future.length) return state;
      const next = state.future[0];
      return {
        ...state,
        past: [...state.past, snap(state)],
        future: state.future.slice(1),
        nodes: next.nodes,
        edges: next.edges,
        selectedNodeId: null,
      };
    }

    default:
      return state;
  }
}

// ─── PalettePanel ─────────────────────────────────────────────────────────────

function PalettePanel({ filter, onFilterChange, dragPayloadRef }) {
  const filtered = filter
    ? PALETTE_ITEMS.filter(
        item =>
          item.label.toLowerCase().includes(filter.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(filter.toLowerCase())
      )
    : PALETTE_ITEMS;

  return (
    <>
      <div className="cs--compose-palette-header">
        <p className="cs--compose-palette-title">Integrations</p>
      </div>

      <div className="cs--compose-palette-search">
        <Search
          size="sm"
          placeholder="Search..."
          value={filter}
          labelText="Search integrations"
          closeButtonLabelText="Clear"
          onChange={e => onFilterChange(e.target.value)}
        />
      </div>

      <div className="cs--compose-palette-list">
        {CATEGORIES.map(cat => {
          const items = filtered.filter(i => i.category === cat);
          if (!items.length) return null;
          return (
            <div key={cat} className="cs--compose-palette-category">
              <p className="cs--compose-palette-cat-label">{cat}</p>
              {items.map(item => (
                <div
                  key={item.id}
                  className="cs--compose-palette-item"
                  draggable
                  onDragStart={e => {
                    dragPayloadRef.current = item;
                    e.dataTransfer.effectAllowed = 'copy';
                    e.dataTransfer.setData('text/plain', item.id);
                  }}
                  onDragEnd={() => { dragPayloadRef.current = null; }}
                >
                  <div
                    className="cs--compose-palette-item-icon"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.label[0]}
                  </div>
                  <div className="cs--compose-palette-item-text">
                    <span className="cs--compose-palette-item-label">{item.label}</span>
                    <span className="cs--compose-palette-item-subtitle">{item.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ─── CanvasNode ───────────────────────────────────────────────────────────────

function CanvasNode({ node, isSelected, isConnecting, dispatch, nodeDragRef }) {
  const handlePointerDown = e => {
    if (e.target.dataset.port) return; // let port handle it
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dispatch({ type: 'SELECT_NODE', payload: { id: node.id } });
    nodeDragRef.current = {
      nodeId: node.id,
      startNodeX: node.x,
      startNodeY: node.y,
      mouseStartX: e.clientX,
      mouseStartY: e.clientY,
    };
  };

  const handlePointerMove = e => {
    if (!nodeDragRef.current || nodeDragRef.current.nodeId !== node.id) return;
    const dx = e.clientX - nodeDragRef.current.mouseStartX;
    const dy = e.clientY - nodeDragRef.current.mouseStartY;
    dispatch({
      type: 'MOVE_NODE',
      payload: {
        id: node.id,
        x: nodeDragRef.current.startNodeX + dx,
        y: nodeDragRef.current.startNodeY + dy,
      },
    });
  };

  const handlePointerUp = () => { nodeDragRef.current = null; };

  const handleOutputClick = e => {
    e.stopPropagation();
    dispatch({ type: 'START_CONNECT', payload: { fromNodeId: node.id } });
  };

  const handleInputClick = e => {
    e.stopPropagation();
    if (!isConnecting) return;
    dispatch({ type: 'FINISH_CONNECT', payload: { toNodeId: node.id } });
  };

  const handleBodyClick = e => {
    e.stopPropagation();
    if (isConnecting) {
      dispatch({ type: 'CANCEL_CONNECT' });
    } else {
      dispatch({ type: 'SELECT_NODE', payload: { id: node.id } });
    }
  };

  return (
    <div
      className={`cs--compose-node${isSelected ? ' cs--compose-node--selected' : ''}`}
      style={{ left: node.x, top: node.y, width: NODE_WIDTH }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={handleBodyClick}
    >
      <div className="cs--compose-node-strip" style={{ backgroundColor: node.color }} />
      <div className="cs--compose-node-body">
        <div className="cs--compose-node-icon" style={{ backgroundColor: node.color }}>
          {node.label[0]}
        </div>
        <div className="cs--compose-node-text">
          <span className="cs--compose-node-label">{node.label}</span>
          <span className="cs--compose-node-subtitle">{node.subtitle}</span>
        </div>
      </div>

      {/* Input port (left) */}
      <div
        className={`cs--compose-port cs--compose-port--input${isConnecting ? ' cs--compose-port--connectable' : ''}`}
        data-port="input"
        onClick={handleInputClick}
        title="Connect here"
      />

      {/* Output port (right) */}
      <div
        className="cs--compose-port cs--compose-port--output"
        data-port="output"
        onClick={handleOutputClick}
        title="Draw connection"
      />
    </div>
  );
}

// ─── PropertiesPanel ──────────────────────────────────────────────────────────

function PropertiesPanel({ node, edges, dispatch }) {
  const inCount  = edges.filter(e => e.toNodeId   === node.id).length;
  const outCount = edges.filter(e => e.fromNodeId === node.id).length;
  const paletteItem = PALETTE_ITEMS.find(i => i.type === node.type);
  const category = paletteItem?.category ?? 'Node';

  return (
    <>
      <div className="cs--compose-props-header">
        <span className="cs--compose-props-title" title={node.label}>{node.label}</span>
        <Button
          kind="ghost"
          size="sm"
          hasIconOnly
          renderIcon={Close}
          iconDescription="Close"
          onClick={() => dispatch({ type: 'SELECT_NODE', payload: { id: null } })}
        />
      </div>

      <div className="cs--compose-props-body">
        <Tag type="gray" size="sm">{category}</Tag>

        <div className="cs--compose-props-field">
          <TextInput
            size="sm"
            id={`label-${node.id}`}
            labelText="Label"
            value={node.label}
            onChange={e =>
              dispatch({
                type: 'UPDATE_NODE',
                payload: { id: node.id, changes: { label: e.target.value } },
              })
            }
          />
        </div>

        {node.type === 'code' && (
          <div className="cs--compose-props-field">
            <TextArea
              id={`code-${node.id}`}
              labelText="JavaScript"
              rows={8}
              value={node.code ?? '// Write your code here\n'}
              style={{ fontFamily: 'monospace', fontSize: '12px' }}
              onChange={e =>
                dispatch({
                  type: 'UPDATE_NODE',
                  payload: { id: node.id, changes: { code: e.target.value } },
                })
              }
            />
          </div>
        )}

        <p className="cs--compose-props-connections">
          {inCount} incoming · {outCount} outgoing
        </p>
      </div>

      <div className="cs--compose-props-actions">
        <Button
          kind="danger--ghost"
          size="sm"
          renderIcon={TrashCan}
          onClick={() => dispatch({ type: 'DELETE_NODE', payload: { id: node.id } })}
        >
          Delete node
        </Button>
      </div>
    </>
  );
}

// ─── ComposeToolbar ───────────────────────────────────────────────────────────

function ComposeToolbar({ state, dispatch }) {
  const [editingTitle, setEditingTitle] = useState(false);
  const titleInputRef = useRef(null);
  const canUndo = state.past.length > 0;
  const canRedo = state.future.length > 0;

  const startEditTitle = () => {
    setEditingTitle(true);
    setTimeout(() => titleInputRef.current?.select(), 0);
  };

  const commitTitle = () => setEditingTitle(false);

  return (
    <div className="cs--compose-toolbar" onClick={e => e.stopPropagation()}>
      {/* Left: title */}
      <div className="cs--compose-toolbar__left">
        {editingTitle ? (
          <input
            ref={titleInputRef}
            className="cs--compose-toolbar__title-input"
            value={state.title}
            onChange={e => dispatch({ type: 'SET_TITLE', payload: e.target.value })}
            onBlur={commitTitle}
            onKeyDown={e => { if (e.key === 'Enter') commitTitle(); }}
            autoFocus
          />
        ) : (
          <button className="cs--compose-toolbar__title-btn" onClick={startEditTitle}>
            <Edit size={14} />
            <span>{state.title}</span>
          </button>
        )}
      </div>

      {/* Center: undo / redo */}
      <div className="cs--compose-toolbar__center">
        <Button
          kind="ghost" size="sm" hasIconOnly
          renderIcon={Undo} iconDescription="Undo"
          disabled={!canUndo}
          onClick={() => dispatch({ type: 'UNDO' })}
        />
        <Button
          kind="ghost" size="sm" hasIconOnly
          renderIcon={Redo} iconDescription="Redo"
          disabled={!canRedo}
          onClick={() => dispatch({ type: 'REDO' })}
        />
      </div>

      {/* Right: toggle + run + save */}
      <div className="cs--compose-toolbar__right">
        <Toggle
          id="compose-active-toggle"
          size="sm"
          labelText=""
          labelA="Off"
          labelB="On"
          toggled={state.active}
          onToggle={() => dispatch({ type: 'TOGGLE_ACTIVE' })}
        />
        <Button
          kind="ghost" size="sm"
          renderIcon={PlayFilledAlt}
          iconDescription="Run workflow"
          className="cs--compose-toolbar__run-btn"
        >
          Run
        </Button>
        <Button kind="primary" size="sm">
          Save
        </Button>
      </div>
    </div>
  );
}

// ─── ComposeWorkspace ─────────────────────────────────────────────────────────

export const ComposeWorkspace = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [paletteFilter, setPaletteFilter] = useState('');

  const canvasRef    = useRef(null);
  const worldRef     = useRef(null);
  const dragPayloadRef = useRef(null);
  const nodeDragRef  = useRef(null);
  const panDragRef   = useRef(null); // { startPanX, startPanY, startMouseX, startMouseY, moved }

  // Escape cancels connecting
  useEffect(() => {
    if (!state.connecting) return;
    const onKey = e => { if (e.key === 'Escape') dispatch({ type: 'CANCEL_CONNECT' }); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.connecting]);

  // ── DnD: palette → canvas ──────────────────────────────────────────────────
  const handleDragOver = e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = e => {
    e.preventDefault();
    const item = dragPayloadRef.current;
    if (!item) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left  - state.pan.x - NODE_WIDTH  / 2;
    const y = e.clientY - rect.top   - state.pan.y - NODE_HEIGHT / 2;
    dispatch({
      type: 'ADD_NODE',
      payload: {
        id: `node-${Date.now()}`,
        ...item,
        x,
        y,
        code: item.type === 'code' ? '// Write your code here\n' : undefined,
      },
    });
    dragPayloadRef.current = null;
  };

  // ── Canvas pointer events (pan + pending-edge tracking) ───────────────────
  const isBackground = e =>
    e.target === canvasRef.current || e.target === worldRef.current;

  const handleCanvasPointerDown = e => {
    if (!isBackground(e)) return;
    if (state.connecting) return; // panning disabled in connect mode
    canvasRef.current.setPointerCapture(e.pointerId);
    panDragRef.current = {
      startPanX:   state.pan.x,
      startPanY:   state.pan.y,
      startMouseX: e.clientX,
      startMouseY: e.clientY,
      moved: false,
    };
  };

  const handleCanvasPointerMove = e => {
    // Pan
    if (panDragRef.current) {
      const dx = e.clientX - panDragRef.current.startMouseX;
      const dy = e.clientY - panDragRef.current.startMouseY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) panDragRef.current.moved = true;
      dispatch({
        type: 'PAN',
        payload: { x: panDragRef.current.startPanX + dx, y: panDragRef.current.startPanY + dy },
      });
    }
    // Pending edge (world-space coordinates)
    if (state.connecting && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      dispatch({
        type: 'UPDATE_PENDING_EDGE',
        payload: {
          x: e.clientX - rect.left - state.pan.x,
          y: e.clientY - rect.top  - state.pan.y,
        },
      });
    }
  };

  const handleCanvasPointerUp = e => {
    if (panDragRef.current) {
      if (!panDragRef.current.moved) {
        // Treated as a click on canvas background → deselect
        dispatch({ type: 'SELECT_NODE', payload: { id: null } });
      }
      panDragRef.current = null;
    } else if (state.connecting && isBackground(e)) {
      dispatch({ type: 'CANCEL_CONNECT' });
    }
  };

  // ── Derived ───────────────────────────────────────────────────────────────
  const selectedNode        = state.nodes.find(n => n.id === state.selectedNodeId);
  const connectingFromNode  = state.connecting
    ? state.nodes.find(n => n.id === state.connecting.fromNodeId)
    : null;

  return (
    <div className="cs--compose-workspace">
      {/* ── Toolbar ────────────────────────────────────────────────────────── */}
      <ComposeToolbar state={state} dispatch={dispatch} />

      {/* ── Full-bleed canvas ──────────────────────────────────────────────── */}
      <div
        ref={canvasRef}
        className={`cs--compose-canvas${state.connecting ? ' cs--compose-canvas--connecting' : ''}`}
        style={{ backgroundPosition: `${state.pan.x}px ${state.pan.y}px` }}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
      >
        {/* World layer — pans with canvas */}
        <div
          ref={worldRef}
          className="cs--compose-world"
          style={{ transform: `translate(${state.pan.x}px, ${state.pan.y}px)` }}
        >
          {/* SVG edge layer */}
          <svg className="cs--compose-svg-layer">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="var(--cds-interactive)" />
              </marker>
            </defs>

            {state.edges.map(edge => {
              const from = state.nodes.find(n => n.id === edge.fromNodeId);
              const to   = state.nodes.find(n => n.id === edge.toNodeId);
              if (!from || !to) return null;
              const s = getOutputCenter(from);
              const t = getInputCenter(to);
              return (
                <path
                  key={edge.id}
                  d={bezierPath(s.x, s.y, t.x, t.y)}
                  stroke="var(--cds-interactive)"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  markerEnd="url(#arrowhead)"
                />
              );
            })}

            {/* In-progress connection */}
            {connectingFromNode && (() => {
              const s = getOutputCenter(connectingFromNode);
              const t = state.pendingEdgeMouse;
              return (
                <path
                  d={bezierPath(s.x, s.y, t.x, t.y)}
                  stroke="var(--cds-interactive)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="6 4"
                  opacity="0.6"
                />
              );
            })()}
          </svg>

          {/* Nodes */}
          {state.nodes.map(node => (
            <CanvasNode
              key={node.id}
              node={node}
              isSelected={node.id === state.selectedNodeId}
              isConnecting={!!state.connecting}
              dispatch={dispatch}
              nodeDragRef={nodeDragRef}
            />
          ))}
        </div>

        {/* Empty state */}
        {state.nodes.length === 0 && (
          <p className="cs--compose-canvas__empty">
            Drag integrations from the palette to get started
          </p>
        )}

        {/* Connect-mode hint */}
        {state.connecting && (
          <div className="cs--compose-connect-hint">
            <Tag type="blue" size="sm">
              Click an input port to connect · Esc to cancel
            </Tag>
          </div>
        )}
      </div>

      {/* ── Floating palette ────────────────────────────────────────────────── */}
      <div className="cs--compose-palette">
        <PalettePanel
          filter={paletteFilter}
          onFilterChange={setPaletteFilter}
          dragPayloadRef={dragPayloadRef}
        />
      </div>

      {/* ── Floating properties panel ────────────────────────────────────────── */}
      {selectedNode && (
        <div className="cs--compose-props-panel">
          <PropertiesPanel
            node={selectedNode}
            edges={state.edges}
            dispatch={dispatch}
          />
        </div>
      )}
    </div>
  );
};
