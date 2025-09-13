#!/usr/bin/env node

// Custom build script for Vercel deployment
import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { resolve } from 'path';

console.log('Starting custom Vercel build process...');

// Check if required files exist
const indexPath = resolve('./index.html');
const mainPath = resolve('./src/main.tsx');

console.log('Checking required files:');
console.log('- index.html:', existsSync(indexPath));
console.log('- src/main.tsx:', existsSync(mainPath));

try {
  // Run TypeScript compilation first
  console.log('Running TypeScript compilation...');
  execSync('npx tsc', { stdio: 'inherit' });
  
  // Run Vite build
  console.log('Running Vite build...');
  execSync('npx vite build', { stdio: 'inherit' });
  
  console.log('Build completed successfully!');
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}