const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\Mr.Ratul\\.gemini\\antigravity\\brain\\67947fb4-89be-4a80-ba75-eef23bc691e3';
const destDir = path.join(__dirname, 'public', 'images', 'products');

try {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  if (fs.existsSync(srcDir)) {
    const files = fs.readdirSync(srcDir);
    for (const file of files) {
      if (file.endsWith('.png') || file.endsWith('.webp')) {
        let newName = file.replace(/_\d+\.(png|webp)$/, '.$1');
        newName = newName.replace(/_/g, '-');
        fs.copyFileSync(path.join(srcDir, file), path.join(destDir, newName));
      }
    }
  }
} catch(e) {
  console.error("Error copying images:", e);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        pathname: '/photos/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '/**',
      }
    ],
  },
};

module.exports = nextConfig;
