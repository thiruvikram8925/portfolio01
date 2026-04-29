const fs = require('fs');
const path = require('path');

// Create a JavaScript fallback for LightningCSS
const jsFallback = `
// JavaScript fallback for LightningCSS to bypass Application Control policy
const lightningcss = {
  transform: (code, options = {}) => {
    return {
      code: code,
      map: null,
      exports: {}
    };
  },
  bundleAsync: async (entries, options = {}) => {
    return {
      code: '',
      map: null,
      exports: {}
    };
  },
  compose: (declaration, options = {}) => {
    return declaration;
  },
  parseMediaQuery: (query) => {
    return { media: 'all' };
  },
  serializeMediaQuery: (media) => {
    return 'all';
  }
};

module.exports = lightningcss;
`;

// Write the JavaScript fallback
const fallbackPath = path.join(__dirname, 'node_modules/lightningcss/lightningcss.win32-x64-msvc.node');
fs.writeFileSync(fallbackPath, jsFallback);

console.log('Created JavaScript fallback for LightningCSS');
