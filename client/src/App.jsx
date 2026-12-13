import { Dock, Home, Navbar, Welcome } from '#components';
import AdminPage from '#pages/AdminPage';
import useAuthStore from '#store/auth';
import useLocationStore from '#store/location';
import useRouterStore from '#store/router';
import '#store/theme';
import { Contact, Finder, Image, Photo, Resume, Safari, Terminal, Text } from '#windows';
import gsap from 'gsap';
import { Draggable } from 'gsap/all';
import React, { useEffect } from 'react';

gsap.registerPlugin(Draggable);

const App = () => {
  const fetchProjects = useLocationStore((state) => state.fetchProjects);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const currentPath = useRouterStore((state) => state.currentPath);
  const syncFromLocation = useRouterStore((state) => state.syncFromLocation);

  useEffect(() => {
    fetchProjects();
    checkAuth();
  }, [fetchProjects, checkAuth]);

  useEffect(() => {
    const handlePopState = () => syncFromLocation();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [syncFromLocation]);

  if (currentPath === '/admin') {
    return <AdminPage />;
  }

  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />

      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      <Home />
      <Photo />
    </main>
  );
};

export default App;
