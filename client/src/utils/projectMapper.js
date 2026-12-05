const DEFAULT_FINDER_POSITIONS = [
  'top-10 left-5',
  'top-52 right-80',
  'top-10 left-80',
  'top-52 left-10',
  'top-28 right-16',
];

const DEFAULT_DESKTOP_POSITIONS = [
  'top-[5vh] left-5',
  'top-[20vh] left-7',
  'top-[33vh] left-7',
  'top-[47vh] left-7',
  'top-[5vh] left-44',
];

/**
 * Converts a Neon/Prisma Project record into the macOS Finder folder structure
 * consumed by Home.jsx, Finder.jsx, Text.jsx, and Image.jsx.
 */
export function mapProjectToFinderFolder(project, index = 0) {
  const children = [];

  const descriptionLines = Array.isArray(project.description) ? [...project.description] : [];
  if (project.techStack?.length) {
    descriptionLines.push(`Tech Stack: ${project.techStack.join(', ')}`);
  }

  children.push({
    id: `${project.id}-txt`,
    name: `${project.title} Project.txt`,
    icon: '/images/txt.png',
    kind: 'file',
    fileType: 'txt',
    position: 'top-5 left-10',
    subtitle: project.summary || undefined,
    description: descriptionLines,
  });

  if (project.liveUrl) {
    children.push({
      id: `${project.id}-url`,
      name: project.title,
      icon: '/images/safari.png',
      kind: 'file',
      fileType: 'url',
      href: project.liveUrl,
      position: 'top-10 right-20',
    });
  }

  if (project.imageUrl) {
    children.push({
      id: `${project.id}-img`,
      name: `${project.slug || 'preview'}.png`,
      icon: '/images/image.png',
      kind: 'file',
      fileType: 'img',
      position: 'top-52 right-80',
      imageUrl: project.imageUrl,
    });
  }

  if (project.githubUrl) {
    children.push({
      id: `${project.id}-git`,
      name: 'GitHub Repo',
      icon: '/images/safari.png',
      kind: 'file',
      fileType: 'url',
      href: project.githubUrl,
      position: 'top-36 left-10',
    });
  }

  if (project.designUrl) {
    children.push({
      id: `${project.id}-fig`,
      name: 'Design.fig',
      icon: '/images/plain.png',
      kind: 'file',
      fileType: 'fig',
      href: project.designUrl,
      position: 'top-60 right-20',
    });
  }

  return {
    id: project.id,
    name: project.title,
    icon: '/images/folder.png',
    kind: 'folder',
    position:
      project.finderPosition || DEFAULT_FINDER_POSITIONS[index % DEFAULT_FINDER_POSITIONS.length],
    windowPosition:
      project.windowPosition || DEFAULT_DESKTOP_POSITIONS[index % DEFAULT_DESKTOP_POSITIONS.length],
    raw: project,
    children,
  };
}
