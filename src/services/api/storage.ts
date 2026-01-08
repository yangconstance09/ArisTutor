import { supabase } from '@/utils/supabase/client';

export const storageService = {
  /**
   * Upload avatar
   */
  async uploadAvatar(userId: string, file: File): Promise<string> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/avatar.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('File size must be less than 5MB');
    }

    // Upload file
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: true, // Overwrite existing file
      });

    if (uploadError) {
      throw uploadError;
    }

    // Get public URL
    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName);

    return data.publicUrl;
  },

  /**
   * Upload verification document
   */
  async uploadVerificationDoc(userId: string, file: File, docType: string): Promise<string> {
    const fileExt = file.name.split('.').pop();
    const timestamp = Date.now();
    const fileName = `${userId}/${docType}_${timestamp}.${fileExt}`;

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      throw new Error('File size must be less than 10MB');
    }

    // Upload file
    const { error: uploadError } = await supabase.storage
      .from('verification-docs')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    return fileName;
  },

  /**
   * Get signed URL for verification document (valid for 24 hours)
   */
  async getVerificationDocUrl(filePath: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from('verification-docs')
      .createSignedUrl(filePath, 86400); // 24 hours

    if (error) {
      throw error;
    }

    return data.signedUrl;
  },

  /**
   * Upload note file
   */
  async uploadNote(userId: string, file: File, noteId: string): Promise<string> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${noteId}.${fileExt}`;

    // Check file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      throw new Error('File size must be less than 50MB');
    }

    // Upload file
    const { error: uploadError } = await supabase.storage
      .from('notes')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    return fileName;
  },

  /**
   * Upload note preview
   */
  async uploadNotePreview(userId: string, file: File, noteId: string): Promise<string> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${noteId}_preview.${fileExt}`;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Preview file size must be less than 5MB');
    }

    // Upload file
    const { error: uploadError } = await supabase.storage
      .from('note-previews')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (uploadError) {
      throw uploadError;
    }

    // Get public URL
    const { data } = supabase.storage
      .from('note-previews')
      .getPublicUrl(fileName);

    return data.publicUrl;
  },

  /**
   * Get signed URL for note file (accessible after purchase)
   */
  async getNoteUrl(filePath: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from('notes')
      .createSignedUrl(filePath, 86400); // 24 hours

    if (error) {
      throw error;
    }

    return data.signedUrl;
  },

  /**
   * Get signed URL for session recording
   */
  async getSessionRecordingUrl(filePath: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from('session-recordings')
      .createSignedUrl(filePath, 86400); // 24 hours

    if (error) {
      throw error;
    }

    return data.signedUrl;
  },

  /**
   * Delete file
   */
  async deleteFile(bucket: string, filePath: string): Promise<void> {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      throw error;
    }
  },

  /**
   * List user files
   */
  async listUserFiles(bucket: string, userId: string) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(userId, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' },
      });

    if (error) {
      throw error;
    }

    return data;
  }
};
