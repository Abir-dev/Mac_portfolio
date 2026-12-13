import useRouterStore from '#store/router';
import useThemeStore from '#store/theme';
import useWindowStore from '#store/window';
import clsx from 'clsx';
import { Folder, Moon, Shield, Sun, Terminal, Wifi } from 'lucide-react';
import React, { useEffect, useRef } from 'react';

const ControlCenter = ({ isOpen, onClose, anchorRef }) => {
  const { isDark, setTheme, toggleTheme } = useThemeStore();
  const { openWindow } = useWindowStore();
  const { currentPath, navigate } = useRouterStore();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        !anchorRef?.current?.contains(event.target)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, anchorRef]);

  if (!isOpen) return null;

  const openQuickWindow = (windowKey) => {
    if (currentPath !== '/') {
      navigate('/');
    }
    openWindow(windowKey);
    onClose();
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="macOS Control Center"
      className="fixed top-11 right-3 z-[9999] w-80 rounded-2xl bg-white/80 dark:bg-[#1e1e23]/85 backdrop-blur-2xl border border-black/10 dark:border-white/15 shadow-2xl p-3.5 space-y-3 text-gray-900 dark:text-neutral-100 select-none"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-white/75 dark:bg-white/10 border border-black/5 dark:border-white/10 p-3 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="size-7 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
              <Wifi className="size-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold leading-tight truncate">Wi-Fi</p>
              <p className="text-[11px] text-gray-500 dark:text-neutral-400 truncate">
                Portfolio Net
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              navigate(currentPath === '/admin' ? '/' : '/admin');
              onClose();
            }}
            className="w-full flex items-center gap-2 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 px-2 py-1.5 text-[11px] font-medium cursor-pointer transition-colors"
          >
            <Shield className="size-3.5 text-blue-500 dark:text-blue-400" />
            <span>{currentPath === '/admin' ? 'Desktop' : 'Admin Portal'}</span>
          </button>
        </div>

        <div
          onClick={toggleTheme}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleTheme();
            }
          }}
          className="rounded-xl bg-white/75 dark:bg-white/10 border border-black/5 dark:border-white/10 p-3 flex flex-col justify-between cursor-pointer hover:bg-white/95 dark:hover:bg-white/15 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span
              className={clsx(
                'size-8 rounded-full flex items-center justify-center transition-colors',
                isDark ? 'bg-blue-500 text-white' : 'bg-amber-400/25 text-amber-600'
              )}
            >
              {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label="Toggle Dark Mode"
              onClick={(e) => {
                e.stopPropagation();
                toggleTheme();
              }}
              className={clsx(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer',
                isDark ? 'bg-blue-500' : 'bg-gray-300'
              )}
            >
              <span
                className={clsx(
                  'inline-block size-5 transform rounded-full bg-white shadow-sm transition-transform duration-200',
                  isDark ? 'translate-x-5.5' : 'translate-x-0.5'
                )}
              />
            </button>
          </div>

          <div className="mt-2">
            <p className="text-xs font-semibold leading-tight">Dark Mode</p>
            <p className="text-[11px] text-gray-500 dark:text-neutral-400">
              {isDark ? 'On' : 'Off'}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white/75 dark:bg-white/10 border border-black/5 dark:border-white/10 p-3 space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-neutral-400">
          Appearance
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className="text-center space-y-1.5 cursor-pointer group"
          >
            <div
              className={clsx(
                'h-12 rounded-lg bg-gradient-to-br from-sky-100 via-white to-gray-100 p-1.5 border transition-all flex flex-col justify-between',
                !isDark
                  ? 'border-blue-500 ring-2 ring-blue-500/40'
                  : 'border-black/10 dark:border-white/10 opacity-80 group-hover:opacity-100'
              )}
            >
              <div className="flex gap-1">
                <span className="size-1.5 rounded-full bg-red-400" />
                <span className="size-1.5 rounded-full bg-amber-400" />
                <span className="size-1.5 rounded-full bg-emerald-400" />
              </div>
              <div className="h-3 rounded bg-white/90 border border-black/5" />
            </div>
            <span
              className={clsx(
                'block text-[11px] font-medium',
                !isDark ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-neutral-400'
              )}
            >
              Light
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className="text-center space-y-1.5 cursor-pointer group"
          >
            <div
              className={clsx(
                'h-12 rounded-lg bg-gradient-to-br from-neutral-800 via-neutral-900 to-black p-1.5 border transition-all flex flex-col justify-between',
                isDark
                  ? 'border-blue-500 ring-2 ring-blue-500/40'
                  : 'border-black/10 dark:border-white/10 opacity-80 group-hover:opacity-100'
              )}
            >
              <div className="flex gap-1">
                <span className="size-1.5 rounded-full bg-red-400" />
                <span className="size-1.5 rounded-full bg-amber-400" />
                <span className="size-1.5 rounded-full bg-emerald-400" />
              </div>
              <div className="h-3 rounded bg-neutral-700/80 border border-white/10" />
            </div>
            <span
              className={clsx(
                'block text-[11px] font-medium',
                isDark ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-neutral-400'
              )}
            >
              Dark
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => openQuickWindow('finder')}
          className="flex items-center gap-2 rounded-xl bg-white/75 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-black/5 dark:border-white/10 px-3 py-2 text-xs font-medium cursor-pointer transition-colors"
        >
          <Folder className="size-3.5 text-blue-500 dark:text-blue-400" />
          <span>Finder</span>
        </button>
        <button
          type="button"
          onClick={() => openQuickWindow('terminal')}
          className="flex items-center gap-2 rounded-xl bg-white/75 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-black/5 dark:border-white/10 px-3 py-2 text-xs font-medium cursor-pointer transition-colors"
        >
          <Terminal className="size-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Skills</span>
        </button>
      </div>
    </div>
  );
};

export default ControlCenter;
