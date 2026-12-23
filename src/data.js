import egu1 from './assets/events/egu26-1.jpg';
import egu2 from './assets/events/egu26-2.jpg';
import gghs1 from './assets/events/gghs26-1.jpg';
import gghs2 from './assets/events/gghs26-2.jpg';
import hack from './assets/events/grace-hackweek-1.jpg';
import gess from './assets/events/gess-sports-1.jpg';
import iism1 from './assets/events/iism-1.jpg';
import iism2 from './assets/events/iism-2.jpg';
import iism3 from './assets/events/iism-3.jpg';
import tiger1 from './assets/events/tiger26-1.jpg';
import tiger2 from './assets/events/tiger26-2.jpg';
import tiger3 from './assets/events/tiger26-3.jpg';
import tiger4 from './assets/events/tiger26-4.jpg';
import tiger5 from './assets/events/tiger26-5.jpg';
import ganga1 from './assets/ganga_survey1.jpg';
import ganga2 from './assets/ganga_survey2.jpg';
import stok1 from './assets/stok_glacier1.jpg';
import stok2 from './assets/stok_glacier2.jpg';
import stok3 from './assets/stok_glacier3.jpg';
import sports1 from './assets/sports1.jpg';
import sports2 from './assets/sports2.jpg';
import sports3 from './assets/sports3.jpg';
import sports4 from './assets/sports4.jpg';
import sports5 from './assets/sports5.jpg';
import headshot from './assets/headshot.jpg';
import graceBg from './assets/grace_bg.jpg';
import graceDownscaling from './assets/grace_downscaling.jpg';

export { graceBg, graceDownscaling };
export const heroPhoto = headshot;

export const profile = {
  name: 'Chethan V A',
  title: 'PhD Researcher in Water Research',
  affiliation: 'Interdisciplinary Centre for Water Research (ICWaR), Indian Institute of Science, Bangalore',
  tagline:
    'Satellite gravimetry, ocean tide models and the water cycle: making Earth’s time-variable gravity field more reliable.',
  email: 'chethanv@iisc.ac.in',
  cv: '/Chethan_V_A_Resume.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/chethan-v-a-9996b8215/',
    researchgate: 'https://www.researchgate.net/profile/Chethan-V-A-2',
    github: 'https://github.com/chethanram7009/',
    website: 'https://portfolio-chethanram7009va.vercel.app/',
  },
};

export const about = [
  'I am a PhD student at the Interdisciplinary Centre for Water Research (ICWaR), Indian Institute of Science, Bangalore, supervised by Dr.-Ing. Bramha Dutt Vishwakarma. My doctoral work characterises the errors in ocean tide models and their effect on gravity field recovery from GRACE-FO, and looks ahead to the Next-Generation Gravimetry Mission (NGGM).',
  'Before IISc, I completed an M.Tech in Remote Sensing and GIS (Water Resources) at the Indian Institute of Remote Sensing, ISRO, where I downscaled GRACE terrestrial water storage to study groundwater and drought in the Ganga Basin, and a B.Tech in Agricultural Engineering at UAS Bangalore (GKVK) with three university gold medals.',
  'Beyond research I enjoy spending my time with various sports: badminton, kho-kho, tennis, cricket and athletics. I also volunteer with the Notebook Drive community, taking career guidance and notebooks to rural school students.',
];

export const facts = [
  { value: '5', label: 'Publications (2022–2026)' },
  { value: 'AIR 40', label: 'GATE Geomatics Engineering, 2023' },
  { value: '3', label: 'University gold medals, B.Tech' },
];

export const education = [
  { school: 'Indian Institute of Science, Bangalore', degree: 'PhD in Engineering with Water Research', period: '2023 – present', score: 'CGPA 8.7 / 10' },
  { school: 'Indian Institute of Remote Sensing, ISRO', degree: 'M.Tech Remote Sensing and GIS — Water Resources', period: '2021 – 2023', score: 'CGPA 8.6 / 10' },
  { school: 'University of Agricultural Sciences, GKVK, Bangalore', degree: 'B.Tech Agricultural Engineering', period: '2017 – 2021', score: 'CGPA 8.89 / 10' },
];

export const interests = [
  'Geodesy', 'Gravity Field Retrieval', 'Quantum Gravimetry', 'Ocean Tide Models', 'Remote Sensing & GIS', 'Hydrology',
  'Groundwater', 'Climate Change', 'Earth System Modelling', 'Digital Image Processing', 'Agricultural Sciences',
];

export const researchThemes = [
  {
    icon: '🛰️',
    title: 'Satellite gravimetry & ocean tides',
    text: 'Quantifying how errors in ocean tide models leak into GRACE-FO gravity field solutions, and how tidal aliasing will affect the Next-Generation Gravimetry Mission.',
  },
  {
    icon: '💧',
    title: 'Groundwater & hydrology',
    text: 'Using GRACE storage change with in-situ wells to understand groundwater depletion, specific yield, and drought across river basins.',
  },
  {
    icon: '🌍',
    title: 'Climate & human impacts',
    text: 'Separating climatic and anthropogenic drivers of water-storage change using Bayesian change-point detection and wavelet analysis.',
  },
];

export const dissertation = [
  {
    title: 'Understanding the Errors in Ocean Tide Models for Gravity Field Recovery',
    period: 'Aug 2023 – present',
    status: 'PhD · ongoing',
    advisor: 'Dr.-Ing. Bramha Dutt Vishwakarma (ICWaR, IISc)',
    points: [
      'Assessed the impact of ocean tide models on GRACE-FO gravity field recovery through K-band range-acceleration post-fit residual analysis.',
      'Evaluated ocean tide model errors in terms of tidal amplitudes and gravity potential at orbital pass-time scale.',
      'Next: estimate the variance–covariance matrix from orbit-scale inter-model errors and co-estimate gravity field and ocean tidal parameters in a stochastic modelling framework.',
      'Analysing the impact of tidal aliasing on the Next-Generation Gravimetry Mission (NGGM).',
    ],
    tags: ['GRACE-FO', 'Ocean tides', 'K-band ranging', 'GROOPS', 'NGGM'],
    image: graceBg,
  },
  {
    title: 'Downscaling GRACE Terrestrial Water Storage for Drought Assessment',
    period: 'Jun 2022 – Jun 2023',
    status: 'M.Tech · completed',
    advisor: 'Dr. Bhaskar Ramchandra Nikam (IIRS-ISRO)',
    points: [
      'Downscaled GRACE ΔTWSA from 1° to 0.25° over the Ganga Basin with machine learning (RF, XGBoost, PLSR); Random Forest performed best (R² = 0.5–0.7).',
      'Groundwater storage declined by 0.717 cm/year on average, with severe depletion in north-western India and Delhi-NCR (4.69–7.16 cm/year).',
      'Integrated meteorological, hydrological and groundwater drought assessment (SPI, GRACE-DSI, GRACE-GGDI).',
    ],
    tags: ['GRACE', 'Random Forest', 'Drought', 'Ganga Basin'],
    image: graceDownscaling,
  },
  {
    title: 'Ergonomically Designed Farm Tools for Weeding in Row Crops',
    period: 'Aug 2020 – Apr 2021',
    status: 'B.Tech · completed',
    advisor: 'Dr. Prasanna Kumar (GKVK, UASB)',
    points: ['Designed and developed a dibbler, scrapper and tiller attachments for weeding and sowing in row crops, and evaluated them across crops.'],
    tags: ['Agricultural engineering', 'Design'],
  },
];

export const projects = [
  {
    title: 'Climate Change and Human Activities on Water Resources in the Helmand River Basin',
    period: 'Aug 2023 – Nov 2025',
    kind: 'Group project',
    text: 'Remote sensing, Bayesian change-point detection and wavelet analysis identify 1997 as a regime shift. About 40 Gt of water storage was lost over two decades, of which roughly 55% is attributed to human activity and the rest to climate change.',
    tags: ['GRACE', 'Change-point detection', 'Wavelets'],
  },
  {
    title: 'Specific Yield of Groundwater Systems Declines Exponentially with Water Table',
    period: 'Aug 2023 – Mar 2025',
    kind: 'Group project',
    text: 'Combining satellite gravimetry with in-situ wells shows specific yield is not constant. One exponential form fits worldwide, and groundwater available at some locations is up to 80% less than estimated with a constant Sy.',
    tags: ['Satellite gravimetry', 'Groundwater'],
  },
  {
    title: 'Streamflow and Drought Assessment over the Cauvery Basin',
    period: 'Aug 2023 – Nov 2023',
    kind: 'Course project',
    text: 'Streamflow estimated with the lumped “abcd” model and the semi-distributed SWAT model; SWAT performed better (NSE 0.4, R² 0.5) and was used to predict flows in ungauged sub-basins.',
    tags: ['SWAT', 'Streamflow'],
  },
  {
    title: 'Web-based Preparedness against Landslides and Floods',
    period: 'Jun – Jul 2022',
    kind: 'Group project',
    text: 'A web interface to visualise flood and landslide regions of Ernakulam and Kottayam (Kerala) in real time and locate the nearest rescue sites.',
    tags: ['Web GIS', 'Disaster management'],
  },
];

export const publications = [
  {
    year: 2026,
    authors: 'Anandagowda, C.V., Nikam, B.R., Kannaujiya, S.',
    title: 'Downscaling GRACE storage change to analyze groundwater dynamics and drought evaluation in the Ganga Basin',
    venue: 'Environmental Monitoring and Assessment 198, 1146',
    doi: 'https://doi.org/10.1007/s10661-026-16002-9',
    first: true,
  },
  {
    year: 2026,
    authors: 'Suryawanshi, M.R., Kumar, K.S., Shaw, B., Anandagowda, C.V., et al.',
    title: 'Estimating specific yield from GRACE-based storage change and groundwater levels across India',
    venue: 'Hydrogeology Journal',
    doi: 'https://doi.org/10.1007/s10040-026-03195-z',
  },
  {
    year: 2026,
    authors: 'Shaw, B., Kona, S.V., Sharma, P., Anandagowda, C.V., et al.',
    title: 'Attribution of climate change and anthropogenic activities on regional to global scale water cycle: a comprehensive review',
    venue: 'Environmental Research Communications',
    doi: 'https://doi.org/10.1088/2515-7620/ae8f12',
  },
  {
    year: 2025,
    authors: 'Kuruva, S.K., Suryawanshi, M.R., Shakya, A., V.A., Chethan, et al.',
    title: 'Quality controlled, reliable groundwater level data with corresponding specific yield over India',
    venue: 'Scientific Data 12, 1609',
    doi: 'https://doi.org/10.1038/s41597-025-05899-5',
  },
  {
    year: 2022,
    authors: 'Abhinav, A., Chethan, V.A., Pancholi, S., et al.',
    title: 'GIS based infrastructure planning of cold storages for crop preservation: a case study of Kolar District, Karnataka',
    venue: 'Spatial Information Research 30, 489–495',
    doi: 'https://doi.org/10.1007/s41324-022-00446-5',
  },
];

export const talks = [
  { date: 'Sep 2026', event: 'TIGER Symposium in Geodesy', place: 'Gävle, Sweden', title: 'Characterizing Errors in Ocean Tide Models for Improved Satellite Gravity Field Recovery', note: 'IAG travel grant' },
  { date: 'Oct 2026', event: 'Gravity, Geoid and Height Systems (GGHS) Symposium', place: 'INSA, New Delhi', title: 'Ocean Tide Model Error Characterization' },
  { date: 'May 2026', event: 'EGU General Assembly 2026', place: 'Vienna, Austria', title: 'Understanding the errors in ocean tide models for improved GRACE gravity field recovery' },
  { date: 'Oct 2025', event: 'XIIth Scientific Assembly of IAHS', place: 'IIT Roorkee', title: 'Climatic shift and human activities have resulted in a loss of 40 Gt water storage from the Helmand River basin over the last two decades' },
  { date: 'Nov 2023', event: 'ISG-ISRS National Symposium', place: 'Symbiosis, Pune', title: 'Inter-annual Groundwater Storage Assessment over Ganga–Brahmaputra River Belt' },
];

export const training = [
  { date: 'Mar 2025', title: 'Microwave Remote Sensing in Hydrology', place: 'ICWaR, IISc', text: 'Four-week intensive course by Prof. Jasmeet Judge (University of Florida).' },
  { date: 'Oct 2024', title: 'GRACE Hackweek — time-variable gravity from GRACE/GRACE-FO', place: 'IIT Kanpur', text: 'Adjustment theory, physical geodesy, orbit theory, gravity field recovery and climate applications.' },
  { date: 'Jun 2024', title: 'Satellite Geodesy for Earth System Science', place: 'IISc Bangalore', text: 'Course by Prof. Jonathan Bamber (Bristol) and TUM: GNSS, altimetry, InSAR, space gravimetry.' },
  { date: 'Dec 2023', title: 'Uncertainty Quantification in Model-Based Simulation', place: 'Axis Bank Centre for Mathematics and Computing, IISc', text: 'Random processes, sensitivity analysis, Bayesian computation (MCMC, particle filters).' },
];

export const skills = [
  { group: 'Programming & analysis', items: ['Python', 'MATLAB', 'Google Earth Engine', 'Scikit-learn', 'GDAL', 'Time-series analysis'] },
  { group: 'GIS & remote sensing', items: ['ArcGIS', 'QGIS', 'ERDAS Imagine'] },
  { group: 'Hydrological models', items: ['SWAT', 'HEC-HMS', 'HEC-RAS'] },
  { group: 'Gravity field modelling', items: ['GROOPS', 'GRACETOOLS'] },
];

export const awards = [
  { year: '2026', text: 'IAG Travel Grant to attend the TIGER Symposium, Sweden.' },
  { year: '2023', text: 'Best Poster Award, National Symposium, IIRS.' },
  { year: '2023', text: 'GATE Geomatics Engineering — All India Rank 40.' },
  { year: '2022', text: 'Golden Jubilee Fellowship, IIRS-ISRO, for top academic performance.' },
  { year: '2021', text: 'Three gold medals for highest OGPA in B.Tech: University Gold Medal, Sir M. Visvesvaraya and Dr. S. Javaregowda gold medals.' },
  { year: '2016', text: 'Second place, state-level science exhibition (smart-city prototype), Karnataka Rajya Vignana Parishat.' },
];

export const coursework = [
  'Geodetic Signal Processing', 'Satellite Geodesy', 'Watershed Modeling', 'Mathematical Methods in Climate Science',
  'Data Analysis for Earth System Science', 'Statistics and Programming for Geodata', 'Digital Image Processing',
  'Remote Sensing', 'Geographic Information System', 'Linear Algebra', 'Engineering Mathematics', 'Data Structures',
];

export const service = [
  'Organised the ICWaR Open Day at IISc (2024), attended by more than 10,000 visitors.',
  'Active member of the Notebook Drive (NBD) community at IISc: career guidance and notebook distribution for rural school students.',
  'Secretary, Planetary Science Club, Dehradun (2024–2025): seminars and workshops on remote sensing and planetary science.',
  'Sports Secretary, IIRS-ISRO Dehradun (2021–2023).',
];

export const sportsAwards = [
  'Gold medal ×2, Badminton Premier League, IISc (2024–2025)',
  'Gold medal ×2, Kho-Kho, Inter-IISER & IISc Sports Meet (Trivandrum 2023, Pune 2024)',
  'Winner, Inter-departmental Kho-Kho, IISc (2024)',
  'Silver, 800 m, SPECTRUM, IISc (2024)',
  'Gold, Badminton and Volleyball, IIRS Dehradun (2022, 2023)',
];

export const fieldwork = [
  {
    title: 'Hydro-geological survey of the Ganga Basin',
    text: 'Groundwater assessment, river morphology and water-quality measurements at multiple sites, with hands-on survey instruments.',
    images: [
      { src: ganga1, alt: 'Data collection during the Ganga Basin survey' },
      { src: ganga2, alt: 'Field team at the river, Ganga Basin survey' },
    ],
  },
  {
    title: 'Glacier expedition, Stok Glacier (Ladakh)',
    text: 'Scientific expedition on glacier dynamics, snow cover and climate interactions in the Himalaya.',
    images: [
      { src: stok1, alt: 'Expedition team, Stok Glacier' },
      { src: stok2, alt: 'View of Stok Glacier' },
      { src: stok3, alt: 'Stok Glacier landscape' },
    ],
  },
];

export const gallery = [
  { src: tiger3, alt: 'At the TIGER Symposium venue, Gävle, Sweden', cap: 'TIGER Symposium · Sweden · Sep 2026', tall: true },
  { src: egu2, alt: 'Presenting the poster at EGU26', cap: 'EGU General Assembly · Vienna · May 2026' },
  { src: egu1, alt: 'At EGU26', cap: 'EGU26 · Vienna', tall: true },
  { src: gghs2, alt: 'Networking at GGHS 2026', cap: 'GGHS Symposium · New Delhi · Oct 2026' },
  { src: gghs1, alt: 'At GGHS 2026', cap: 'GGHS 2026 · New Delhi' },
  { src: tiger1, alt: 'TIGER Symposium, Sweden', cap: 'TIGER Symposium · Sweden' },
  { src: tiger2, alt: 'TIGER Symposium, Sweden', cap: 'TIGER Symposium · Sweden', tall: true },
  { src: tiger4, alt: 'TIGER Symposium, Sweden', cap: 'TIGER Symposium · Sweden', tall: true },
  { src: tiger5, alt: 'TIGER Symposium, Sweden', cap: 'TIGER Symposium · Sweden', tall: true },
  { src: hack, alt: 'GRACE Hackweek, IIT Kanpur', cap: 'GRACE Hackweek · IIT Kanpur · Oct 2024', tall: true },
  { src: iism1, alt: 'IISM sports meet', cap: 'Inter-IISER & IISc Sports Meet' },
  { src: iism2, alt: 'IISM sports meet', cap: 'Inter-IISER & IISc Sports Meet', tall: true },
  { src: iism3, alt: 'IISM sports meet', cap: 'Inter-IISER & IISc Sports Meet' },
  { src: gess, alt: 'GESS group sports meet', cap: 'GESS Group Sports Meet · Feb 2026' },
  { src: sports1, alt: 'Sports', cap: 'Sports at IISc' },
  { src: sports2, alt: 'Sports', cap: 'Sports at IISc' },
  { src: sports3, alt: 'Sports', cap: 'Sports at IISc' },
  { src: sports4, alt: 'Sports', cap: 'Sports at IISc' },
  { src: sports5, alt: 'Sports', cap: 'Sports at IISc' },
];
