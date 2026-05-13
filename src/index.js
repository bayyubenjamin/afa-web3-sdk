/**
 * ==========================================
 * AFA WEB3 SDK - Fixed Entry Point
 * ==========================================
 */

// 1. CONTRACTS & ABIs (Biasanya default export dari JSON)
export { default as AFAIdentityDiamondABI } from './contracts/AFAIdentityDiamondABI.json';
export { default as CeloTapGameABI } from './contracts/CeloTapGameABI.json';
export { default as GiveawayAFA_ABI } from './contracts/GiveawayAFA_ABI.json';
export * from './contracts';

// 2. WEB3 & APP HOOKS
// Kita gunakan "export *" karena file asli Anda menggunakan named export (export const ...)
export * from './hooks/useAirdropDetail';
export * from './hooks/useAirdropsWithUpdates';
export * from './hooks/useBaseNetwork';
export * from './hooks/useDiamondContract';
export * from './hooks/useEvents';
export * from './hooks/useForumMessages';
export * from './hooks/useMiniPay';
export * from './hooks/useMyWorkCategories';
export * from './hooks/useQuestSystem';
export * from './hooks/useUserTokenId';

// 3. SERVICES & API
export * from './services/api';

// 4. CONFIGURATION & CLIENTS
// File wagmiConfig.js dan supabaseClient.js Anda menggunakan named export
export * from './wagmiConfig';
export * from './supabaseClient';
