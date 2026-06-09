/**
 * Vercel Speed Insights integration
 * 
 * This module loads and initializes Vercel Speed Insights for performance monitoring.
 * The tracking only works in production deployments on Vercel.
 * 
 * @see https://vercel.com/docs/speed-insights/quickstart
 */

(async function() {
  try {
    // Dynamically import the Speed Insights inject function from CDN
    const { inject } = await import('https://cdn.jsdelivr.net/npm/@vercel/speed-insights@1/dist/index.mjs');
    
    // Initialize Speed Insights tracking
    // Note: This will only track data in production deployments on Vercel
    inject();
    
    console.debug('[Speed Insights] Initialized successfully');
  } catch (error) {
    // Silently fail if Speed Insights cannot be loaded
    // This prevents breaking the app in development or if CDN is unavailable
    console.debug('[Speed Insights] Failed to initialize:', error.message);
  }
})();
