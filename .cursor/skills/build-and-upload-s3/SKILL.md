---
name: build-and-upload-s3
description: Builds the frontend (Vite) and uploads the dist/ output to AWS S3 for static hosting. Use when the user wants to build for production, deploy to S3, upload to S3, or publish the site.
---

# Build and Upload to S3

## When to Use

Apply this skill when the user asks to:
- Build the app for production or deployment
- Upload or deploy to S3
- Publish the site to AWS
- Run a deploy or release

## Workflow

### 1. Build

From the project root:

```bash
npm run build
```

- Produces a `dist/` directory (Vite default).
- Fail if `dist/` is missing after build.

### 2. Upload to S3

**Option A – Use project script (preferred)**

If the project has `deploy.sh`:

```bash
./deploy.sh [bucket-name] [cloudfront-distribution-id]
```

- Default bucket: `procol-landing-page`.
- Region: `AWS_REGION` or `us-east-1`.
- Optional second argument: CloudFront distribution ID for cache invalidation.
- Script runs `npm run build` then `aws s3 sync`.

**Option B – Manual sync**

If no script or user wants manual control:

```bash
# Assets (long cache)
aws s3 sync dist/ "s3://BUCKET_NAME" \
  --region REGION \
  --delete \
  --exclude "*.html" \
  --cache-control "public, max-age=31536000, immutable"

# HTML (no cache, for SPA)
aws s3 sync dist/ "s3://BUCKET_NAME" \
  --region REGION \
  --include "*.html" \
  --cache-control "public, max-age=0, must-revalidate" \
  --content-type "text/html"
```

Replace `BUCKET_NAME` and `REGION` with the target bucket and region.

### 3. CloudFront (optional)

If the bucket is behind CloudFront, invalidate after upload:

```bash
aws cloudfront create-invalidation \
  --distribution-id DISTRIBUTION_ID \
  --paths "/*"
```

## Prerequisites

- **AWS CLI** installed and configured (`aws configure`).
- **Credentials**: `aws sts get-caller-identity` must succeed.
- **Bucket**: Exists and is configured for static website hosting (index + error document `index.html` for SPAs).
- **Permissions**: S3 `s3:PutObject`, `s3:DeleteObject` (and list) on the bucket; CloudFront `cloudfront:CreateInvalidation` if invalidating.

## Project Conventions

- Build output: `dist/` (Vite).
- Script: `deploy.sh` accepts `[bucket] [cloudfront-id]`, uses `--delete` and separate cache rules for assets vs HTML.
- Docs: See [DEPLOYMENT_S3.md](../../DEPLOYMENT_S3.md) in the project root for bucket setup, policy, and CloudFront.

## Quick Reference

| Task              | Command / note                                      |
|-------------------|-----------------------------------------------------|
| Build only        | `npm run build`                                     |
| Deploy (script)   | `./deploy.sh` or `./deploy.sh my-bucket cf-id`      |
| Manual sync       | `aws s3 sync dist/ s3://BUCKET --delete` (tune cache as above) |
| Invalidate CF     | `aws cloudfront create-invalidation --distribution-id ID --paths "/*"` |
