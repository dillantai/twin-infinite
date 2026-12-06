import {defineQuery} from "next-sanity";

export const LANDING_PAGE_QUERY = defineQuery(`
  *[_id == "landingPage"][0]{
    "navigation": *[_id == "navigationBar"][0]{
      title,
      items[]{
        _key,
        title,
        section,
        "slug": select(
          section == "hero" => *[_id == "landingPage"][0].hero.slug.current,
          section == "statement" => *[_id == "landingPage"][0].statement.slug.current
        )
      }
    },
    hero{
      "slug": slug.current,
      text,
      image{
        alt,
        hotspot,
        crop,
        asset->{
          _id,
          metadata{
            lqip,
            dimensions{width, height}
          }
        }
      }
    },
    statement{
      "slug": slug.current,
      statement,
      description
    }
  }
`);

export const SEO_QUERY = defineQuery(`
  *[_id == "navigationBar"][0]{
    "title": seoTitle,
    "description": seoDescription,
    noIndex,
    "image": seoImage{
      alt,
      hotspot,
      crop,
      asset->{
        _id
      }
    }
  }
`);
