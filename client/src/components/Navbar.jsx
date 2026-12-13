import ControlCenter from '#components/ControlCenter';
import { navIcons, navLinks } from '#constants';
import useAuthStore from '#store/auth';
import useRouterStore from '#store/router';
import useWindowStore from '#store/window';
import clsx from 'clsx';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';

const Navbar = () => {
  const { openWindow } = useWindowStore();
  const { isAuthenticated } = useAuthStore();
  const { navigate } = useRouterStore();
  const [isControlCenterOpen, setIsControlCenterOpen] = useState(false);
  const controlCenterTriggerRef = useRef(null);

  const handleIconClick = (type) => {
    if (type === 'admin') {
      navigate('/admin');
    } else if (type === 'controlCenter') {
      setIsControlCenterOpen((prev) => !prev);
    } else if (type) {
      openWindow(type);
    }
  };

  return (
    <>
      <nav>
        <div>
          <button
            type="button"
            onClick={() => navigate('/admin')}
            title="Open Admin Portal"
            aria-label="Open Admin Portal"
            className="relative cursor-pointer rounded p-1 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <img src="/images/logo.svg" alt="Apple Logo" className="dark:invert" />
            {isAuthenticated && (
              <span
                className="absolute top-0.5 right-0.5 size-2 rounded-full bg-emerald-500 ring-1 ring-white dark:ring-neutral-900"
                title="Admin signed in"
              />
            )}
          </button>
          <p>Abir&apos;s Portfolio</p>

          <ul>
            {navLinks.map(({ id, name, type }) => (
              <li key={id} onClick={() => openWindow(type)}>
                <p>{name}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ul>
            {navIcons.map(({ id, img, type, label }) => {
              const isControlTrigger = type === 'controlCenter';
              return (
                <li
                  key={id}
                  ref={isControlTrigger ? controlCenterTriggerRef : undefined}
                  onClick={type ? () => handleIconClick(type) : undefined}
                  title={label || undefined}
                  className={clsx(
                    type ? 'relative cursor-pointer' : undefined,
                    isControlTrigger &&
                      isControlCenterOpen &&
                      'rounded bg-black/10 dark:bg-white/15'
                  )}
                >
                  <img
                    src={img}
                    className="icon-hover dark:invert"
                    alt={label || `icon-${id}`}
                  />
                </li>
              );
            })}
          </ul>

          <time>{dayjs().format('ddd MMM D h:mm A')}</time>
        </div>
      </nav>

      <ControlCenter
        isOpen={isControlCenterOpen}
        onClose={() => setIsControlCenterOpen(false)}
        anchorRef={controlCenterTriggerRef}
      />
    </>
  );
};

export default Navbar;
