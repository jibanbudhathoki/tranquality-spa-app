import 'server-only';

import { createApiClient } from './http';

// Tranquility CMS API: customer auth/profile and site content. Uses its own key, sent as "API-Key".
export const cmsFetch = createApiClient({
  name: 'CMS',
  baseUrlEnv: 'CMS_API_URL',
  apiKeyEnv: 'CMS_API_KEY',
  apiKeyHeader: 'API-Key',
});
