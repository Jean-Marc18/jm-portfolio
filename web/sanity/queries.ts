import { defineQuery } from "next-sanity";

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(orderRank asc, year desc) {
    _id,
    name,
    "slug": slug.current,
    shortName,
    year,
    url,
    stack,
    "tag": { "fr": category[language == "fr"][0].value, "en": category[language == "en"][0].value },
    "sub": { "fr": subtitle[language == "fr"][0].value, "en": subtitle[language == "en"][0].value },
    "description": { "fr": description[language == "fr"][0].value, "en": description[language == "en"][0].value },
    "role": { "fr": role[language == "fr"][0].value, "en": role[language == "en"][0].value },
    coverImage { asset, alt, hotspot, crop },
    hasCaseStudy,
    color
  }
`);

export const SITE_CONTENT_QUERY = defineQuery(`{
    "settings": *[_id == "siteSettings"][0]{
      heroName,
      "heroTagline": { "fr": heroTagline[language == "fr"][0].value, "en": heroTagline[language == "en"][0].value },
      "projectsIntro": { "fr": projectsIntro[language == "fr"][0].value, "en": projectsIntro[language == "en"][0].value },
      "methodTitle": { "fr": methodTitle[language == "fr"][0].value, "en": methodTitle[language == "en"][0].value },
      "methodHighlight": { "fr": methodHighlight[language == "fr"][0].value, "en": methodHighlight[language == "en"][0].value },
      "methodText": { "fr": methodText[language == "fr"][0].value, "en": methodText[language == "en"][0].value },
      "methodLinks": methodLinks[]{ "label": { "fr": label[language == "fr"][0].value, "en": label[language == "en"][0].value }, url },
      "availabilityHeadline": { "fr": availabilityHeadline[language == "fr"][0].value, "en": availabilityHeadline[language == "en"][0].value },
      "availabilityShort": { "fr": availabilityShort[language == "fr"][0].value, "en": availabilityShort[language == "en"][0].value },
      "availabilityDetail": { "fr": availabilityDetail[language == "fr"][0].value, "en": availabilityDetail[language == "en"][0].value },
      "footerHeadline": { "fr": footerHeadline[language == "fr"][0].value, "en": footerHeadline[language == "en"][0].value },
      "status": { "fr": status[language == "fr"][0].value, "en": status[language == "en"][0].value },
      email,
      socialLinks[]{ label, url },
      "location": { "fr": location[language == "fr"][0].value, "en": location[language == "en"][0].value },
      "languages": { "fr": languages[language == "fr"][0].value, "en": languages[language == "en"][0].value },
      "cvUrl": cv.asset->url,
      yearsOfExperience,
      projectsCount,
      sectorsCount,
      "sectorsList": { "fr": sectorsList[language == "fr"][0].value, "en": sectorsList[language == "en"][0].value },
      technologiesCount,
      homeStack,
      "seoTitle": { "fr": seoTitle[language == "fr"][0].value, "en": seoTitle[language == "en"][0].value },
      "seoDescription": { "fr": seoDescription[language == "fr"][0].value, "en": seoDescription[language == "en"][0].value },
      "ogImage": ogImage.asset->url
    },
    "experiences": *[_type == "experience"] | order(startYear desc){
      company,
      "role": { "fr": role[language == "fr"][0].value, "en": role[language == "en"][0].value },
      "sector": { "fr": sector[language == "fr"][0].value, "en": sector[language == "en"][0].value },
      "location": { "fr": location[language == "fr"][0].value, "en": location[language == "en"][0].value },
      "context": { "fr": context[language == "fr"][0].value, "en": context[language == "en"][0].value },
      startYear,
      endYear,
      highlights[]{ fr, en },
      stack
    },
    "skills": *[_type == "skillCategory"] | order(orderRank asc){
      "title": { "fr": title[language == "fr"][0].value, "en": title[language == "en"][0].value },
      items
    },
    "services": *[_type == "service"] | order(orderRank asc){
      "title": { "fr": title[language == "fr"][0].value, "en": title[language == "en"][0].value },
      "summary": { "fr": summary[language == "fr"][0].value, "en": summary[language == "en"][0].value },
      "description": { "fr": description[language == "fr"][0].value, "en": description[language == "en"][0].value },
      tags[]{ fr, en },
      deliverables[]{ fr, en },
      featured,
      "badge": { "fr": badge[language == "fr"][0].value, "en": badge[language == "en"][0].value }
    },
    "faqs": *[_type == "faq"] | order(orderRank asc){
      "question": { "fr": question[language == "fr"][0].value, "en": question[language == "en"][0].value },
      "answer": { "fr": answer[language == "fr"][0].value, "en": answer[language == "en"][0].value }
    },
    "projectCount": count(*[_type == "project" && defined(slug.current)])
  }
`);

export const CASE_STUDY_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    name,
    hasCaseStudy,
      "kicker": { "fr": caseStudy.kicker[language == "fr"][0].value, "en": caseStudy.kicker[language == "en"][0].value },
      "intro": { "fr": caseStudy.intro[language == "fr"][0].value, "en": caseStudy.intro[language == "en"][0].value },
      "facts": caseStudy.facts[]{ "label": label{ fr, en }, "value": value{ fr, en } },
      "coverLine1": caseStudy.coverTitle.line1,
      "coverLine2": caseStudy.coverTitle.line2,
      "version": caseStudy.version,
      "productType": { "fr": caseStudy.productType[language == "fr"][0].value, "en": caseStudy.productType[language == "en"][0].value },
      "mainStack": caseStudy.mainStack,
      "contextTitle": { "fr": caseStudy.contextTitle[language == "fr"][0].value, "en": caseStudy.contextTitle[language == "en"][0].value },
      "contextTags": caseStudy.contextTags[]{ fr, en },
      "contextBody": { "fr": caseStudy.contextBody[language == "fr"][0].value, "en": caseStudy.contextBody[language == "en"][0].value },
      "approachLabel": { "fr": caseStudy.approachLabel[language == "fr"][0].value, "en": caseStudy.approachLabel[language == "en"][0].value },
      "approachTitle": { "fr": caseStudy.approachTitle[language == "fr"][0].value, "en": caseStudy.approachTitle[language == "en"][0].value },
      "approachIntro": { "fr": caseStudy.approachIntro[language == "fr"][0].value, "en": caseStudy.approachIntro[language == "en"][0].value },
      "approachPoints": caseStudy.approachPoints[]{ "title": title{ fr, en }, "description": description{ fr, en } },
      "featuresTitle": { "fr": caseStudy.featuresTitle[language == "fr"][0].value, "en": caseStudy.featuresTitle[language == "en"][0].value },
      "featuresIntro": { "fr": caseStudy.featuresIntro[language == "fr"][0].value, "en": caseStudy.featuresIntro[language == "en"][0].value },
      "features": caseStudy.features[]{ "title": title{ fr, en }, "description": description{ fr, en }, image{ asset, hotspot, crop }, size },
      "stackTitle": { "fr": caseStudy.stackTitle[language == "fr"][0].value, "en": caseStudy.stackTitle[language == "en"][0].value },
      "stackIntro": { "fr": caseStudy.stackIntro[language == "fr"][0].value, "en": caseStudy.stackIntro[language == "en"][0].value },
      "stackGroups": caseStudy.stackGroups[]{ "title": title{ fr, en }, items },
      "resultsTitle": { "fr": caseStudy.resultsTitle[language == "fr"][0].value, "en": caseStudy.resultsTitle[language == "en"][0].value },
      "results": caseStudy.results[]{ value, "label": label{ fr, en } }
  }
`);
