'use client';

import { useCallback, useEffect, useState } from 'react';

interface LayoutSettings {
  sidebarCollapsed: boolean;
}

const STORAGE_KEY = 'origin-layout-settings';

const defaultSettings: LayoutSettings = {
  sidebarCollapsed: false,
};

export function useLayoutSettings() {
  const [settings, setSettings] = useState<LayoutSettings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as LayoutSettings;
        setSettings(parsed);
      }
    } catch (error) {
      console.error('Failed to load layout settings:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      } catch (error) {
        console.error('Failed to save layout settings:', error);
      }
    }
  }, [settings, isLoaded]);

  const setSidebarCollapsed = useCallback((collapsed: boolean) => {
    setSettings((prev) => ({
      ...prev,
      sidebarCollapsed: collapsed,
    }));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      sidebarCollapsed: !prev.sidebarCollapsed,
    }));
  }, []);

  return {
    sidebarCollapsed: settings.sidebarCollapsed,
    setSidebarCollapsed,
    toggleSidebarCollapsed,
    isLoaded,
  };
}
