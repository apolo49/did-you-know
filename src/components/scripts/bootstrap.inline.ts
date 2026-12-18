// Runs before Quartz injects the contentIndex fetch (prescript.js), so it can
// intercept the contentIndex.json response and patch the index entry before the
// graph (or search/explorer) ever sees it. The options are injected by the
// component as a preceding global assignment.
import { installFetchInterceptor } from "../../client-fetch";
import { getOptions, getState } from "../../client-state";

installFetchInterceptor(getOptions(), getState());
