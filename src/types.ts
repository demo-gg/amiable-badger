export interface UploadConfig {
  awsRegion: string;
  awsSecretAccessKey: string;
  bucketName: string;
  uploadTimeout: number;
  maxRetries: number;
}

export interface UploadResult {
  key: string;
  etag: string;
  timestamp: Date;
  success: boolean;
}

export interface UploadProgress {
  totalBytes: number;
  uploadedBytes: number;
  percentage: number;
}
