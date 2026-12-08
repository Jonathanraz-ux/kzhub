export type Locale = "en" | "fr";

export type TranslationKeys = {
  navHome: string;
  navOpportunities: string;
  navAbout: string;
  navServices: string;
  navResources: string;
  navNews: string;
  navContact: string;
  investorPortal: string;

  heroBrand: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroTrustLine: string;
  heroInvestmentNotice: string;
  heroCard1Badge: string;
  heroCard1Title: string;
  heroCard1Tag: string;
  heroCard2Badge: string;
  heroCard2Title: string;
  heroCard2Tag: string;

  statOpportunities: string;
  statMinerals: string;
  statExperience: string;
  statConnections: string;

  aboutLabel: string;
  aboutTitle: string;
  aboutDesc: string;
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  valuesTitle: string;
  teamTitle: string;
  bioLabel: string;
  bioTitle: string;
  bioSubtitle: string;
  bioDesc1: string;
  bioDesc2: string;
  bioLeaderDesc1: string;
  bioLeaderDesc2: string;
  bioFounderTitle: string;
  bioFounderSub: string;

  affiliationsLabel: string;
  affiliationsTitle: string;
  affiliationsSubtitle: string;
  affiliationsDesc: string;
  affiliationsBadge: string;
  affiliationsPartnerLabel: string;

  expertsLabel: string;
  expertsTitle: string;
  expertsSubtitle: string;
  expertRole1: string;
  expertRole2: string;
  expertRole3: string;
  expertRole4: string;
  expertRole5: string;
  expertRole6: string;
  expertRole7: string;
  expertTitle7: string;
  expertExpertise7: string;

  videoLabel: string;
  videoTitle: string;
  videoDesc: string;
  videoCaption: string;

  servicesLabel: string;
  servicesTitle: string;
  servicesDesc: string;

  mineralsLabel: string;
  mineralsTitle: string;
  mineralsDesc: string;

  whyChooseLabel: string;
  whyChooseTitle: string;

  responsibleLabel: string;
  responsibleTitle: string;
  responsibleDesc: string;

  processLabel: string;
  processTitle: string;
  processDesc: string;

  portfolioLabel: string;
  portfolioTitle: string;
  portfolioDesc: string;

  explorationLabel: string;
  explorationTitle: string;
  explorationDesc: string;
  explorationPhoto1Title: string;
  explorationPhoto1Caption: string;
  explorationPhoto2Title: string;
  explorationPhoto2Caption: string;
  explorationPhoto3Title: string;
  explorationPhoto3Caption: string;

  specimensLabel: string;
  specimensTitle: string;
  specimensDesc: string;
  specimensImageAlt: string;
  specimensOrderHint: string;
  specimensCta: string;
  specimen1Name: string;
  specimen1Tag: string;
  specimen1Desc: string;
  specimen2Name: string;
  specimen2Tag: string;
  specimen2Desc: string;
  specimen3Name: string;
  specimen3Tag: string;
  specimen3Desc: string;
  specimen4Name: string;
  specimen4Tag: string;
  specimen4Desc: string;

  newsLabel: string;
  newsTitle: string;
  newsDesc: string;
  newsBadge: string;
  newsCategory: string;
  newsPartner: string;
  newsItemTitle: string;
  newsItemDesc: string;
  newsImageAlt: string;
  newsCta: string;
  newsPortfolioCta: string;

  newsIntlBadge: string;
  newsIntlCategory: string;
  newsIntlCountries: string;
  newsIntlTitle: string;
  newsIntlDesc1: string;
  newsIntlDesc2: string;
  newsIntlPublication: string;
  newsIntlSource: string;
  newsIntlImageAlt: string;
  newsIntlCopyCta: string;
  newsIntlCopiedCta: string;

  faqLabel: string;
  faqTitle: string;
  faqQuestion1: string;
  faqAnswer1: string;
  faqQuestion2: string;
  faqAnswer2: string;
  faqQuestion3: string;
  faqAnswer3: string;
  faqQuestion4: string;
  faqAnswer4: string;
  faqQuestion5: string;
  faqAnswer5: string;
  faqQuestion6: string;
  faqAnswer6: string;

  contactLabel: string;
  contactTitle: string;
  contactDesc: string;
  legalInfoTitle: string;
  legalFormLabel: string;
  legalNifLabel: string;
  legalRcsLabel: string;
  legalStatLabel: string;
  legalSiegeLabel: string;
  officeLabel: string;
  emailLabel: string;
  phoneLabel: string;
  whatsappLabel: string;
  formName: string;
  formEmail: string;
  formCompany: string;
  formInterest: string;
  formInterestInvestment: string;
  formInterestPartnership: string;
  formInterestPortfolio: string;
  formInterestDueDiligence: string;
  formInterestOther: string;
  formMessage: string;
  formSubmit: string;
  formSending: string;
  formSuccessTitle: string;
  formSuccessDesc: string;
  formErrorDesc: string;

  footerHome: string;
  footerOpportunities: string;
  footerAbout: string;
  footerServices: string;
  footerResources: string;
  footerContact: string;
  footerRights: string;
  footerLegal: string;
  footerPrivacy: string;

  legalBackHome: string;
  legalLastUpdated: string;
  waGreeting: string;

  // Values
  valIntegrityTitle: string;
  valIntegrityDesc: string;
  valTransparencyTitle: string;
  valTransparencyDesc: string;
  valSustainabilityTitle: string;
  valSustainabilityDesc: string;
  valCollaborationTitle: string;
  valCollaborationDesc: string;

  // Services
  serMiningSitesTitle: string;
  serMiningSitesDesc: string;
  serAdvisoryTitle: string;
  serAdvisoryDesc: string;
  serAdminTitle: string;
  serAdminDesc: string;
  serDueDiligenceTitle: string;
  serDueDiligenceDesc: string;
  serCommunityTitle: string;
  serCommunityDesc: string;

  // Minerals
  minGoldName: string;
  minGoldDesc: string;
  minLithiumName: string;
  minLithiumDesc: string;
  minGraphiteName: string;
  minGraphiteDesc: string;
  minNickelName: string;
  minNickelDesc: string;
  minCobaltName: string;
  minCobaltDesc: string;
  minRareEarthsName: string;
  minRareEarthsDesc: string;
  minVanadiumName: string;
  minVanadiumDesc: string;
  minGemstonesName: string;
  minGemstonesDesc: string;
  minIndustrialName: string;
  minIndustrialDesc: string;

  // Why Choose
  whyVerifiedTitle: string;
  whyVerifiedDesc: string;
  whyLocalTitle: string;
  whyLocalDesc: string;
  whySupportTitle: string;
  whySupportDesc: string;
  whyTranspTitle: string;
  whyTranspDesc: string;
  whyNetworkTitle: string;
  whyNetworkDesc: string;

  // Responsible
  respHumanTitle: string;
  respHumanDesc: string;
  respEnvTitle: string;
  respEnvDesc: string;
  respSustTitle: string;
  respSustDesc: string;
  respEmployTitle: string;
  respEmployDesc: string;
  respEconomicTitle: string;
  respEconomicDesc: string;

  // Process Steps
  procExploreTitle: string;
  procExploreDesc: string;
  procEvalTitle: string;
  procEvalDesc: string;
  procVisitTitle: string;
  procVisitDesc: string;
  procDueTitle: string;
  procDueDesc: string;
  procAcqTitle: string;
  procAcqDesc: string;
  procLaunchTitle: string;
  procLaunchDesc: string;

  // New Corporate & Technical UI Keys
  heroSpecsTicker: string;
  filterAll: string;
  filterGold: string;
  filterLithium: string;
  filterGraphite: string;
  filterSurveys: string;
  
  tableCommodity: string;
  tableStage: string;
  tableRegion: string;
  tableArea: string;
  tablePermit: string;
  tableGeology: string;
  tableAccess: string;

  pillarsTitle: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;

  mapHoverHint: string;
  mapViewDeposit: string;

  // Our Site (Ambodilazana)
  siteLabel: string;
  siteTitle: string;
  siteSurtitle: string;
  siteHeading: string;
  siteDesc: string;
  siteMapBtn: string;

  // Documents & Location
  docsLocationLabel: string;
  docsLocationSurtitle: string;
  docsLocationTitle: string;
  docsLocationDesc: string;
  docsLocationViewFull: string;
  docsLocationClose: string;
  docsLocationZoomIn: string;
  docsLocationZoomOut: string;
  docsLocationResetZoom: string;
  docsLocationSampleBadge: string;

  // 1. Mining Permit — Sample
  permitDocLabel: string;
  permitDocTitle: string;
  permitDocDesc: string;
  permitDocAlt: string;

  // 2. Site Access Routes — Sample
  accessRoutesLabel: string;
  accessRoutesTitle: string;
  accessRoutesDesc: string;
  accessRoutesAlt: string;

  // 3. Location Map — Sample
  locationMapLabel: string;
  locationMapTitle: string;
  locationMapDesc: string;
  locationMapAlt: string;

  // Graphite Showcase
  graphiteSurtitle: string;
  graphiteTitle: string;
  graphiteHighlight: string;
  graphiteDesc: string;
  graphiteAlt: string;
  graphiteBadge: string;
  graphiteCta: string;
};

