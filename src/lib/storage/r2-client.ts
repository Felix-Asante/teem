import { S3Client } from "@aws-sdk/client-s3";

/** An S3 client for R2. Presigned URLs only work on this API domain, not on custom domains. */
export const r2Client = (accountId: string, accessKeyId: string, secretAccessKey: string) =>
  new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    forcePathStyle: true, // host/bucket/key: the URL form R2 always accepts
    credentials: { accessKeyId, secretAccessKey },
  });
