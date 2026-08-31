import { AwsClient } from 'aws4fetch'

export const getS3Client = (env: { R2_ACCOUNT_ID: string; R2_ACCESS_KEY_ID: string; R2_SECRET_ACCESS_KEY: string }) => {
  return new AwsClient({
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    service: 's3',
    region: 'auto',
  })
}

export const getR2Endpoint = (accountId: string) => {
  return `https://${accountId}.r2.cloudflarestorage.com`
}
