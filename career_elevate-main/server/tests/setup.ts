import dotenv from 'dotenv';
import { jest } from '@jest/globals';

// Load environment variables
dotenv.config();

// Set test environment
process.env.NODE_ENV = 'test';
process.env.SESSION_SECRET = 'test-secret';
process.env.SESSION_COOKIE_NAME = 'career-path-session-test';
process.env.SESSION_COOKIE_SECURE = 'false';
process.env.SESSION_COOKIE_HTTPONLY = 'true';
process.env.SESSION_COOKIE_SAMESITE = 'lax';
process.env.GEMINI_API_KEY = 'test-key';

// Mock console.error to keep test output clean
const mockConsoleError = jest.fn();
console.error = mockConsoleError; 