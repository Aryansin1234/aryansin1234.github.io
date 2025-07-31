/**
 * LinkedIn Helper Utility
 * 
 * This utility helps manage LinkedIn profile URLs which may change over time.
 * It provides a central place to update LinkedIn URLs when they change.
 */

interface LinkedInProfile {
  id: string;
  url: string;
}

// Map of LinkedIn profiles with unique IDs
// When LinkedIn changes a URL, you only need to update it here
const linkedInProfiles: Record<string, LinkedInProfile> = {
  sarahJohnson: {
    id: 'sarah-johnson',
    url: 'https://www.linkedin.com/in/sarah-johnson-profile/'
  },
  michaelChen: {
    id: 'michael-chen',
    url: 'https://www.linkedin.com/in/michael-chen-profile/'
  },
  emilyRodriguez: {
    id: 'emily-rodriguez',
    url: 'https://www.linkedin.com/in/emily-rodriguez-profile/'
  },
  davidKim: {
    id: 'david-kim',
    url: 'https://www.linkedin.com/in/david-kim-profile/'
  },
  lisaWang: {
    id: 'lisa-wang',
    url: 'https://www.linkedin.com/in/lisa-wang-profile/'
  }
};

/**
 * Get a LinkedIn profile URL by ID
 * @param id The profile ID
 * @returns The LinkedIn profile URL
 */
export const getLinkedInUrl = (id: string): string => {
  const profile = linkedInProfiles[id];
  if (!profile) {
    console.warn(`LinkedIn profile with ID "${id}" not found`);
    return '#';
  }
  return profile.url;
};

/**
 * Get all LinkedIn profiles
 * @returns All LinkedIn profiles
 */
export const getAllLinkedInProfiles = (): Record<string, LinkedInProfile> => {
  return { ...linkedInProfiles };
};

/**
 * Update a LinkedIn profile URL
 * @param id The profile ID
 * @param newUrl The new LinkedIn profile URL
 */
export const updateLinkedInUrl = (id: string, newUrl: string): void => {
  if (!linkedInProfiles[id]) {
    console.warn(`LinkedIn profile with ID "${id}" not found`);
    return;
  }
  linkedInProfiles[id].url = newUrl;
};

export default {
  getLinkedInUrl,
  getAllLinkedInProfiles,
  updateLinkedInUrl
};