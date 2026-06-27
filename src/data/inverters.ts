import { Inverter } from '@/types';

export const INVERTERS: Inverter[] = [
  // ── Growatt ──
  { id: 1,  brand: "Growatt", model: "MIN 3000TL-X",          type: "on-grid", power: 3,   mppt: 2, maxDcV: 550,  eff: 97.2, price: "Budget",  war: 5,  ph: 1, note: "Best budget 3kW, widely available Pakistan" },
  { id: 2,  brand: "Growatt", model: "MIN 5000TL-X",          type: "on-grid", power: 5,   mppt: 2, maxDcV: 550,  eff: 97.6, price: "Budget",  war: 5,  ph: 1, note: "Most popular 5kW inverter in Pakistan" },
  { id: 3,  brand: "Growatt", model: "MIN 6000TL-X",          type: "on-grid", power: 6,   mppt: 2, maxDcV: 600,  eff: 97.6, price: "Budget",  war: 5,  ph: 1 },
  { id: 4,  brand: "Growatt", model: "MIN 8000TL-X",          type: "on-grid", power: 8,   mppt: 2, maxDcV: 600,  eff: 97.8, price: "Budget",  war: 5,  ph: 1 },
  { id: 5,  brand: "Growatt", model: "MIN 10000TL-X",         type: "on-grid", power: 10,  mppt: 2, maxDcV: 600,  eff: 98.0, price: "Budget",  war: 5,  ph: 1 },
  { id: 6,  brand: "Growatt", model: "MAX 15000TL3-X",        type: "on-grid", power: 15,  mppt: 4, maxDcV: 1000, eff: 98.4, price: "Budget",  war: 5,  ph: 3 },
  { id: 7,  brand: "Growatt", model: "MAX 20000TL3-X",        type: "on-grid", power: 20,  mppt: 4, maxDcV: 1000, eff: 98.4, price: "Budget",  war: 5,  ph: 3 },
  { id: 8,  brand: "Growatt", model: "MAX 30000TL3-LV",       type: "on-grid", power: 30,  mppt: 6, maxDcV: 1000, eff: 98.5, price: "Budget",  war: 5,  ph: 3 },
  { id: 9,  brand: "Growatt", model: "SPH 5000TL BL-UP",      type: "hybrid",  power: 5,   mppt: 2, maxDcV: 600,  eff: 97.5, price: "Budget",  war: 5,  ph: 1, note: "Hybrid with LV battery support" },
  { id: 10, brand: "Growatt", model: "SPH 10000TL3 BH-UP",    type: "hybrid",  power: 10,  mppt: 2, maxDcV: 1000, eff: 97.5, price: "Budget",  war: 5,  ph: 3 },

  // ── Deye ──
  { id: 11, brand: "Deye",    model: "SUN-3.6K-SG04LP1",      type: "hybrid",  power: 3.6, mppt: 1, maxDcV: 500,  eff: 97.7, price: "Mid",     war: 5,  ph: 1, note: "Low-voltage battery — top seller Pakistan" },
  { id: 12, brand: "Deye",    model: "SUN-5K-SG04LP1",        type: "hybrid",  power: 5,   mppt: 2, maxDcV: 500,  eff: 97.7, price: "Mid",     war: 5,  ph: 1, note: "#1 hybrid for home use, widely stocked" },
  { id: 13, brand: "Deye",    model: "SUN-6K-SG04LP1",        type: "hybrid",  power: 6,   mppt: 2, maxDcV: 500,  eff: 97.7, price: "Mid",     war: 5,  ph: 1 },
  { id: 14, brand: "Deye",    model: "SUN-8K-SG04LP1",        type: "hybrid",  power: 8,   mppt: 2, maxDcV: 500,  eff: 97.7, price: "Mid",     war: 5,  ph: 1 },
  { id: 15, brand: "Deye",    model: "SUN-12K-SG04LP3",       type: "hybrid",  power: 12,  mppt: 2, maxDcV: 1000, eff: 97.7, price: "Mid",     war: 5,  ph: 3 },
  { id: 16, brand: "Deye",    model: "SUN-16K-SG04LP3",       type: "hybrid",  power: 16,  mppt: 2, maxDcV: 1000, eff: 97.7, price: "Mid",     war: 5,  ph: 3 },

  // ── Huawei ──
  { id: 17, brand: "Huawei",  model: "SUN2000-5KTL-L1",       type: "on-grid", power: 5,   mppt: 2, maxDcV: 600,  eff: 98.6, price: "Premium", war: 10, ph: 1, note: "Highest eff., AI optimizer available" },
  { id: 18, brand: "Huawei",  model: "SUN2000-10KTL-M1",      type: "on-grid", power: 10,  mppt: 2, maxDcV: 1000, eff: 98.6, price: "Premium", war: 10, ph: 1 },
  { id: 19, brand: "Huawei",  model: "SUN2000-12KTL-M2",      type: "on-grid", power: 12,  mppt: 3, maxDcV: 1100, eff: 98.7, price: "Premium", war: 10, ph: 3 },
  { id: 20, brand: "Huawei",  model: "SUN2000-17KTL-M2",      type: "on-grid", power: 17,  mppt: 4, maxDcV: 1100, eff: 98.7, price: "Premium", war: 10, ph: 3 },
  { id: 21, brand: "Huawei",  model: "SUN2000-20KTL-M0",      type: "on-grid", power: 20,  mppt: 4, maxDcV: 1100, eff: 98.7, price: "Premium", war: 10, ph: 3, note: "Top commercial choice Pakistan" },
  { id: 22, brand: "Huawei",  model: "SUN2000-30KTL-M3",      type: "on-grid", power: 30,  mppt: 6, maxDcV: 1100, eff: 98.7, price: "Premium", war: 10, ph: 3 },

  // ── Sungrow ──
  { id: 23, brand: "Sungrow", model: "SG5.0RS",                type: "on-grid", power: 5,   mppt: 2, maxDcV: 600,  eff: 98.4, price: "Mid",     war: 10, ph: 1, note: "Reliable, 10yr warranty" },
  { id: 24, brand: "Sungrow", model: "SG8.0RS",                type: "on-grid", power: 8,   mppt: 2, maxDcV: 1000, eff: 98.4, price: "Mid",     war: 10, ph: 1 },
  { id: 25, brand: "Sungrow", model: "SG10RS",                 type: "on-grid", power: 10,  mppt: 2, maxDcV: 1000, eff: 98.4, price: "Mid",     war: 10, ph: 1 },
  { id: 26, brand: "Sungrow", model: "SG15RT",                 type: "on-grid", power: 15,  mppt: 3, maxDcV: 1000, eff: 98.6, price: "Mid",     war: 10, ph: 3 },
  { id: 27, brand: "Sungrow", model: "SG20RT",                 type: "on-grid", power: 20,  mppt: 4, maxDcV: 1000, eff: 98.6, price: "Mid",     war: 10, ph: 3 },
  { id: 28, brand: "Sungrow", model: "SG30CX",                 type: "on-grid", power: 30,  mppt: 6, maxDcV: 1000, eff: 98.6, price: "Mid",     war: 10, ph: 3 },
  { id: 29, brand: "Sungrow", model: "SH5.0RT (Hybrid)",       type: "hybrid",  power: 5,   mppt: 2, maxDcV: 600,  eff: 97.7, price: "Mid",     war: 10, ph: 3, note: "3-phase hybrid with battery" },

  // ── GoodWe ──
  { id: 30, brand: "GoodWe",  model: "GW5000D-NS",             type: "on-grid", power: 5,   mppt: 2, maxDcV: 550,  eff: 98.0, price: "Mid",     war: 10, ph: 1 },
  { id: 31, brand: "GoodWe",  model: "GW8K-MS",                type: "on-grid", power: 8,   mppt: 2, maxDcV: 1000, eff: 98.0, price: "Mid",     war: 10, ph: 1 },
  { id: 32, brand: "GoodWe",  model: "GW10K-MS",               type: "on-grid", power: 10,  mppt: 2, maxDcV: 1000, eff: 98.0, price: "Mid",     war: 10, ph: 1 },
  { id: 33, brand: "GoodWe",  model: "GW10K-ET (Hybrid)",      type: "hybrid",  power: 10,  mppt: 2, maxDcV: 1000, eff: 97.8, price: "Mid",     war: 10, ph: 3, note: "Hybrid with EMS" },

  // ── Inverex ──
  { id: 34, brand: "Inverex", model: "Veyron II 1.2kW",        type: "hybrid",  power: 1.2, mppt: 1, maxDcV: 450,  eff: 92.0, price: "Budget",  war: 2,  ph: 1, note: "🇵🇰 Entry level, local support" },
  { id: 35, brand: "Inverex", model: "Veyron II 3.2kW",        type: "hybrid",  power: 3.2, mppt: 2, maxDcV: 450,  eff: 93.0, price: "Budget",  war: 2,  ph: 1, note: "🇵🇰 Best local after-sales in Pakistan" },
  { id: 36, brand: "Inverex", model: "Veyron II 5kW",          type: "hybrid",  power: 5,   mppt: 2, maxDcV: 450,  eff: 93.0, price: "Budget",  war: 2,  ph: 1, note: "🇵🇰 Most used home inverter in Pakistan" },
  { id: 37, brand: "Inverex", model: "Nitrox 5kW",             type: "hybrid",  power: 5,   mppt: 2, maxDcV: 500,  eff: 95.0, price: "Budget",  war: 2,  ph: 1, note: "🇵🇰 Newer model, better efficiency" },
  { id: 38, brand: "Inverex", model: "Nitrox 8kW",             type: "hybrid",  power: 8,   mppt: 2, maxDcV: 500,  eff: 95.0, price: "Budget",  war: 2,  ph: 1, note: "🇵🇰 Popular for medium homes" },
  { id: 39, brand: "Inverex", model: "Nitrox 10kW",            type: "hybrid",  power: 10,  mppt: 2, maxDcV: 500,  eff: 95.0, price: "Budget",  war: 2,  ph: 3, note: "🇵🇰 3-phase version" },
  { id: 40, brand: "Inverex", model: "Nitrox 15kW",            type: "hybrid",  power: 15,  mppt: 2, maxDcV: 500,  eff: 95.0, price: "Budget",  war: 2,  ph: 3, note: "🇵🇰 Commercial 3-phase" },

  // ── Knox ──
  { id: 41, brand: "Knox",    model: "Panda Plus 3kW",         type: "hybrid",  power: 3,   mppt: 2, maxDcV: 450,  eff: 94.0, price: "Budget",  war: 2,  ph: 1, note: "🇵🇰 Affordable, good for small homes" },
  { id: 42, brand: "Knox",    model: "Panda Plus 5kW",         type: "hybrid",  power: 5,   mppt: 2, maxDcV: 500,  eff: 95.0, price: "Budget",  war: 2,  ph: 1, note: "🇵🇰 Popular budget option Pakistan" },
  { id: 43, brand: "Knox",    model: "Panda Plus 8kW",         type: "hybrid",  power: 8,   mppt: 2, maxDcV: 500,  eff: 95.0, price: "Budget",  war: 2,  ph: 1 },
  { id: 44, brand: "Knox",    model: "Panda Plus 10kW",        type: "hybrid",  power: 10,  mppt: 2, maxDcV: 500,  eff: 95.0, price: "Budget",  war: 2,  ph: 3 },

  // ── Solax ──
  { id: 45, brand: "Solax",   model: "X1-5.0T",                type: "on-grid", power: 5,   mppt: 2, maxDcV: 580,  eff: 98.1, price: "Mid",     war: 10, ph: 1 },
  { id: 46, brand: "Solax",   model: "X1-Hybrid-5.0-D",        type: "hybrid",  power: 5,   mppt: 1, maxDcV: 500,  eff: 97.5, price: "Mid",     war: 10, ph: 1, note: "Single phase hybrid with battery" },
  { id: 47, brand: "Solax",   model: "X3-Hybrid 10.0-D",       type: "hybrid",  power: 10,  mppt: 2, maxDcV: 1000, eff: 97.7, price: "Mid",     war: 10, ph: 3, note: "Popular 3-phase hybrid" },

  // ── SMA ──
  { id: 48, brand: "SMA",     model: "Sunny Boy 3.0",          type: "on-grid", power: 3,   mppt: 2, maxDcV: 600,  eff: 98.0, price: "Premium", war: 10, ph: 1, note: "Premium European quality" },
  { id: 49, brand: "SMA",     model: "Sunny Boy 5.0",          type: "on-grid", power: 5,   mppt: 2, maxDcV: 600,  eff: 98.1, price: "Premium", war: 10, ph: 1 },
  { id: 50, brand: "SMA",     model: "Sunny Tripower 15000TL",  type: "on-grid", power: 15,  mppt: 3, maxDcV: 1000, eff: 98.4, price: "Premium", war: 10, ph: 3 },
  { id: 51, brand: "SMA",     model: "Sunny Tripower 25000TL",  type: "on-grid", power: 25,  mppt: 3, maxDcV: 1000, eff: 98.5, price: "Premium", war: 10, ph: 3 }
];

export const BRANDS: string[] = [...new Set(INVERTERS.map((i) => i.brand))];