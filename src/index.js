// CommonJS System
// const prompt = require('prompt-sync')({ signint: true });

// Module System (ini mesti tambahin type di package.json)
import PromptSync from 'prompt-sync';
const prompt = PromptSync({ sigint: true });

// Konfigurasi dotenv
import dotenv from 'dotenv';
dotenv.config();

let API_KEY = process.env.API_KEY;
console.log(API_KEY);

const UNITS = 'metric';
