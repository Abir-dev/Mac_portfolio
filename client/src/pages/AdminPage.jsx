import ControlCenter from '#components/ControlCenter';
import { healthApi } from '#services/api';
import useAuthStore from '#store/auth';
import useRouterStore from '#store/router';
import useWindowStore from '#store/window';
import { Admin } from '#windows';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { ArrowLeft, Database, RefreshCw } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

const AdminPage = () => {
  const { navigate } = useRouterStore();
  const { isAuthenticated, user } = useAuthStore();
  const openWindow = useWindowStore((state) => state.openWindow);
  const closeWindow = useWindowStore((state) => state.closeWindow);
  const isAdminWindowOpen = useWindowStore((state) => state.windows.admin.isOpen);

  const [isControlCenterOpen, setIsControlCenterOpen] = useState(false);
  const controlCenterTriggerRef = useRef(null);

  const [health, setHealth] = useState({
    status: 'checking',
    message: 'Checking API...',
  });
  const wasOpenedRef = useRef(false);

  const checkBackendHealth = async () => {
    setHealth({ status: 'checking', message: 'Checking API...' });
    try {
      const res = await healthApi.check();
      setHealth({
        status: 'ok',
        message: res?.data?.database === 'connected' ? 'API & Neon DB Connected' : 'API Connected',
      });
    } catch (error) {
      setHealth({
        status: 'error',
        message: error.message || 'API Unreachable',
      });
    }
  };

  useEffect(() => {
    let active = true;
    openWindow('admin');

    healthApi
      .check()
      .then((res) => {
        if (!active) return;
        setHealth({
          status: 'ok',
          message: res?.data?.database === 'connected' ? 'API & Neon DB Connected' : 'API Connected',
        });
      })
      .catch((error) => {
        if (!active) return;
        setHealth({
          status: 'error',
          message: error.message || 'API Unreachable',
        });
      });

    return () => {
      active = false;
      closeWindow('admin');
    };
  }, [openWindow, closeWindow]);

  useEffect(() => {
    if (isAdminWindowOpen) {
      wasOpenedRef.current = true;
      return;
    }
    if (wasOpenedRef.current) {
      navigate('/');
    }
  }, [isAdminWindowOpen, navigate]);

  return (
    <main className="relative">
      <nav>
        <div>
          <button
            type="button"
            onClick={() => navigate('/')}
            title="Back to Portfolio Desktop"
            aria-label="Back to Portfolio Desktop"
            className="cursor-pointer rounded p-1 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <img src="/images/logo.svg" alt="Apple Logo" className="dark:invert" />
          </button>
          <p>Abir&apos;s Portfolio — Admin</p>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 rounded-md bg-white/70 dark:bg-white/10 px-2.5 py-1 text-xs font-medium text-gray-800 dark:text-neutral-100 hover:bg-white dark:hover:bg-white/20 cursor-pointer transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back to Portfolio
          </button>
        </div>

        <div>
          <button
            type="button"
            onClick={checkBackendHealth}
            title="Click to re-check backend & Neon DB health"
            className={clsx(
              'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors',
              health.status === 'ok' &&
                'bg-emerald-100/90 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
              health.status === 'checking' &&
                'bg-amber-100/90 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
              health.status === 'error' &&
                'bg-red-100/90 text-red-800 dark:bg-red-500/20 dark:text-red-300'
            )}
          >
            <Database className="size-3.5" />
            <span>{health.message}</span>
            <RefreshCw className={clsx('size-3', health.status === 'checking' && 'animate-spin')} />
          </button>

          {isAuthenticated && user && (
            <span className="text-xs font-medium text-gray-700 dark:text-neutral-200 bg-white/60 dark:bg-white/10 px-2.5 py-1 rounded-full">
              {user.name} ({user.role})
            </span>
          )}

          <button
            type="button"
            ref={controlCenterTriggerRef}
            onClick={() => setIsControlCenterOpen((prev) => !prev)}
            title="Control Center / Dark Mode"
            aria-label="Control Center"
            className={clsx(
              'p-1 rounded cursor-pointer transition-colors hover:bg-black/10 dark:hover:bg-white/10',
              isControlCenterOpen && 'bg-black/10 dark:bg-white/15'
            )}
          >
            <img src="/icons/mode.svg" alt="Control Center" className="dark:invert" />
          </button>

          <time>{dayjs().format('ddd MMM D h:mm A')}</time>
        </div>
      </nav>

      <ControlCenter
        isOpen={isControlCenterOpen}
        onClose={() => setIsControlCenterOpen(false)}
        anchorRef={controlCenterTriggerRef}
      />

      <Admin healthStatus={health} onRefreshHealth={checkBackendHealth} />
    </main>
  );
};

export default AdminPage;
