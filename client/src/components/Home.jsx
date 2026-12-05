import useLocationStore from '#store/location';
import useWindowStore from '#store/window';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import gsap from 'gsap';
import { Draggable } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(Draggable, useGSAP);

const Home = () => {
  const { workLocation, setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();
  const projects = workLocation?.children ?? [];

  const handleOpenProjectFinder = (project) => {
    setActiveLocation(project);
    openWindow('finder');
  };

  useGSAP(
    () => {
      const instances = Draggable.create('.folder');
      return () => {
        instances.forEach((instance) => instance.kill());
      };
    },
    [projects.length]
  );

  return (
    <section id="home">
      <ul>
        {projects.map((project) => (
          <li
            key={project.id}
            className={clsx('group folder', project.windowPosition)}
            onClick={() => handleOpenProjectFinder(project)}
          >
            <img src="/images/folder.png" alt={project.name} />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Home;
