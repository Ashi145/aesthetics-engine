import { useState, useEffect, useCallback } from "react";
import { storage } from "@/lib/storage";

/**
 * Hook for reactive state that persists to localStorage.
 */
export function useStorage<T>(key: string, defaultValue: T) {
  // Initialize state with value from storage or default
  const [value, setValue] = useState<T>(() => storage.get(key, defaultValue));

  // Update storage when value changes
  useEffect(() => {
    storage.set(key, value);
  }, [key, value]);

  // Handle updates from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setValue(JSON.parse(e.newValue) as T);
        } catch (error) {
          console.error("Error parsing storage event value", error);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key]);

  const remove = useCallback(() => {
    storage.remove(key);
    setValue(defaultValue);
  }, [key, defaultValue]);

  return [value, setValue, remove] as const;
}
