import { locations } from '#constants';
import { projectApi } from '#services/api';
import { mapProjectToFinderFolder } from '#utils/projectMapper';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const buildWorkLocation = (children) => ({
  ...locations.work,
  children,
});

const DEFAULT_WORK_LOCATION = buildWorkLocation(locations.work.children);

const useLocationStore = create(
  immer((set, get) => ({
    workLocation: DEFAULT_WORK_LOCATION,
    activeLocation: DEFAULT_WORK_LOCATION,
    isLoadingProjects: false,
    projectsLoadedFromApi: false,
    projectsError: null,

    setActiveLocation: (location) =>
      set((state) => {
        if (location === undefined) return;
        state.activeLocation = location;
      }),

    resetActiveLocation: () =>
      set((state) => {
        state.activeLocation = state.workLocation;
      }),

    fetchProjects: async () => {
      set((state) => {
        state.isLoadingProjects = true;
        state.projectsError = null;
      });

      try {
        const res = await projectApi.getPublicProjects();
        const mapped = (res.data || []).map((project, index) =>
          mapProjectToFinderFolder(project, index)
        );
        const nextWorkLocation = buildWorkLocation(mapped);
        const currentActive = get().activeLocation;

        set((state) => {
          state.workLocation = nextWorkLocation;
          state.isLoadingProjects = false;
          state.projectsLoadedFromApi = true;

          if (!currentActive || currentActive.type === 'work') {
            state.activeLocation = nextWorkLocation;
          } else {
            const matchingFolder = mapped.find((item) => item.id === currentActive.id);
            if (matchingFolder) {
              state.activeLocation = matchingFolder;
            }
          }
        });

        return mapped;
      } catch (error) {
        set((state) => {
          state.isLoadingProjects = false;
          state.projectsError = error.message || 'Unable to load projects from server.';
        });
        return get().workLocation.children;
      }
    },
  }))
);

export default useLocationStore;
