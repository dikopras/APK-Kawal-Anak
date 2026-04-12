// Logo data - TERA baby scale logo
// This script will be read by the app to get the logo data URL
const fs = require('fs');
const path = require('path');

// Try to find and copy the logo
const possiblePaths = [
  'C:/Users/ExelL/.gemini/antigravity/brain/4481d81e-067d-48f8-b66c-4c6ab0665b3a/.system_generated/user_images',
];

console.log('Searching for logo...');
possiblePaths.forEach(p => {
  try {
    if (fs.existsSync(p)) {
      const files = fs.readdirSync(p);
      console.log(`Found in ${p}:`, files);
      files.forEach(f => {
        const src = path.join(p, f);
        const dest = path.join(__dirname, 'public', f.includes('0') ? 'logo.png' : f);
        try {
          fs.copyFileSync(src, dest);
          console.log(`Copied ${f} -> ${dest}`);
        } catch(e) {
          console.log(`Error copying: ${e.message}`);
        }
      });
    }
  } catch(e) {
    console.log(`Path ${p} error: ${e.message}`);
  }
});
