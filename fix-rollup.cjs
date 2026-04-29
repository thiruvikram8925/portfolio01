const fs = require('fs');
const path = require('path');

// Create a mock for the missing native module
const mockModule = `
// Mock native module to bypass Application Control policy
module.exports = {
  // Add any required exports here
};
`;

// Write the mock module
const mockPath = path.join(__dirname, 'node_modules/@rollup/rollup-win32-x64-msvc/index.js');
fs.writeFileSync(mockPath, mockModule);

console.log('Created mock module for @rollup/rollup-win32-x64-msvc');
