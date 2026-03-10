#!/bin/bash

# Deployment script for Procol Landing Page to AWS S3
# Usage: ./deploy.sh [bucket-name] [cloudfront-distribution-id]

set -e  # Exit on error

# Configuration
BUCKET_NAME="${1:-procol-transport}"
CLOUDFRONT_ID="${2:-}"
REGION="${AWS_REGION:-us-east-1}"

echo "🚀 Starting deployment..."
echo "📦 Bucket: $BUCKET_NAME"
echo "🌍 Region: $REGION"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check if AWS credentials are configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS credentials not configured. Run 'aws login' first."
    exit 1
fi

# Build the project
echo ""
echo "🔨 Building project..."
npm run build

if [ ! -d "dist" ]; then
    echo "❌ Build failed - dist directory not found"
    exit 1
fi

echo "✅ Build complete"

# Upload to S3
echo ""
echo "📤 Uploading to S3..."
aws s3 sync dist/ "s3://$BUCKET_NAME" \
    --region "$REGION" \
    --delete \
    --exclude "*.map" \
    --cache-control "public, max-age=31536000, immutable" \
    --exclude "index.html" \
    --exclude "*.html"

# Upload HTML files with no-cache
echo "📄 Uploading HTML files..."
aws s3 sync dist/ "s3://$BUCKET_NAME" \
    --region "$REGION" \
    --include "*.html" \
    --cache-control "public, max-age=0, must-revalidate" \
    --content-type "text/html"

echo "✅ Upload complete"

# Invalidate CloudFront cache if distribution ID is provided
if [ -n "$CLOUDFRONT_ID" ]; then
    echo ""
    echo "🔄 Invalidating CloudFront cache..."
    aws cloudfront create-invalidation \
        --distribution-id "$CLOUDFRONT_ID" \
        --paths "/*" \
        --region "$REGION" > /dev/null
    echo "✅ Cache invalidation initiated"
fi

echo ""
echo "✨ Deployment complete!"
echo ""
echo "🌐 Website URL:"
echo "   http://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"
if [ -n "$CLOUDFRONT_ID" ]; then
    echo ""
    echo "☁️  CloudFront URL:"
    DISTRIBUTION_DOMAIN=$(aws cloudfront get-distribution --id "$CLOUDFRONT_ID" --query 'Distribution.DomainName' --output text 2>/dev/null || echo "Check CloudFront console")
    echo "   https://$DISTRIBUTION_DOMAIN"
fi

