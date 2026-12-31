import { Router } from "express";

import {
  getStories,
  getStory,
} from "../controllers/stories.controller.js";

import {
  getChapters,
  getChapterDetails,
} from "../controllers/chapters.controller.js";

const storiesRouter = Router();

storiesRouter.get("/", getStories);
storiesRouter.get("/:slug", getStory);
storiesRouter.get("/:slug/chapters", getChapters);
storiesRouter.get("/:slug/chapters/:number", getChapterDetails);

export { storiesRouter };