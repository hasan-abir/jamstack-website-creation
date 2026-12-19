declare interface Teaser {
  headline: string;
}

declare interface Feature {
  name: string;
}

declare interface Grid {
  columns: StoryblokBlockData<Feature>[];
}
