// ─── Service Layer: API Abstraction ───────────────────────────────────────
// All functions return mock data now.
// Replace the import and return logic with real axios calls when backend is ready.
// Pattern:
//   import axios from 'axios';
//   const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });
//   export const getHotspots = () => API.get('/hotspots').then(r => r.data);

import { dashboardKPIs, priorityActions, recentActivities } from '../data/mockData/dashboardData';
import { hotspots, hotspotSummary } from '../data/mockData/hotspotData';
import { bins, binRecommendations, binSummary } from '../data/mockData/binData';
import { scheduleEvents, adaptiveRecommendations } from '../data/mockData/scheduleData';
import { trucks, routes } from '../data/mockData/routeData';
import { wasteRecords } from '../data/mockData/wasteData';
import {
  dailyWasteData, weeklyTrend, zoneWasteData, hotspotDistribution,
  collectionEfficiencyData, binUtilizationData, truckUtilizationData, monthlyTrend,
} from '../data/mockData/analyticsData';

const delay = (ms = 300) => new Promise(res => setTimeout(res, ms));

// ── Dashboard ──────────────────────────────────────────────────────────────
export const getDashboardData = async () => {
  await delay();
  return { kpis: dashboardKPIs, priorityActions, recentActivities };
};

// ── Hotspots ───────────────────────────────────────────────────────────────
export const getHotspots = async () => {
  await delay();
  return { hotspots, summary: hotspotSummary };
};

export const getHotspotById = async (id) => {
  await delay(150);
  return hotspots.find(h => h.id === id) || null;
};

// ── Bins ──────────────────────────────────────────────────────────────────
export const getBins = async () => {
  await delay();
  return { bins, recommendations: binRecommendations, summary: binSummary };
};

// ── Schedule ──────────────────────────────────────────────────────────────
export const getSchedule = async () => {
  await delay();
  return { events: scheduleEvents, adaptiveRecommendations };
};

// ── Routes ────────────────────────────────────────────────────────────────
export const getRoutes = async () => {
  await delay();
  return { trucks, routes };
};

// ── Waste Data ────────────────────────────────────────────────────────────
export const getWasteRecords = async () => {
  await delay();
  return { records: wasteRecords };
};

// ── Analytics ────────────────────────────────────────────────────────────
export const getAnalytics = async () => {
  await delay();
  return {
    dailyWaste: dailyWasteData,
    weeklyTrend,
    zoneWaste: zoneWasteData,
    hotspotDistribution,
    collectionEfficiency: collectionEfficiencyData,
    binUtilization: binUtilizationData,
    truckUtilization: truckUtilizationData,
    monthlyTrend,
  };
};
