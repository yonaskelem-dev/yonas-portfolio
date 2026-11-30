type ProjectDetails = {
  title: string;
  description: string;
  repoUrl?: string;
  liveUrl?: string;
};

export type Project = ProjectDetails &
  (
    | { image: string; mockupHeading?: never; mockupMenu?: never }
    | { image?: undefined; mockupHeading: string; mockupMenu: string[] }
  );
