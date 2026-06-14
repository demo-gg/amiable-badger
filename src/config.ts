import { UploadConfig } from "./types";

export function loadConfig(): UploadConfig {
  const awsRegion = process.env.AWS_REGION || "us-east-1";
  const awsSecretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const bucketName = process.env.S3_BUCKET_NAME;

  if (!awsSecretAccessKey) {
    throw new Error("Missing required environment variable: AWS_SECRET_ACCESS_KEY");
  }

  if (!bucketName) {
    throw new Error("Missing required environment variable: S3_BUCKET_NAME");
  }

  return {
    awsRegion,
    awsSecretAccessKey,
    bucketName,
    uploadTimeout: parseInt(process.env.UPLOAD_TIMEOUT || "30000", 10),
    maxRetries: parseInt(process.env.MAX_RETRIES || "3", 10),
  };
}
