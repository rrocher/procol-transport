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

ROUTES_JSON="dist/routes.json"
if [ ! -f "$ROUTES_JSON" ]; then
    echo "❌ dist/routes.json missing. Prerender step failed."
    exit 1
fi

EXCLUDE_ARGS=(
  --exclude "*.map"
  --exclude "index.html"
  --exclude "*.html"
  --exclude "routes.json"
  --exclude "sitemap.xml"
  --exclude "robots.txt"
)

while IFS= read -r key; do
  [ -n "$key" ] || continue
  EXCLUDE_ARGS+=(--exclude "$key")
done < <(node -e "const d=require('./dist/routes.json'); for (const k of d.extensionless) console.log(k)")

# Upload hashed assets
echo ""
echo "📤 Uploading assets to S3..."
aws s3 sync dist/ "s3://$BUCKET_NAME" \
    --region "$REGION" \
    --delete \
    --cache-control "public, max-age=31536000, immutable" \
    "${EXCLUDE_ARGS[@]}"

# Upload HTML files with no-cache
echo "📄 Uploading HTML files..."
aws s3 sync dist/ "s3://$BUCKET_NAME" \
    --region "$REGION" \
    --exclude "*" \
    --include "*.html" \
    --cache-control "public, max-age=0, must-revalidate" \
    --content-type "text/html"

# Extensionless keys so /transporteurs returns 200 without a trailing slash redirect
echo "🔗 Uploading extensionless HTML keys..."
while IFS= read -r key; do
  [ -n "$key" ] || continue
  src="dist/${key}/index.html"
  if [ -f "$src" ]; then
    aws s3 cp "$src" "s3://$BUCKET_NAME/${key}" \
      --region "$REGION" \
      --content-type "text/html" \
      --cache-control "public, max-age=0, must-revalidate"
  fi
done < <(node -e "const d=require('./dist/routes.json'); for (const k of d.extensionless) console.log(k)")

# Short-cache discovery files
echo "🗺️  Uploading sitemap and robots..."
aws s3 cp dist/sitemap.xml "s3://$BUCKET_NAME/sitemap.xml" \
  --region "$REGION" \
  --content-type "application/xml" \
  --cache-control "public, max-age=300"
aws s3 cp dist/robots.txt "s3://$BUCKET_NAME/robots.txt" \
  --region "$REGION" \
  --content-type "text/plain" \
  --cache-control "public, max-age=300"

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
else
    echo ""
    echo "⚠️  No CloudFront distribution ID provided."
    echo "   Re-run with: ./deploy.sh $BUCKET_NAME <CLOUDFRONT_ID>"
fi

echo ""
echo "✨ Deployment complete!"
echo ""
echo "🌐 Website URL:"
echo "   https://procoltransport.com"
echo "   http://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"
if [ -n "$CLOUDFRONT_ID" ]; then
    echo ""
    echo "☁️  CloudFront URL:"
    DISTRIBUTION_DOMAIN=$(aws cloudfront get-distribution --id "$CLOUDFRONT_ID" --query 'Distribution.DomainName' --output text 2>/dev/null || echo "Check CloudFront console")
    echo "   https://$DISTRIBUTION_DOMAIN"
fi

echo ""
echo "🛠️  One-time AWS steps (run after this deploy succeeds):"
echo "   1) Point the S3 website error document to 404.html:"
echo "      aws s3 website s3://$BUCKET_NAME --index-document index.html --error-document 404.html"
echo "   2) In CloudFront → Error pages: remove custom responses that rewrite 403/404 to /index.html,"
echo "      or set them to /404.html with HTTP response code 404."
echo "   3) Then invalidate again: ./deploy.sh $BUCKET_NAME <CLOUDFRONT_ID>"
