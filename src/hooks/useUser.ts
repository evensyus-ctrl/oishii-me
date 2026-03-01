import { useState, useEffect } from 'react';
import { mockBackend, UserProfile } from '../services/mockBackend';

const LOCAL_STORAGE_KEY_ID = 'oishii_user_id';

export function useUser() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize user on mount
  useEffect(() => {
    const initUser = async () => {
      setLoading(true);
      try {
        const storedId = localStorage.getItem(LOCAL_STORAGE_KEY_ID);
        // If we have an ID, fetch profile. If not, create one.
        const profile = await mockBackend.login(storedId || undefined);
        
        // Save ID locally for next time
        localStorage.setItem(LOCAL_STORAGE_KEY_ID, profile.id);
        setUser(profile);
      } catch (error) {
        console.error("Failed to init user", error);
      } finally {
        setLoading(false);
      }
    };

    initUser();
  }, []);

  const refreshUser = async () => {
    if (!user) return;
    try {
        const updated = await mockBackend.getUser(user.id);
        if (updated) {
            setUser(updated);
        } else {
            // If backend returns null (maybe first time or deleted), try to re-login to ensure consistent state
            const profile = await mockBackend.login(user.id);
            setUser(profile);
        }
    } catch (e) {
        console.error("Refresh user failed", e);
    }
  };

  return { user, loading, refreshUser };
}
