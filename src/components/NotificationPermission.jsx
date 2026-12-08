import { useEffect, useState } from 'react';
import { Bell } from '@phosphor-icons/react';

function getPermission() {
  return typeof window.Notification?.requestPermission === 'function'
    ? window.Notification.permission
    : 'unsupported';
}

export default function NotificationPermission() {
  const [permission, setPermission] = useState(getPermission);
  const [requesting, setRequesting] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const refresh = () => setPermission(getPermission());
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, []);

  async function requestPermission() {
    if (requesting) return;
    setError(false);
    setRequesting(true);

    try {
      setPermission(await window.Notification.requestPermission());
    } catch {
      setError(true);
    } finally {
      setRequesting(false);
    }
  }

  if (permission === 'unsupported') return null;

  return (
    <div className="flex flex-wrap items-center gap-x-2">
      {permission === 'default' && (
        <button
          type="button"
          onClick={requestPermission}
          aria-disabled={requesting}
          className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-1 text-sm text-text-secondary hover:text-teal"
        >
          <Bell className="size-4" aria-hidden="true" />
          Activar notificaciones
        </button>
      )}
      <p role="status" className="text-xs text-text-muted">
        {permission === 'granted'
          ? 'Notificaciones activadas'
          : permission === 'denied'
            ? 'Notificaciones bloqueadas por el navegador'
            : error
              ? 'No se pudieron activar las notificaciones'
              : ''}
      </p>
    </div>
  );
}
