// import type { StoryblokRichTextDoc } from "@storyblok/richtext";

declare interface Teaser {
  headline: string;
  body: StoryblokRichTextInput;
}

declare interface Feature {
  name: string;
}

declare interface Grid {
  columns: StoryblokBlockData<Feature>[];
}
