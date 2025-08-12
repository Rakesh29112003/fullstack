import React, { useEffect, useMemo, useRef, useState } from 'react';
import './index.css';
import DashboardNav from './components/DashboardNav';
import SensorCard from './components/SensorCard';
import TemperatureChart from './components/TemperatureChart';
import HumidityChart from './components/HumidityChart';
import HistoryTable from './components/HistoryTable';
import { io } from 'socket.io-client';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || API_BASE_URL;

export default function App() {
  const [history, setHistory] = useState([]);
  const [latest, setLatest] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const prevTemp = useRef(null);
  const prevHum = useRef(null);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/data`);
        const json = await res.json();
        const rows = json.data || [];
        setHistory(rows.slice().reverse());
        setLatest(rows[0] || null);
        if (rows[0]) {
          prevTemp.current = rows[1]?.temperature ?? rows[0].temperature;
          prevHum.current = rows[1]?.humidity ?? rows[0].humidity;
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Failed to load history', e);
      }
    }
    fetchHistory();
  }, []);

  useEffect(() => {
    const socket = io(SOCKET_URL, { transports: ['websocket'] });

    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));

    socket.on('reading', (reading) => {
      setLatest((prev) => {
        if (prev) {
          prevTemp.current = prev.temperature;
          prevHum.current = prev.humidity;
        }
        return reading;
      });
      setHistory((prev) => {
        const arr = [...prev, reading];
        if (arr.length > 60) arr.shift();
        return arr;
      });
    });

    return () => socket.disconnect();
  }, []);

  const cards = useMemo(() => {
    return [
      { title: 'Temperature', value: latest?.temperature, unit: '°C', previous: prevTemp.current },
      { title: 'Humidity', value: latest?.humidity, unit: '%', previous: prevHum.current },
    ];
  }, [latest]);

  return (
    <div className="min-h-screen">
      <DashboardNav isConnected={isConnected} />

      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((c) => (
            <SensorCard key={c.title} title={c.title} value={c.value} unit={c.unit} previous={c.previous} />
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TemperatureChart data={history} />
          <HumidityChart data={history} />
        </section>

        <section>
          <div className="mb-2 text-slate-300">Last 20 Readings</div>
          <HistoryTable rows={history.slice(-20).reverse()} />
        </section>
      </main>
    </div>
  );
}
