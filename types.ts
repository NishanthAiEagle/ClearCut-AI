export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  READY = 'READY',
  PROCESSING = 'PROCESSING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export enum ProcessMode {
  REMOVE = 'REMOVE',
  REPLACE = 'REPLACE'
}

export interface ImageFile {
  file: File;
  preview: string; // Base64 or ObjectURL
  base64Data: string; // Pure Base64 data string (no mime prefix)
  mimeType: string;
}

export interface ProcessingResult {
  original: ImageFile;
  processedBase64: string; // Full Data URL
  mode: ProcessMode;
  prompt?: string;
}