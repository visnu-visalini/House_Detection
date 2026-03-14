import React, {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import {
  loginUser,
  searchProperties,
  uploadImages,
  getAIAnalysis,
  publishListing,
} from '../services/api';
import { buildSearchOptions, defaultSearchFilters, seedProperties } from '../services/mockData';

const STORAGE_KEYS = {
  theme: 'house-detection-theme',
  user: 'house-detection-user',
};

const AppContext = createContext(null);

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  const value = window.localStorage.getItem(key);
  if (!value) return fallback;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

const initialState = {
  theme: readStorage(STORAGE_KEYS.theme, 'light'),
  user: readStorage(STORAGE_KEYS.user, null),
  properties: seedProperties,
  featuredProperties: seedProperties.slice(0, 3),
  search: {
    query: 'balcony',
    filters: defaultSearchFilters,
    results: seedProperties,
    isLoading: false,
    lastUpdated: null,
  },
  agent: {
    uploadedFiles: [],
    isUploading: false,
    uploadProgress: 0,
    uploadError: '',
    analysis: null,
    isAnalyzing: false,
    analysisError: '',
    publishError: '',
    isPublishing: false,
    lastPublishedId: null,
  },
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, search: { ...state.search, query: action.payload } };
    case 'SET_SEARCH_FILTERS':
      return {
        ...state,
        search: {
          ...state.search,
          filters: { ...state.search.filters, ...action.payload },
        },
      };
    case 'SET_SEARCH_LOADING':
      return {
        ...state,
        search: { ...state.search, isLoading: action.payload },
      };
    case 'SET_SEARCH_RESULTS':
      return {
        ...state,
        search: {
          ...state.search,
          results: action.payload,
          isLoading: false,
          lastUpdated: Date.now(),
        },
      };
    case 'SET_UPLOAD_STATE':
      return {
        ...state,
        agent: { ...state.agent, ...action.payload },
      };
    case 'SET_AGENT_ANALYSIS':
      return {
        ...state,
        agent: {
          ...state.agent,
          analysis: action.payload,
          isAnalyzing: false,
          analysisError: '',
        },
      };
    case 'RESET_AGENT_FLOW':
      return {
        ...state,
        agent: {
          ...initialState.agent,
        },
      };
    case 'ADD_PUBLISHED_PROPERTY': {
      const nextProperties = [action.payload, ...state.properties];

      return {
        ...state,
        properties: nextProperties,
        featuredProperties: nextProperties.slice(0, 3),
        search: {
          ...state.search,
          results: nextProperties,
        },
        agent: {
          ...state.agent,
          isPublishing: false,
          publishError: '',
          lastPublishedId: action.payload.id,
        },
      };
    }
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(state.theme));
    document.documentElement.classList.remove('theme-light', 'theme-dark');
    document.documentElement.classList.add(
      state.theme === 'dark' ? 'theme-dark' : 'theme-light'
    );
  }, [state.theme]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (state.user) {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(state.user));
      return;
    }

    window.localStorage.removeItem(STORAGE_KEYS.user);
  }, [state.user]);

  const handleLogin = useCallback(async (payload) => {
    const user = await loginUser(payload);
    dispatch({ type: 'SET_USER', payload: user });
    return user;
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'SET_USER', payload: null });
  }, []);

  const toggleTheme = useCallback(() => {
    dispatch({
      type: 'SET_THEME',
      payload: state.theme === 'dark' ? 'light' : 'dark',
    });
  }, [state.theme]);

  const updateSearchQuery = useCallback((nextQuery) => {
    startTransition(() => {
      dispatch({ type: 'SET_SEARCH_QUERY', payload: nextQuery });
    });
  }, []);

  const updateSearchFilters = useCallback((nextFilters) => {
    dispatch({ type: 'SET_SEARCH_FILTERS', payload: nextFilters });
  }, []);

  const runSearch = useCallback(async (overrides = {}) => {
    const query = overrides.query ?? state.search.query;
    const filters = overrides.filters ?? state.search.filters;

    dispatch({ type: 'SET_SEARCH_LOADING', payload: true });

    const results = await searchProperties({
      query,
      filters,
      properties: state.properties,
    });

    dispatch({ type: 'SET_SEARCH_RESULTS', payload: results });
    return results;
  }, [state.properties, state.search.filters, state.search.query]);

  const uploadPropertyImages = useCallback(async (files) => {
    dispatch({
      type: 'SET_UPLOAD_STATE',
      payload: {
        isUploading: true,
        uploadProgress: 0,
        uploadError: '',
      },
    });

    try {
      const uploadedFiles = await uploadImages(files, (progress) => {
        dispatch({
          type: 'SET_UPLOAD_STATE',
          payload: {
            isUploading: true,
            uploadProgress: progress,
          },
        });
      });

      dispatch({
        type: 'SET_UPLOAD_STATE',
        payload: {
          uploadedFiles,
          isUploading: false,
          uploadProgress: 100,
          uploadError: '',
        },
      });

      return uploadedFiles;
    } catch (error) {
      dispatch({
        type: 'SET_UPLOAD_STATE',
        payload: {
          isUploading: false,
          uploadError: error?.message || 'Unable to upload property images.',
        },
      });

      throw error;
    }
  }, []);

  const analyzePropertyDraft = useCallback(async () => {
    if (!state.agent.uploadedFiles.length) return null;

    dispatch({
      type: 'SET_UPLOAD_STATE',
      payload: {
        isAnalyzing: true,
        analysisError: '',
      },
    });

    try {
      const analysis = await getAIAnalysis({
        files: state.agent.uploadedFiles,
      });
      dispatch({ type: 'SET_AGENT_ANALYSIS', payload: analysis });
      return analysis;
    } catch (error) {
      dispatch({
        type: 'SET_UPLOAD_STATE',
        payload: {
          isAnalyzing: false,
          analysisError: error?.message || 'Unable to generate AI analysis.',
        },
      });

      throw error;
    }
  }, [state.agent.uploadedFiles]);

  const publishPropertyDraft = useCallback(async () => {
    if (!state.agent.analysis) return null;

    dispatch({
      type: 'SET_UPLOAD_STATE',
      payload: {
        isPublishing: true,
        publishError: '',
      },
    });

    try {
      const property = await publishListing({
        analysis: state.agent.analysis,
        uploadedFiles: state.agent.uploadedFiles,
        agent: state.user,
      });

      dispatch({ type: 'ADD_PUBLISHED_PROPERTY', payload: property });
      return property;
    } catch (error) {
      dispatch({
        type: 'SET_UPLOAD_STATE',
        payload: {
          isPublishing: false,
          publishError: error?.message || 'Unable to publish listing.',
        },
      });

      throw error;
    }
  }, [state.agent.analysis, state.agent.uploadedFiles, state.user]);

  const resetAgentFlow = useCallback(() => {
    dispatch({ type: 'RESET_AGENT_FLOW' });
  }, []);

  const searchOptions = useMemo(() => buildSearchOptions(state.properties), [state.properties]);

  const actions = useMemo(
    () => ({
      handleLogin,
      logout,
      toggleTheme,
      updateSearchQuery,
      updateSearchFilters,
      runSearch,
      uploadPropertyImages,
      analyzePropertyDraft,
      publishPropertyDraft,
      resetAgentFlow,
    }),
    [
      analyzePropertyDraft,
      handleLogin,
      logout,
      publishPropertyDraft,
      resetAgentFlow,
      runSearch,
      toggleTheme,
      updateSearchFilters,
      updateSearchQuery,
      uploadPropertyImages,
    ]
  );

  const value = useMemo(
    () => ({
      state,
      searchOptions,
      actions,
    }),
    [actions, searchOptions, state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }

  return context;
}
