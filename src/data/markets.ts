export interface Market {
  id: string
  name: string
  city: string
  coordinates: [number, number]
}

export const origin = {
  id: 'india',
  name: 'India',
  city: 'West coast of India',
  coordinates: [72.88, 19.07] as [number, number],
}

export const markets: Market[] = [
  { id: 'uae', name: 'United Arab Emirates', city: 'Jebel Ali', coordinates: [55.03, 25.01] },
  { id: 'us', name: 'United States', city: 'New York', coordinates: [-74.01, 40.71] },
  { id: 'de', name: 'Germany', city: 'Hamburg', coordinates: [9.99, 53.55] },
  { id: 'uk', name: 'United Kingdom', city: 'London', coordinates: [-0.12, 51.51] },
  { id: 'sa', name: 'Saudi Arabia', city: 'Jeddah', coordinates: [39.17, 21.54] },
  { id: 'nl', name: 'Netherlands', city: 'Rotterdam', coordinates: [4.48, 51.92] },
  { id: 'sg', name: 'Singapore', city: 'Singapore', coordinates: [103.82, 1.35] },
  { id: 'au', name: 'Australia', city: 'Sydney', coordinates: [151.21, -33.87] },
]
