import { StateConfig } from './types'

export const punjabConfig: StateConfig = {
  code: 'PB',
  slug: 'punjab',
  name: 'Punjab',
  assemblyCount: 117,
  districtCount: 23,

  majorParties: ['AAP', 'INC', 'SAD', 'BJP', 'BSP', 'SAD(M)', 'LIP', 'CPI'],

  // Line-up of the latest assembly election (2022); earlier years come from the alliances table
  blocs: [
    {
      name: 'AAP',
      parties: ['AAP'],
      leaderImage: '/images/pb/bhagwant-mann.png',
      color: '#0072B0',
    },
    {
      name: 'INC',
      parties: ['INC'],
      leaderImage: '/images/karkae.webp',
      color: '#00BFFF',
    },
    {
      name: 'SAD Alliance',
      parties: ['SAD', 'BSP'],
      leaderImage: '/images/pb/sukhbir-badal.png',
      color: '#0F204A',
    },
    {
      name: 'NDA',
      parties: ['BJP', 'PLCP', 'SADS'],
      leaderImage: '/images/modi.png',
      color: '#FF9933',
    },
  ],

  partyColors: {
    AAP: '#0072B0',
    INC: '#00BFFF',
    CONG: '#00BFFF',
    SAD: '#0F204A',
    BJP: '#FF9933',
    BSP: '#1E3A8A',
    'SAD(M)': '#B8860B',
    LIP: '#DB2777',
    PPOP: '#65A30D',
    PLCP: '#0F766E',
    SADS: '#92400E',
    CPI: '#CC0000',
    CPM: '#CC0000',
    'CPI(M)': '#CC0000',
    IND: '#888888',
  },

  leaderImages: {
    AAP: '/images/pb/bhagwant-mann.png',
    SAD: '/images/pb/sukhbir-badal.png',
    'SAD(M)': '/images/pb/simranjit-mann.png',
    INC: '/images/karkae.webp',
    CONG: '/images/karkae.webp',
    BJP: '/images/modi.png',
  },

  mapGeoJson: '/geojson/punjab-assemblies.json',
  mapCenter: [31.0, 75.4],
  mapZoom: 8,

  electionYears: [2002, 2007, 2012, 2017, 2022],

  voterComparisonYears: { current: 2022, previous: 2017 },
  formerBoundaryYears: [2007, 2002],
  // Punjab has no Scheduled Tribe seats
  reservedSeatsPage: { stSeats: [] },

  historyStartYear: 2002,

  partyNameMap: {
    'AAM AADMI PARTY': 'AAP',
    AAAP: 'AAP',
    'INDIAN NATIONAL CONGRESS': 'INC',
    'SHIROMANI AKALI DAL': 'SAD',
    'BHARATIYA JANATA PARTY': 'BJP',
    'BAHUJAN SAMAJ PARTY': 'BSP',
    'SHIROMANI AKALI DAL (AMRITSAR)(SIMRANJIT SINGH MANN)': 'SAD(M)',
    'SHIROMANI AKALI DAL (SANYUKT)': 'SADS',
    'PUNJAB LOK CONGRESS PARTY': 'PLCP',
    "PEOPLE'S PARTY OF PUNJAB": 'PPOP',
    'LOK INSAAF PARTY': 'LIP',
    'COMMUNIST PARTY OF INDIA': 'CPI',
    'COMMUNIST PARTY OF INDIA (MARXIST)': 'CPI(M)',
    INDEPENDENT: 'IND',
    NOTA: 'NOTA',
  },

  defaultHashtags: [
    'Punjab',
    'PunjabElections',
    'PunjabPolitics',
    'IndiaStats',
    'AAP',
    'INC',
    'SAD',
    'BJP',
    'BhagwantMann',
    'PunjabPolls',
    'ElectionData',
  ],

  boothCountLabel: '24,700+',
  voterCountLabel: '2.1+ crore',
}
