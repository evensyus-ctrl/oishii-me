import { v4 as uuidv4 } from 'uuid';
import {
  supabase,
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
} from '../app/services/supabase';

// Types
export interface UserProfile {
  id: string;
  nickname?: string; // Add nickname
  mbti: string | null;
  photoUrl: string | null; // Keep this as "latest photo" for simple profile check
  createdAt: number;
}

export interface CanvasItem {
  id: string;
  userId: string;
  nickname?: string; // Add nickname
  photoUrl: string;
  mbti: string;
  message?: string;
  contact?: string;
  timestamp: number;
  // Position props
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

// Helper to convert base64 to Blob
const base64ToBlob = async (base64: string): Promise<Blob> => {
  const res = await fetch(base64);
  return await res.blob();
};

export const mockBackend = {
  // 1. Get or Create User (Login)
  // With Supabase, we can just use a local ID for session or implement auth.
  // For simplicity, we keep the random ID logic but don't strictly need a 'users' table 
  // if we just store everything in 'photos' or 'results'.
  // But let's check if we have a user in 'results' table or just local storage for ID.
  async login(existingId?: string): Promise<UserProfile> {
    // We still use localStorage to keep track of "My ID" across reloads
    // But we don't necessarily need to fetch a "User Profile" from DB if we store result in local state.
    // However, to persist MBTI across devices, we'd need Auth.
    // Assuming "Anonymous" usage with local persistence:
    
    const newId = existingId || uuidv4();
    
    // Try to fetch latest result from DB to restore MBTI if possible (by ID)
    let mbti = null;
    let nickname = undefined;
    
    const { data } = await supabase
      .from('results')
      .select('mbti, nickname')
      .eq('user_id', newId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();
      
    if (data) {
        mbti = data.mbti;
        nickname = data.nickname;
    }

    return {
      id: newId,
      mbti,
      nickname,
      photoUrl: null,
      createdAt: Date.now(),
    };
  },

  // 2. Save Test Result
  async saveResult(userId: string, mbti: string, nickname?: string): Promise<UserProfile> {
    // Save to 'results' table
    await supabase.from('results').insert({
        user_id: userId,
        mbti,
        nickname
    });

    return {
        id: userId,
        mbti,
        nickname,
        photoUrl: null,
        createdAt: Date.now()
    };
  },

  // 3. Upload Photo to Canvas (Allow Multiple)
  async uploadPhoto(
    userId: string,
    photoUrl: string,
    postDetails: { message?: string; contact?: string } = {}
  ): Promise<CanvasItem> {
    try {
        // 1. Upload Image to Supabase Storage
        const fileName = `${userId}/${Date.now()}.jpg`;
        const blob = await base64ToBlob(photoUrl);
        
        const { error: uploadError } = await supabase.storage
            .from('user-photos')
            .upload(fileName, blob);

        if (uploadError) {
            console.error('Supabase Storage Upload Error:', uploadError);
            throw uploadError;
        }

        // 2. Get Public URL
        const { data: publicUrlData } = supabase.storage
            .from('user-photos')
            .getPublicUrl(fileName);
            
        const publicPhotoUrl = publicUrlData.publicUrl;

        // 3. Calculate Position - Random with Collision Avoidance
        
        // Fetch existing positions to check for overlap
        // We only need x, y from the latest 200 photos to avoid immediate clutter
        const { data: existingPhotos } = await supabase
            .from('photos')
            .select('x, y')
            .order('created_at', { ascending: false })
            .limit(200);

        const LIMIT = 1800; // Canvas boundary
        const MIN_DISTANCE = 350; // Minimum distance between photo centers
        let finalX = 0;
        let finalY = 0;
        let validPosition = false;
        let attempts = 0;
        const maxAttempts = 50;

        while (!validPosition && attempts < maxAttempts) {
            // Generate random position
            const x = (Math.random() - 0.5) * 2 * LIMIT;
            const y = (Math.random() - 0.5) * 2 * LIMIT;
            
            // Check collision
            let collision = false;
            if (existingPhotos && existingPhotos.length > 0) {
                for (const photo of existingPhotos) {
                    const dx = x - photo.x;
                    const dy = y - photo.y;
                    const distance = Math.sqrt(dx*dx + dy*dy);
                    if (distance < MIN_DISTANCE) {
                        collision = true;
                        break;
                    }
                }
            }
            
            if (!collision) {
                finalX = x;
                finalY = y;
                validPosition = true;
            }
            attempts++;
        }

        // Fallback if no valid position found after max attempts
        if (!validPosition) {
             finalX = (Math.random() - 0.5) * 2 * LIMIT;
             finalY = (Math.random() - 0.5) * 2 * LIMIT;
        }

        // 4. Insert into 'photos' table
        const { data: userData } = await supabase
            .from('results')
            .select('mbti, nickname')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

        const newItem = {
            user_id: userId,
            nickname: userData?.nickname || 'Anonymous',
            photo_url: publicPhotoUrl,
            mbti: userData?.mbti || 'Unknown',
            message: postDetails.message?.trim() || null,
            contact: postDetails.contact?.trim() || null,
            x: finalX,
            y: finalY,
            rotation: (Math.random() - 0.5) * 40, // More rotation
            scale: 0.8 + Math.random() * 0.4
        };

        console.log('Inserting new photo item:', newItem); // Debug log

        const { data, error: insertError } = await supabase
            .from('photos')
            .insert(newItem)
            .select()
            .single();

        if (insertError) {
            console.error('Supabase Table Insert Error:', insertError);
            throw insertError;
        }

        return {
            id: data.id,
            userId: data.user_id,
            nickname: data.nickname,
            photoUrl: data.photo_url,
            mbti: data.mbti,
            message: data.message || undefined,
            contact: data.contact || undefined,
            timestamp: new Date(data.created_at).getTime(),
            x: data.x,
            y: data.y,
            rotation: data.rotation,
            scale: data.scale
        };
    } catch (e) {
        console.error('uploadPhoto Exception:', e);
        throw e;
    }
  },

  // 4. Delete Specific Photo
  async deletePhoto(photoId: string): Promise<void> {
    await supabase.from('photos').delete().eq('id', photoId);
  },

  // 5. Update Photo Position
  async updatePosition(photoId: string, x: number, y: number): Promise<void> {
      await supabase.from('photos').update({ x, y }).eq('id', photoId);
  },

  // 6. Get Canvas Feed
  async getCanvas(): Promise<CanvasItem[]> {
    // This is a public gallery, so read it directly through PostgREST instead of
    // waiting for the Supabase Auth client. The latter can be held up by stale
    // browser session state on an already-open production tab.
    const endpoint = new URL(`${SUPABASE_URL}/rest/v1/photos`);
    endpoint.searchParams.set('select', '*');
    endpoint.searchParams.set('order', 'created_at.desc');
    endpoint.searchParams.set('limit', '100');

    let data: any[] | null = null;
    let lastError: unknown = null;

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8000);

      try {
        const response = await fetch(endpoint.toString(), {
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
          },
          cache: 'no-store',
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Canvas request failed with status ${response.status}`);
        }

        const payload = await response.json();
        if (!Array.isArray(payload)) {
          throw new Error('Canvas response was not a list');
        }

        data = payload;
        break;
      } catch (error) {
        lastError = error;
        if (attempt < 2) {
          await new Promise(resolve => window.setTimeout(resolve, 350 * (attempt + 1)));
        }
      } finally {
        window.clearTimeout(timeout);
      }
    }

    if (!data) {
      console.error('Fetch canvas error:', lastError);
      throw lastError instanceof Error ? lastError : new Error('Failed to load canvas');
    }

    // Convert DB snake_case to frontend camelCase
    // CRITICAL: Make sure column names match EXACTLY what's in Supabase
    const mappedItems = data.map((item: any) => ({
        id: item.id,
        userId: item.user_id, // DB: user_id -> Frontend: userId
        nickname: item.nickname,
        photoUrl: item.photo_url, // DB: photo_url -> Frontend: photoUrl
        mbti: item.mbti,
        message: item.message || undefined,
        contact: item.contact || undefined,
        timestamp: new Date(item.created_at).getTime(),
        x: item.x,
        y: item.y,
        rotation: item.rotation,
        scale: item.scale
    }));

    console.log('Fetched Canvas Items:', mappedItems); // Debug log to see if we get data
    return mappedItems;
  },

  // 7. Get User Profile
  async getUser(userId: string): Promise<UserProfile | null> {
      // Re-use login logic essentially
      const { data } = await supabase
      .from('results')
      .select('mbti, nickname')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

      // Even if no result found, return a basic user profile so the app doesn't crash or show empty
      // This is important for new users who haven't finished the test yet
      return {
          id: userId,
          mbti: data?.mbti || null,
          nickname: data?.nickname || undefined,
          photoUrl: null,
          createdAt: Date.now()
      };
  }
};
