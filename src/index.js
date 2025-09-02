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

// Fungsi Utama
(async function main() {
  console.log('==== Weather App ====');
  console.log('Ketik Nama Kota untuk melihat cuaca atau exit untuk keluar dari program');

  while (true) {
    const city = prompt('Kota : ').trim();
    if (!city || city.toLowerCase() === 'exit') break;

    try {
      const data = await getWeather(city);
      console.log(data);
      //   console.log(`Cuaca di ${data.name}`);
    } catch (err) {
      console.error('Error : ' + err.message);
    }
  }
})();
