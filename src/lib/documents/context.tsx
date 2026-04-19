'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import type { DocumentsState, DocumentsAction } from './types';
import { MOCK_SOURCES, MOCK_CHAT_MESSAGES, INITIAL_DOCUMENT_CONTENT } from './constants';

const initialState: DocumentsState = {
  sources: MOCK_SOURCES,
  sourcesLoading: false,
  document: {
    id: 'doc-1',
    workspaceId: 'w1',
    title: 'Untitled Document',
    content: INITIAL_DOCUMENT_CONTENT,
    wordCount: 0,
    lastSaved: new Date().toISOString(),
    version: 1,
  },
  documentDirty: false,
  activeTab: 'actions',
  chatMessages: MOCK_CHAT_MESSAGES,
  chatLoading: false,
  activeTransforms: [],
  leftPanelCollapsed: false,
  rightPanelCollapsed: false,
};

function documentsReducer(state: DocumentsState, action: DocumentsAction): DocumentsState {
  switch (action.type) {
    case 'ADD_SOURCE':
      return { ...state, sources: [...state.sources, action.payload] };

    case 'REMOVE_SOURCE':
      return { ...state, sources: state.sources.filter((s) => s.id !== action.payload) };

    case 'UPDATE_SOURCE_STATUS':
      return {
        ...state,
        sources: state.sources.map((s) =>
          s.id === action.payload.id
            ? { ...s, status: action.payload.status, progress: action.payload.progress ?? s.progress }
            : s
        ),
      };

    case 'SET_DOCUMENT':
      return { ...state, document: { ...state.document, ...action.payload }, documentDirty: true };

    case 'SET_DOCUMENT_DIRTY':
      return { ...state, documentDirty: action.payload };

    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload };

    case 'ADD_CHAT_MESSAGE':
      return { ...state, chatMessages: [...state.chatMessages, action.payload] };

    case 'SET_CHAT_LOADING':
      return { ...state, chatLoading: action.payload };

    case 'ADD_TRANSFORM_JOB':
      return { ...state, activeTransforms: [...state.activeTransforms, action.payload] };

    case 'UPDATE_TRANSFORM_JOB':
      return {
        ...state,
        activeTransforms: state.activeTransforms.map((j) =>
          j.id === action.payload.id
            ? { ...j, status: action.payload.status, progress: action.payload.progress ?? j.progress }
            : j
        ),
      };

    case 'TOGGLE_PANEL':
      if (action.payload === 'left') return { ...state, leftPanelCollapsed: !state.leftPanelCollapsed };
      return { ...state, rightPanelCollapsed: !state.rightPanelCollapsed };

    default:
      return state;
  }
}

const DocumentsContext = createContext<{
  state: DocumentsState;
  dispatch: React.Dispatch<DocumentsAction>;
} | null>(null);

export function DocumentsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(documentsReducer, initialState);
  return (
    <DocumentsContext.Provider value={{ state, dispatch }}>
      {children}
    </DocumentsContext.Provider>
  );
}

export function useDocuments() {
  const ctx = useContext(DocumentsContext);
  if (!ctx) throw new Error('useDocuments must be used within DocumentsProvider');
  return ctx;
}
