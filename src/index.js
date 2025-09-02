// CommonJS System
// const prompt = require('prompt-sync')({ signint: true });

// Module System (ini mesti tambahin type di package.json)
import PromptSync from 'prompt-sync';
const prompt = PromptSync({ sigint: true });

// Konfigurasi dotenv
import dotenv from 'dotenv';
dotenv.config();

// let API_KEY = process.env.API_KEY;
// console.log(API_KEY);

const UNITS = 'metric';
const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.API_KEY;

async function fetchData(url) {
  const response = await fetch(url);

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function getWeather(city) {
  const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${UNITS}`;
  return fetchData(url);
}
