import {defineQuery} from "next-sanity";

export const LANDING_PAGE_QUERY = defineQuery(`
  *[_id == "landingPage"][0]{
    "navigation": *[_id == "navigationBar"][0]{
      title,
      items[]{
        _key,
        title,
        "name": select(
          section == "hero" => *[_id == "landingPage"][0].hero.name,
          section == "statement" => *[_id == "landingPage"][0].statement.name,
          section == "whatWeDo" => *[_id == "landingPage"][0].whatWeDo.name,
          section == "howWeWork" => *[_id == "landingPage"][0].howWeWork.name,
          section == "whoWeWorkWith" => *[_id == "landingPage"][0].whoWeWorkWith.name,
          section == "whoWeAre" => *[_id == "landingPage"][0].whoWeAre.name,
          section == "selectProjects" => *[_id == "landingPage"][0].selectProjects.name,
          section == "letsWorkTogether" => *[_id == "landingPage"][0].letsWorkTogether.name
        ),
        "slug": select(
          section == "hero" => *[_id == "landingPage"][0].hero.slug.current,
          section == "statement" => *[_id == "landingPage"][0].statement.slug.current,
          section == "whatWeDo" => *[_id == "landingPage"][0].whatWeDo.slug.current,
          section == "howWeWork" => *[_id == "landingPage"][0].howWeWork.slug.current,
          section == "whoWeWorkWith" => *[_id == "landingPage"][0].whoWeWorkWith.slug.current,
          section == "whoWeAre" => *[_id == "landingPage"][0].whoWeAre.slug.current,
          section == "selectProjects" => *[_id == "landingPage"][0].selectProjects.slug.current,
          section == "letsWorkTogether" => *[_id == "landingPage"][0].letsWorkTogether.slug.current
        )
      }
    },
    "footer": *[_id == "navigationBar"][0]{
      footerText
    },
    "theme": *[_id == "navigationBar"][0]{
      textOnDark,
      textOnLight,
      linkOnDark,
      linkOnLight,
      backgroundColors[]{
        _key,
        name,
        value
      },
      sectionBackgrounds{
        navigation,
        hero,
        statement,
        whatWeDo,
        howWeWork,
        whoWeWorkWith,
        whoWeAre,
        selectProjects,
        letsWorkTogether,
        footer
      }
    },
    hero{
      "slug": slug.current,
      textOn,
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
    },
    whatWeDo{
      name,
      "slug": slug.current,
      topLeftText,
      topRightImage{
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
      },
      bottomLeftImage{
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
      },
      bottomRightText
    },
    howWeWork{
      name,
      "slug": slug.current,
      description,
      items[]{
        _key,
        heading,
        text
      }
    },
    whoWeWorkWith{
      name,
      "slug": slug.current,
      description,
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
    whoWeAre{
      name,
      "slug": slug.current,
      description,
      profiles[]{
        _key,
        text,
        portrait{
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
      }
    },
    selectProjects{
      name,
      "slug": slug.current,
      projects[]{
        _key,
        year,
        title,
        description
      }
    },
    letsWorkTogether{
      name,
      "slug": slug.current,
      description,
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
