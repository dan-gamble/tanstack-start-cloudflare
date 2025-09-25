import { sanitizeShop } from "./auth/utils/shop";

export function getJwtSessionId(shop: string, userId: string) {
  return `${sanitizeShop(shop)}_${userId}`;
}

export function getOfflineId(shop: string) {
  return `offline_${sanitizeShop(shop)}`;
}
