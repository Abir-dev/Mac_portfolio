import React from 'react';
import { WindowControls } from '#components';
import { locations } from '#constants';
import WindowWrapper from '#hoc/WindowWrapper';
import useLocationStore from '#store/location';
import clsx from 'clsx';
import { Search } from 'lucide-react';
import useWindowStore from '#store/window';

const Finder = () => {
  const { openWindow } = useWindowStore();
  const { workLocation, activeLocation, setActiveLocation } = useLocationStore();

  const favoriteLocations = [
    workLocation,
    locations.about,
    locations.resume,
    locations.trash,
  ];

  const openItem = (item) => {
    if (item.kind === 'folder') {
      setActiveLocation(item);
      return;
    }

    if (item.fileType === 'pdf') {
      openWindow('resume');
      return;
    }

    if (['fig', 'url'].includes(item.fileType) && item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }

    openWindow(`${item.fileType}${item.kind}`, item);
  };

  const renderList = (name, items) => (
    <div>
      <h3>{name}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => setActiveLocation(item)}
            className={clsx(item.id === activeLocation?.id ? 'active' : 'not-active')}
          >
            <img src={item.icon} className="w-4" alt={item.name} />
            <p className="text-sm font-medium truncate">{item.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <div id="window-header">
        <WindowControls target="finder" />
        <Search className="icon" />
      </div>

      <div className="bg-white dark:bg-[#1c1c1e] flex h-full">
        <div className="sidebar">
          {renderList('Favorites', favoriteLocations)}
          {renderList('Work', workLocation?.children ?? [])}
        </div>

        <ul className="content">
          {activeLocation?.children?.map((item) => (
            <li key={item.id} className={item.position} onClick={() => openItem(item)}>
              <img src={item.icon} alt={item.name} />
              <p>{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const FinderWindow = WindowWrapper(Finder, 'finder');

export default FinderWindow;
