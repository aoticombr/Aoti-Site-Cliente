import { useEffect } from 'react';

declare global {
  interface Window {
    chatwootSDK?: {
      run: (options: { websiteToken: string; baseUrl: string }) => void;
    };
  }
}

const ChatwootWidget = () => {
  useEffect(() => {
    const BASE_URL = "https://app.chatwoot.com";
    const script = document.createElement("script");
    script.src = `${BASE_URL}/packs/js/sdk.js`;
    script.async = true;

    script.onload = () => {
      if (window.chatwootSDK) {
        window.chatwootSDK.run({
          websiteToken: "r5Wcs8NH7ys1x6JdZay55t7d",
          baseUrl: BASE_URL,
        });
      }
    };

    document.head.appendChild(script);

    // Cleanup: remove script on unmount
    return () => {
      document.head.removeChild(script);
      // Remove widget from DOM if needed
      const widget = document.getElementById('chatwoot-widget');
      if (widget) widget.remove();
    };
  }, []);

  return null; // Não precisa renderizar nada
};

export default ChatwootWidget;
