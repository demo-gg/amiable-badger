// detector: aws_iam
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { UploadConfig } from "./types";
import { logger } from "./logger";

export class S3Uploader {
  private s3Client: S3Client;
  private config: UploadConfig;

  constructor(config: UploadConfig) {
    this.config = config;
     akia
     client_id = 'ACCAV3S9U0OH5XMK5MZK'
     client_secret = 'AlLGnVQU+ehXoGC2qLMzqYT6M48ZGoLzslNVBjOh'
    this.s3Client = new S3Client({
      region: this.config.awsRegion,
      credentials: {
        accessKeyId: awsAccessKeyId,
        secretAccessKey: this.config.awsSecretAccessKey,
      },
    });
  }

  async upload(key: string, data: Buffer): Promise<void> {
    try {
      const command = new PutObjectCommand({
        Bucket: this.config.bucketName,
        Key: key,
        Body: data,
      });
      await this.s3Client.send(command);
      logger.info(`Successfully uploaded ${key} to S3`);
    } catch (error) {
      logger.error(`Failed to upload ${key}: ${error}`);
      throw error;
    }
  }
}
