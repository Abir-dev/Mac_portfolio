import useWindowStore from '#store/window';
import React from 'react';

const WindowControls = ({ target }) => {
  const { closeWindow } = useWindowStore();

  return (
    <div id="window-controls" data-clickable="true">
      <div
        className="close"
        data-clickable="true"
        onClick={() => closeWindow(target)}
      />
      <div className="minimize" data-clickable="true" />
      <div className="maximize" data-clickable="true" />
    </div>
  );
};

export default WindowControls;
