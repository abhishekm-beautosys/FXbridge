// Currency display info
export const currencyFlags = {
  USD: '🇺🇸', GBP: '🇬🇧', EUR: '🇪🇺', AED: '🇦🇪', CNY: '🇨🇳', CAD: '🇨🇦',
  ZAR: '🇿🇦', BWP: '🇧🇼', ZMW: '🇿🇲', MZN: '🇲🇿', NAD: '🇳🇦', SZL: '🇸🇿',
  MWK: '🇲🇼', ZWL: '🇿🇼', NGN: '🇳🇬', GHS: '🇬🇭', KES: '🇰🇪', UGX: '🇺🇬',
};

// Calibrated market estimates (ZAR comes live from Frankfurter)
// Sources: SARB, Bank of Botswana, Bank of Zambia published rates (2025 estimates)
export const mockRates = {
  // Southern Africa — SADC Priority
  USD_BWP: 13.6, GBP_BWP: 17.2, EUR_BWP: 14.8, AED_BWP: 3.70, CNY_BWP: 1.87,
  USD_ZMW: 27.2, GBP_ZMW: 34.4, EUR_ZMW: 29.6, AED_ZMW: 7.41, CNY_ZMW: 3.74,
  USD_MZN: 63.8, GBP_MZN: 80.7, EUR_MZN: 69.5, AED_MZN: 17.4, CNY_MZN: 8.78,
  USD_NAD: 18.6, GBP_NAD: 23.5, EUR_NAD: 20.2, AED_NAD: 5.06, CNY_NAD: 2.56,
  USD_SZL: 18.6, GBP_SZL: 23.5, EUR_SZL: 20.2, AED_SZL: 5.06, CNY_SZL: 2.56,
  USD_MWK: 1730, GBP_MWK: 2190, EUR_MWK: 1880, AED_MWK: 471, CNY_MWK: 238,
  USD_ZWL: 361,  GBP_ZWL: 457,  EUR_ZWL: 393,  AED_ZWL: 98.3, CNY_ZWL: 49.7,
  // West & East Africa
  USD_NGN: 1610, GBP_NGN: 2040, EUR_NGN: 1750, AED_NGN: 438, CNY_NGN: 221,
  USD_GHS: 15.4, GBP_GHS: 19.5, EUR_GHS: 16.7, AED_GHS: 4.20, CNY_GHS: 2.12,
  USD_KES: 129,  GBP_KES: 163,  EUR_KES: 140,  AED_KES: 35.1, CNY_KES: 17.7,
  USD_UGX: 3720, GBP_UGX: 4700, EUR_UGX: 4040, AED_UGX: 1013, CNY_UGX: 511,
};

// FXBridge spread reduction per outbound currency
export const spreadData = {
  ZAR: { spread: 2.1, label: 'Deep SADC liquidity · ECB benchmark rate' },
  BWP: { spread: 2.4, label: 'SADC priority corridor' },
  ZMW: { spread: 2.8, label: 'SADC priority corridor' },
  MZN: { spread: 3.1, label: 'SADC priority corridor' },
  NAD: { spread: 2.2, label: 'Pegged to ZAR · tight spread' },
  SZL: { spread: 2.2, label: 'Pegged to ZAR · tight spread' },
  MWK: { spread: 3.4, label: 'SADC corridor' },
  ZWL: { spread: 4.0, label: 'High-spread corridor' },
  NGN: { spread: 3.2, label: 'West Africa corridor' },
  GHS: { spread: 2.8, label: 'West Africa corridor' },
  KES: { spread: 2.4, label: 'East Africa corridor' },
  UGX: { spread: 3.0, label: 'East Africa corridor' },
};

// Frankfurter API supports these ECB-quoted currencies natively
export const FRANKFURTER_SUPPORTED = [
  'USD', 'GBP', 'EUR', 'CHF', 'JPY', 'AUD', 'CAD', 'CNY', 'ZAR', 'NOK', 'SEK', 'DKK',
];
