import { Router } from "express";

import { getStories } from "../controllers/stories.controller.js";

const storiesRouter = Router();

storiesRouter.get("/", getStories);

export { storiesRouter };