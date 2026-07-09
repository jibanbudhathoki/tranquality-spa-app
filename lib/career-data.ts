export interface JobListing {
  id: string;
  title: string;
  location: string;
  type: string;
  industry: string;
  city: string;
  country: string;
  date: string;
  summary: string;
  fullDescription: string;
}

export const INITIAL_JOBS: JobListing[] = [
  {
    id: 'job-1',
    title: 'Spa Managers',
    location: 'Kathmandu, Kalanki',
    type: 'Full time',
    industry: 'Hospitality',
    city: 'Kathmandu',
    country: 'Nepal',
    date: '10/06/2026',
    summary: 'Job Title: Spa Manager Location: PKathmandu, ka;anki\nFull-Time Job Summary: We are looking for an experienced Spa Manager to oversee the daily...',
    fullDescription: 'We are looking for an experienced, detail-oriented Spa Manager to run our premier sanctuary in Kathmandu, Kalanki. You will oversee luxury client touchpoints, optimize daily therapist rosters, maintain organic herbal oil inventories, and ensure that our five-star gold standards of hospitality are implemented seamlessly every single day.'
  },
  {
    id: 'job-2',
    title: 'Spa Managers',
    location: 'Kathmandu, Kalanki',
    type: 'Full time',
    industry: 'Hospitality',
    city: 'Kathmandu',
    country: 'Nepal',
    date: '10/06/2026',
    summary: 'Job Title: Spa Manager Location: PKathmandu, ka;anki\nFull-Time Job Summary: We are looking for an experienced Spa Manager to oversee the daily...',
    fullDescription: 'To support our growing footprint, we are seeking a secondary proactive Spa Manager to guide customer experience, handle high-altitude herbal treatment planning, and coordinate with hotel managers to deliver high-quality wellness escape experiences at our premium outlets.'
  },
  {
    id: 'job-3',
    title: 'Spa Managers',
    location: 'Kathmandu, Kalanki',
    type: 'Full time',
    industry: 'Retail',
    city: 'Pokhara',
    country: 'Nepal',
    date: '10/06/2026',
    summary: 'Job Title: Spa Manager Location: PKathmandu, ka;anki\nFull-Time Job Summary: We are looking for an experienced Spa Manager to oversee the daily...',
    fullDescription: 'We are expanding our retail and wellness reach in Pokhara! We need highly motivated retail-wellness Spa Managers to oversee our organic essential oils sales counters & therapeutic treatment rooms in premier resort outlets.'
  },
  {
    id: 'job-4',
    title: 'Spa Managers',
    location: 'Kathmandu, Kalanki',
    type: 'Full time',
    industry: 'Retail',
    city: 'Pokhara',
    country: 'Nepal',
    date: '10/06/2026',
    summary: 'Job Title: Spa Manager Location: PKathmandu, ka;anki\nFull-Time Job Summary: We are looking for an experienced Spa Manager to oversee the daily...',
    fullDescription: 'Manage both customer relations and retail inventory of our premium essential oil lines at our bustling Pokhara Lakeside outlet.'
  }
];
