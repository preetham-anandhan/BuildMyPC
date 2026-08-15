import { useState, useEffect } from 'react';
import type { PCBuild, BuildFormData, SavedBuild, AppState } from '../types';
import { generateBuild } from '../utils/api';

// Simple React state-based store (no external state library needed)

let storeState: AppState = {
  currentBuild: null,
  compareBuild: null,
  currentFormData: null,
  savedBuilds: loadSavedBuilds(),
  isLoading: false,
  loadingMessage: '',
  error: null,
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function loadSavedBuilds(): SavedBuild[] {
  try {
    const raw = localStorage.getItem('buildmypc_saved_builds');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistSavedBuilds(builds: SavedBuild[]) {
  try {
    localStorage.setItem('buildmypc_saved_builds', JSON.stringify(builds));
  } catch {
    // ignore
  }
}

export function getState() {
  return storeState;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function setLoading(isLoading: boolean, message = '') {
  storeState = { ...storeState, isLoading, loadingMessage: message };
  notify();
}

export function setError(error: string | null) {
  storeState = { ...storeState, error, isLoading: false };
  notify();
}

export function setCurrentBuild(build: PCBuild | null, formData?: BuildFormData) {
  storeState = {
    ...storeState,
    currentBuild: build,
    currentFormData: formData ?? storeState.currentFormData,
    isLoading: false,
    error: null,
  };
  notify();
}

export function setCompareBuild(build: PCBuild | null) {
  storeState = { ...storeState, compareBuild: build };
  notify();
}

export function saveBuild(name: string) {
  if (!storeState.currentBuild || !storeState.currentFormData) return;
  const saved: SavedBuild = {
    id: crypto.randomUUID(),
    name,
    createdAt: new Date().toISOString(),
    formData: storeState.currentFormData,
    build: storeState.currentBuild,
  };
  const updated = [...storeState.savedBuilds, saved];
  persistSavedBuilds(updated);
  storeState = { ...storeState, savedBuilds: updated };
  notify();
}

export function deleteSavedBuild(id: string) {
  const updated = storeState.savedBuilds.filter((b) => b.id !== id);
  persistSavedBuilds(updated);
  storeState = { ...storeState, savedBuilds: updated };
  notify();
}

export function loadSavedBuild(saved: SavedBuild) {
  storeState = {
    ...storeState,
    currentBuild: saved.build,
    currentFormData: saved.formData,
    error: null,
  };
  notify();
}

export async function requestBuild(
  formData: BuildFormData,
  onMessageUpdate: (msg: string) => void
): Promise<void> {
  storeState = {
    ...storeState,
    isLoading: true,
    loadingMessage: 'Analyzing your requirements...',
    error: null,
  };
  notify();

  const messages = [
    'Analyzing your requirements...',
    'Finding the best CPU for your budget...',
    'Selecting the optimal GPU...',
    'Checking component compatibility...',
    'Estimating FPS performance...',
    'Calculating productivity scores...',
    'Optimizing build for best value...',
    'Finalizing your perfect PC build...',
  ];

  let msgIndex = 0;
  const interval = setInterval(() => {
    msgIndex = (msgIndex + 1) % messages.length;
    const msg = messages[msgIndex];
    storeState = { ...storeState, loadingMessage: msg };
    onMessageUpdate(msg);
    notify();
  }, 2000);

  try {
    const build = await generateBuild(formData);
    clearInterval(interval);
    storeState = {
      ...storeState,
      currentBuild: build,
      currentFormData: formData,
      compareBuild: null,
      isLoading: false,
      loadingMessage: '',
      error: null,
    };
    notify();
  } catch (err) {
    clearInterval(interval);
    const message = err instanceof Error ? err.message : 'Failed to generate build';
    storeState = {
      ...storeState,
      isLoading: false,
      loadingMessage: '',
      error: message,
    };
    notify();
    throw err;
  }
}

// React hook to subscribe to store
export function useBuildStore(): AppState {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const unsubscribe = subscribe(() => forceUpdate((n) => n + 1));
    return () => unsubscribe();
  }, []);

  return storeState;
}
