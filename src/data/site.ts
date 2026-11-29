export interface NavItem {
  label: string;
  href: string;
}

export interface DestinationPort {
  id: string;
  name: string;
  city: string;
  country: string;
  region: "Europe" | "Middle East" | "Asia-Pacific" | "North America" | "United Kingdom";
  coordinates: { x: number; y: number }; // percentage on stylized world map
  typicalTransitDays: string;
  handlingVolume: string;
  primaryCommodities: string[];
}

export interface ExportProcessStep {
  stepNumber: string;
  title: string;
  shortDesc: string;
  details: string;
  iconName: string;
  verificationCheck: string;
}

export const SITE_CONFIG = {
  name: "ATLANTA Import and Export",
  brandMark: "ATLANTA",
  fullLegalName: "ATLANTA EXPORTS (Proprietorship — Rajkumar Senthilkumar)",
  tagline: "Direct Origin Agricultural Commodities, Sea Freight & Certified Provenance",
  editorialClosingLine: "From farmgate origin to global seaports.",
  portfolioPdfUrl: "/documents/company-portfolio.pdf",
  legalRegistrations: {
    tradeName: "ATLANTA EXPORTS",
    legalName: "Rajkumar Senthilkumar",
    constitution: "Proprietorship",
    iecNumber: "JXSPS8773N",
    iecIssueDate: "11/06/2024",
    iecFileNumber: "CHNIECPAPPLY00008130AM25",
    iecAuthority: "Directorate General of Foreign Trade (DGFT), Addl. DGFT Chennai",
    gstin: "33JXSPS8773N1ZZ",
    gstIssueDate: "23/07/2024",
    gstJurisdiction: "Chidambaram - I, Tamil Nadu (Form GST REG-06)",
    registeredPrincipalAddress: "47F, Kumaran Street, Chidambaram, Cuddalore, Tamil Nadu 608001, India",
  },
  visionAndMission: {
    vision:
      "To build ATLANTA EXPORTS into a trusted, farm-transparent Indian agro-export house connecting regional growers across Tamil Nadu and South India with international wholesale, retail, and food-processing buyers through consistent export grading, lab-verified safety, and reliable port execution.",
    missionHeadline:
      "Delivering farm-fresh Indian spices, vegetables, coconut produce, and tropical fruits under strict statutory compliance and responsive trade execution.",
    missionPoints: [
      {
        title: "Direct Origin Sourcing",
        description:
          "Partner directly with growers, coconut estates, and regional mandis across Tamil Nadu and neighboring agricultural belts to maintain fresh harvest custody and fair farmgate pricing.",
      },
      {
        title: "Statutory & Quality Discipline",
        description:
          "Operate every export consignment in strict conformity with DGFT IEC, GST, APEDA, Coconut Development Board, MSME, and destination phytosanitary / MRL food-safety norms.",
      },
      {
        title: "Dependable Cold-Chain & Documentation",
        description:
          "Safeguard shelf life through hydro-cooling and protective export packaging while delivering clean, on-time IncoTerms 2020 shipping documents with zero customs friction.",
      },
    ],
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Quality", href: "/quality" },
    { label: "Export Process", href: "/export-process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],

  // Contact details
  contact: {
    email: "trade@atlanta-exports.com",
    salesDesk: "+91 98765 43210 (ATLANTA Trade Desk)",
    emergencyLogistics: "+91 98200 12345 (Port Logistics Operations)",
    registeredOffice: "47F, Kumaran Street, Chidambaram, Cuddalore, Tamil Nadu 608001, India",
    packingFacility: "ATLANTA Cold-Storage & Export Dispatch Corridor, Tamil Nadu (Chennai / Ennore Port Access)",
    businessHours: "Monday – Saturday: 08:30 – 19:30 IST / 24/7 Trade Desk Support",
  },

  complianceCertifications: [
    {
      code: "IEC · JXSPS8773N",
      name: "DGFT Importer-Exporter Code (IEC)",
      authority: "Ministry of Commerce & Industry — Office of the Addl. DGFT, Chennai",
      scope: "Authorized International Import-Export Registration for ATLANTA EXPORTS (Issued 11/06/2024 · File No. CHNIECPAPPLY00008130AM25)",
      status: "Verified Govt. Registration",
      isDemo: false,
    },
    {
      code: "GST · 33JXSPS8773N1ZZ",
      name: "GST Registration Certificate (Form GST REG-06)",
      authority: "Goods and Services Tax, Government of India — Chidambaram - I, Tamil Nadu",
      scope: "Active Regular Taxpayer Registration for ATLANTA EXPORTS at 47F Kumaran Street, Chidambaram, Cuddalore 608001 (Effective 23/07/2024)",
      status: "Active Regular GSTIN",
      isDemo: false,
    },
    {
      code: "APEDA",
      name: "APEDA Registered Exporter (RCMC)",
      authority: "Agricultural & Processed Food Products Export Development Authority",
      scope: "Registered Exporter for Scheduled Fresh Vegetables, Tropical Fruits, Agro Commodities & Spices",
      status: "Active Registry",
      isDemo: false,
    },
    {
      code: "COCONUT BOARD",
      name: "Coconut Development Board (CDB) Registration",
      authority: "Coconut Development Board — Ministry of Agriculture & Farmers Welfare, Govt. of India",
      scope: "Certified Export Registration for Mature Coconuts, Desiccated Coconut, Virgin Coconut Oil & Value-Added Products",
      status: "Board Registered",
      isDemo: false,
    },
    {
      code: "MSME (UDYAM)",
      name: "MSME Udyam Enterprise Registration",
      authority: "Ministry of Micro, Small & Medium Enterprises, Government of India",
      scope: "Recognized Export-Oriented Micro/Small Enterprise Eligible for Government Trade Facilitation & Priority Dispatch",
      status: "Govt. Recognized",
      isDemo: false,
    },
    {
      code: "FSSAI & PHYTO",
      name: "FSSAI Food Safety & NPPO Phytosanitary Clearance",
      authority: "Food Safety & Standards Authority of India / Plant Quarantine (DPPQ&S)",
      scope: "Consignment-wise Export Hygiene, Certificate of Origin (COO), Phytosanitary Certificate (PSC) & Batch COA Compliance",
      status: "Every Shipment Cleared",
      isDemo: false,
    }
  ],

  destinationPorts: [
    {
      id: "port-rotterdam",
      name: "Port of Rotterdam",
      city: "Rotterdam",
      country: "Netherlands",
      region: "Europe",
      coordinates: { x: 49.5, y: 31.0 },
      typicalTransitDays: "24 – 28 Days (Via Suez/Direct)",
      handlingVolume: "High-frequency Weekly Reefer Discharges",
      primaryCommodities: ["Grapes", "Bhagwa Pomegranates", "Tellicherry Black Pepper", "Curcumin Turmeric"],
    },
    {
      id: "port-jebelali",
      name: "Jebel Ali Port (DP World)",
      city: "Dubai",
      country: "United Arab Emirates",
      region: "Middle East",
      coordinates: { x: 63.5, y: 44.5 },
      typicalTransitDays: "4 – 6 Days (Direct Fast Lane)",
      handlingVolume: "Bi-weekly 40ft Reefer Schedules",
      primaryCommodities: ["Nashik Red Onions", "Tender Okra", "Fresh Drumsticks", "G9 Bananas"],
    },
    {
      id: "port-singapore",
      name: "Port of Singapore (PSA)",
      city: "Singapore",
      country: "Singapore",
      region: "Asia-Pacific",
      coordinates: { x: 78.5, y: 55.0 },
      typicalTransitDays: "7 – 9 Days",
      handlingVolume: "Scheduled Feeder & Direct Liner Lines",
      primaryCommodities: ["Guntur Dried Chillies", "Turmeric Fingers", "Fresh Vegetables"],
    },
    {
      id: "port-newyork",
      name: "Port of New York and New Jersey",
      city: "New York / Newark",
      country: "United States",
      region: "North America",
      coordinates: { x: 26.5, y: 37.0 },
      typicalTransitDays: "28 – 34 Days (Deep-Sea Express)",
      handlingVolume: "USDA-APHIS Approved Controlled Atmosphere",
      primaryCommodities: ["Irradiated Alphonso Mangoes", "Black Pepper TGSEB", "Curcumin 5% Turmeric"],
    },
    {
      id: "port-london",
      name: "London Gateway / Southampton",
      city: "London",
      country: "United Kingdom",
      region: "United Kingdom",
      coordinates: { x: 47.0, y: 30.0 },
      typicalTransitDays: "22 – 26 Days",
      handlingVolume: "Scheduled Multi-temperature Box Arrivals",
      primaryCommodities: ["Exotic Fruits", "Single-origin Spices", "Prepared Vegetables"],
    },
  ] as DestinationPort[],

  exportProcessSteps: [
    {
      stepNumber: "01",
      title: "Ethical Farmgate Procurement & Field Assay",
      shortDesc: "Harvested directly at calibrated physiological maturity.",
      details: "Our agronomists inspect crops at the farmgate, measuring Brix sweetness, diameter calipers, and checking pre-harvest intervals for pesticide stewardship.",
      iconName: "Sprout",
      verificationCheck: "Field Moisture & Residue Screen",
    },
    {
      stepNumber: "02",
      title: "Optical Grading, Lab Testing & Sorting",
      shortDesc: "Automated weight/diameter sorting and laser optical impurity detection.",
      details: "Produce enters automated grading lines where sub-standard pieces are culled. Spices undergo dual aspiration, magnetic separation, and HPLC active-compound analysis.",
      iconName: "Microscope",
      verificationCheck: "ISO 17025 Accredited Lab Certificate",
    },
    {
      stepNumber: "03",
      title: "Atmosphere-Controlled & Protective Packing",
      shortDesc: "Food-grade ventilated boxes, Banavac liners, and custom vacuum pouches.",
      details: "Vegetables receive forced-air hydro-cooling within 3 hours. Spices are vacuum-sealed with desiccant sachets in tamper-proof export bales to eliminate moisture migration.",
      iconName: "PackageCheck",
      verificationCheck: "Telescopic Burst-Strength Certification",
    },
    {
      stepNumber: "04",
      title: "Customs Documentation, Phytosanitary & APEDA Seals",
      shortDesc: "Complete regulatory papers prepared with zero margin for demurrage.",
      details: "Consignment-specific Phytosanitary Certificate (PSC), Certificate of Origin (COO), Bill of Lading (BL), and Fumigation clearance are processed digitally ahead of arrival.",
      iconName: "FileCheck2",
      verificationCheck: "Electronic Plant Quarantine Clearance",
    },
    {
      stepNumber: "05",
      title: "Reefer Pre-Cooling & Vessel Containerization",
      shortDesc: "Precision cold-chain unbroken from packhouse to vessel deck.",
      details: "Containers are pre-cooled to exact commodity setpoints (e.g. 13.5°C for bananas, 0°C for onions). Continuous GPS dataloggers track pulp temperature and RH every 15 minutes.",
      iconName: "Truck",
      verificationCheck: "GPS Live Reefer Telemetry Log",
    },
    {
      stepNumber: "06",
      title: "Ocean Transit & Destination Port Consignee Handover",
      shortDesc: "Seamless delivery with full traceability to destination berths worldwide.",
      details: "Real-time vessel tracking, transshipment notifications, and swift release documentation delivered to the importing broker for immediate customs clearance.",
      iconName: "Anchor",
      verificationCheck: "Clean Bill of Lading & Destination Release",
    },
  ] as ExportProcessStep[],
};
