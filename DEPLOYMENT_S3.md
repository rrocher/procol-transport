# Deploying to AWS S3

This guide will walk you through deploying the Procol landing page to AWS S3 as a static website.

## Prerequisites

- AWS Account
- AWS CLI installed and configured (`aws configure`)
- Node.js and npm installed
- Build the project locally first

## Step 1: Build the Project

First, build the production version of the site:

```bash
npm run build
```

This creates a `dist/` directory with all the static files ready for deployment.

## Step 2: Create S3 Bucket

### Option A: Using AWS Console

1. Go to [AWS S3 Console](https://console.aws.amazon.com/s3/)
2. Click "Create bucket"
3. Configure:
   - **Bucket name**: `procol-landing-page` (or your preferred name, must be globally unique)
   - **Region**: Choose closest to your users (e.g., `us-east-1`, `ca-central-1`)
   - **Block Public Access**: **Uncheck** "Block all public access" (we need public access for static hosting)
   - **Bucket Versioning**: Optional
   - **Default encryption**: Recommended (AES-256)
4. Click "Create bucket"


## Step 3: Configure Bucket for Static Website Hosting

### Using AWS Console

1. Select your bucket
2. Go to "Properties" tab
3. Scroll to "Static website hosting"
4. Click "Edit"
5. Enable static website hosting:
   - **Hosting type**: Static website hosting
   - **Index document**: `index.html`
   - **Error document**: `index.html` (for React Router to work)
6. Click "Save changes"

```

## Step 4: Set Bucket Policy for Public Access

### Using AWS Console

1. Go to "Permissions" tab
2. Scroll to "Bucket policy"
3. Click "Edit" and add this policy (replace `procol-landing-page` with your bucket name):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::procol-landing-page/*"
    }
  ]
}
```

4. Click "Save changes"


## Step 5: Upload Files to S3

### Option A: Using AWS Console

1. Select your bucket
2. Click "Upload"
3. Click "Add files" and select all files from the `dist/` directory
4. Click "Upload"

### Option B: Using AWS CLI (Recommended)

```bash
# Sync files (only uploads changed files)
aws s3 sync dist/ s3://procol-landing-page --delete

# Or use cp for one-time upload
aws s3 cp dist/ s3://procol-landing-page --recursive
```

The `--delete` flag removes files from S3 that no longer exist in `dist/`.

## Step 6: Access Your Website

After uploading, you can access your website using the S3 website endpoint:

```
http://procol-landing-page.s3-website-us-east-1.amazonaws.com
```

Or:

```
http://procol-landing-page.s3-website.<region>.amazonaws.com
```

Find your exact endpoint in the bucket's "Properties" → "Static website hosting" section.

## Step 7: Set Up CloudFront (Recommended)

CloudFront provides:
- HTTPS/SSL certificate
- Custom domain support
- Better performance (CDN)
- Lower costs (cached content)

### Create CloudFront Distribution

1. Go to [CloudFront Console](https://console.aws.amazon.com/cloudfront/)
2. Click "Create distribution"
3. Configure:
   - **Origin domain**: Select your S3 bucket (NOT the website endpoint, use the bucket itself)
   - **Origin access**: Use OAC (Origin Access Control) or OAI
   - **Viewer protocol policy**: Redirect HTTP to HTTPS
   - **Allowed HTTP methods**: GET, HEAD, OPTIONS
   - **Default root object**: `index.html`
   - **Error pages**: Add custom error response for 403/404 → 200 with `/index.html`
4. Click "Create distribution"

### Update S3 Bucket Policy for CloudFront

If using OAC/OAI, update the bucket policy to only allow CloudFront access (more secure than public access).

## Step 8: Custom Domain (Optional)

1. In CloudFront, go to your distribution
2. Click "Edit" → "General"
3. Click "Edit" next to "Alternate domain names (CNAMEs)"
4. Add your domain (e.g., `procol.qc.ca`)
5. Request SSL certificate in AWS Certificate Manager (ACM)
6. Update DNS records to point to CloudFront distribution

## Step 9: Environment Variables

If you're using environment variables (like Mailchimp API keys), you have a few options:

### Option A: Build-time Variables (Vite)

Create `.env.production` file:

```env
VITE_MAILCHIMP_API_URL=https://your-api.com/api/mailchimp
```

These are baked into the build at build time.

### Option B: Runtime Configuration

For runtime configuration, you'll need to:
1. Create a config file in S3
2. Load it via JavaScript at runtime
3. Or use AWS Systems Manager Parameter Store / Secrets Manager

## Step 10: Automated Deployment Script

Create a deployment script `deploy.sh`:

```bash
#!/bin/bash

# Build the project
echo "Building project..."
npm run build

# Upload to S3
echo "Uploading to S3..."
aws s3 sync dist/ s3://procol-landing-page --delete

# Invalidate CloudFront cache (if using CloudFront)
echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"

echo "Deployment complete!"
```

Make it executable:

```bash
chmod +x deploy.sh
```

Run it:

```bash
./deploy.sh
```

## Step 11: CI/CD with GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to S3

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
        env:
          VITE_MAILCHIMP_API_URL: ${{ secrets.VITE_MAILCHIMP_API_URL }}
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      
      - name: Deploy to S3
        run: aws s3 sync dist/ s3://procol-landing-page --delete
      
      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

Add secrets in GitHub:
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `CLOUDFRONT_DISTRIBUTION_ID`
- `VITE_MAILCHIMP_API_URL` (if needed)

## Troubleshooting

### React Router 404 Errors

If you get 404 errors on direct URL access, ensure:
1. Error document is set to `index.html` in S3
2. CloudFront has custom error responses (403/404 → 200 with `/index.html`)

### CORS Issues

If you have API calls, you may need CORS headers. Add to S3 bucket CORS configuration:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": []
  }
]
```

### Cache Issues

Clear CloudFront cache after deployment:
```bash
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

## Cost Estimation

- **S3 Storage**: ~$0.023 per GB/month (first 50 TB)
- **S3 Requests**: ~$0.0004 per 1,000 GET requests
- **Data Transfer Out**: First 1 GB free, then ~$0.09/GB
- **CloudFront**: ~$0.085/GB for first 10 TB (varies by region)

For a typical landing page: **~$1-5/month** (without heavy traffic)

## Security Best Practices

1. **Use CloudFront with OAC/OAI** instead of public S3 access
2. **Enable S3 bucket versioning** for backup
3. **Set up CloudWatch alarms** for unusual activity
4. **Use AWS WAF** with CloudFront for DDoS protection
5. **Enable S3 access logging** for audit trails

## Quick Reference Commands

```bash
# Build
npm run build

# Deploy
aws s3 sync dist/ s3://procol-landing-page --delete

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"

# Check bucket policy
aws s3api get-bucket-policy --bucket procol-landing-page

# List files
aws s3 ls s3://procol-landing-page --recursive
```

