#!/usr/bin/env node
/* global process, require */

const { execSync } = require('child_process');

console.log('Installing project dependencies...\n');

try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('\nDependencies installed successfully.');
} catch (error) {
  console.error('\nInstallation failed:', error.message);
  process.exit(1);
}
