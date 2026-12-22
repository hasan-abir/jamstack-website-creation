interface Content {
  title: string;
  slug: string;
}

export default function getContent(): Promise<Content[]> {
  return Promise.resolve([
    {
      title: "Brothers are men",
      slug: "brothers",
    },
    {
      title: "Sisters are women",
      slug: "sisters",
    },
    {
      title: "Brother-Sisters are non-binaries",
      slug: "brother-sisters",
    },
  ]);
}
