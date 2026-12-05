import { navIcons, navLinks } from '#constants';
import React from 'react';
import dayjs from 'dayjs';
import useWindowStore from '#store/window';
import useAuthStore from '#store/auth';
import useRouterStore from '#store/router';

const Navbar = () => {
  const { openWindow } = useWindowStore();
  const { isAuthenticated } = useAuthStore();
  const { navigate } = useRouterStore();

  return (
    <nav>
      <div>
        <button
          type="button"
          onClick={() => navigate('/admin')}
          title="Open Admin Portal"
          aria-label="Open Admin Portal"
          className="relative cursor-pointer rounded p-1 hover:bg-black/10 transition-colors"
        >
          <img src="/images/logo.svg" alt="Apple Logo" />
          {isAuthenticated && (
            <span
              className="absolute top-0.5 right-0.5 size-2 rounded-full bg-emerald-500 ring-1 ring-white"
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
          {navIcons.map(({ id, img, type, label }) => (
            <li
              key={id}
              onClick={
                type === 'admin'
                  ? () => navigate('/admin')
                  : type
                    ? () => openWindow(type)
                    : undefined
              }
              title={label || undefined}
              className={type ? 'relative cursor-pointer' : undefined}
            >
              <img src={img} className="icon-hover" alt={label || `icon-${id}`} />
            </li>
          ))}
        </ul>

        <time>{dayjs().format('ddd MMM D h:mm A')}</time>
      </div>
    </nav>
  );
};

export default Navbar;
