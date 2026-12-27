declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        initData: string;
        initDataUnsafe?: { user?: { id: number; first_name?: string; last_name?: string; username?: string; photo_url?: string } };
        ready: () => void;
        expand: () => void;
        close: () => void;
        colorScheme?: string;
      }
    }
  }
}

export const telegramWebApp = window.Telegram?.WebApp;
export const telegramInitData = telegramWebApp?.initData ?? "";
export const telegramUser = telegramWebApp?.initDataUnsafe?.user ?? null;

export function prepareTelegramApp() {
  telegramWebApp?.ready();
  telegramWebApp?.expand();
}