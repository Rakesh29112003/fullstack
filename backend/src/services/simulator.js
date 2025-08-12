const Reading = require('../models/Reading');

function generateRandomReading(prev) {
  const now = new Date();

  const baseTemp = prev ? prev.temperature : 22 + Math.random() * 4; // 22-26C baseline
  const baseHum = prev ? prev.humidity : 45 + Math.random() * 10; // 45-55%

  const temperature = parseFloat((baseTemp + (Math.random() - 0.5) * 0.8).toFixed(2));
  const humidity = Math.max(20, Math.min(90, parseFloat((baseHum + (Math.random() - 0.5) * 2.0).toFixed(2))));

  return { timestamp: now, temperature, humidity };
}

async function getLatestReading() {
  return Reading.findOne({}).sort({ timestamp: -1 }).lean();
}

async function createAndSaveSimulatedReading() {
  const prev = await getLatestReading();
  const data = generateRandomReading(prev || undefined);
  const doc = await Reading.create(data);
  return doc.toObject();
}

module.exports = {
  generateRandomReading,
  createAndSaveSimulatedReading,
  getLatestReading,
};