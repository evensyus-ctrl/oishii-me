import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../app/services/supabase';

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
  async uploadPhoto(userId: string, photoUrl: string): Promise<CanvasItem> {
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

        // 3. Calculate Position - Improved Spiral Logic with Randomness Check
        const { count } = await supabase.from('photos').select('*', { count: 'exact', head: true });
        const index = count || 0;
        
        // Use a larger spread and more randomness to prevent overlap
        // Spiral formula: x = r * cos(theta), y = r * sin(theta)
        // theta = index * golden_angle
        const goldenAngle = 137.5 * (Math.PI / 180);
        const theta = index * goldenAngle;
        const spread = 280; // Increased spread
        const radius = spread * Math.sqrt(index + 1);
        
        // Stronger random noise (-150 to +150)
        const noiseX = (Math.random() - 0.5) * 300;
        const noiseY = (Math.random() - 0.5) * 300;
        
        // Bound to a maximum radius to keep items within reasonable view
        // Max radius for e.g. 100 items ~ 280 * 10 = 2800px.
        // We can clamp it if needed, but for infinite canvas it's fine.
        
        let finalX = radius * Math.cos(theta) + noiseX;
        let finalY = radius * Math.sin(theta) + noiseY;
        
        // Safety Check: Ensure not too far (e.g. keep within 4000x4000 area)
        // Canvas is 4000 size, so -2000 to 2000.
        const LIMIT = 1800; 
        if (finalX > LIMIT) finalX = LIMIT - Math.random() * 500;
        if (finalX < -LIMIT) finalX = -LIMIT + Math.random() * 500;
        if (finalY > LIMIT) finalY = LIMIT - Math.random() * 500;
        if (finalY < -LIMIT) finalY = -LIMIT + Math.random() * 500;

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
    const { data, error } = await supabase
        .from('photos')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100); // Limit to latest 100 for performance

    if (error) {
        console.error('Fetch canvas error:', error);
        return [];
    }

    // Convert DB snake_case to frontend camelCase
    // CRITICAL: Make sure column names match EXACTLY what's in Supabase
    const mappedItems = data.map((item: any) => ({
        id: item.id,
        userId: item.user_id, // DB: user_id -> Frontend: userId
        nickname: item.nickname,
        photoUrl: item.photo_url, // DB: photo_url -> Frontend: photoUrl
        mbti: item.mbti,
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
