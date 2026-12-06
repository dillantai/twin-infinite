import {defineQuery} from "next-sanity";

export const LANDING_PAGE_QUERY = defineQuery(`
  *[_id == "landingPage"][0]{
    title
  }
`);
