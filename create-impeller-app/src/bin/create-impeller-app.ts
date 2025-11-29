#!/usr/bin/env node

import { createApp } from '../index.js';

// Get project name from command line arguments
const projectName = process.argv[2];

if (!projectName) {
  console.error('Please specify the project directory:');
  console.error('  npx create-impeller-app <project-directory>');
  console.error('');
  console.error('For example:');
  console.error('  npx create-impeller-app my-app');
  process.exit(1);
}

createApp(projectName).catch((error) => {
  console.error('Error creating app:', error);
  process.exit(1);
});
