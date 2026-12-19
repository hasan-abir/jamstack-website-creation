import { createApiClient } from "@storyblok/api-client";
import { defineStoryblokBlocks } from "@storyblok/astro";
import PageContent from "./components/PageContent.astro";
import Teaser from "./components/Teaser.astro";
import Grid from "./components/Grid.astro";

export const apiClient = createApiClient({
  accessToken: import.meta.env.STORYBLOK_DELIVERY_API_TOKEN,
  region: "eu",
});

export const { StoryblokBlock } = defineStoryblokBlocks(() => ({
  components: {
    page: PageContent,
    teaser: Teaser,
    grid: Grid,
  },
}));
