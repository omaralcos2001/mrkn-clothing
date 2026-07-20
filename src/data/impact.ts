import type { DonationPartner, ImpactReport, RescueStory } from "./types";

export const impactReports: ImpactReport[] = [
  { year: 2021, totalDonated: 180000, animalsHelped: 64, sheltersSupported: 1, communityRuns: 4, volunteers: 35, highlights: ["MRKN launches with the Move With Purpose collection", "First partnership signed with PAWS", "First community run: 40 finishers at UP Diliman"] },
  { year: 2022, totalDonated: 520000, animalsHelped: 187, sheltersSupported: 2, communityRuns: 14, volunteers: 120, highlights: ["Funded full renovation of 12 kennels", "Launched monthly Run & Talk mental health circles", "First adoption drive: 9 dogs adopted in one day"] },
  { year: 2023, totalDonated: 1150000, animalsHelped: 402, sheltersSupported: 3, communityRuns: 26, volunteers: 310, highlights: ["Sponsored spay-and-neuter program covering 250 animals", "Community grows past 5,000 members", "Introduced mental health first-aid training for run coaches"] },
  { year: 2024, totalDonated: 2400000, animalsHelped: 731, sheltersSupported: 4, communityRuns: 38, volunteers: 540, highlights: ["Opened the MRKN Studio for free wellness sessions", "Funded emergency typhoon rescue operations in Bicol", "100th adoption facilitated at our drives"] },
  { year: 2025, totalDonated: 4100000, animalsHelped: 1204, sheltersSupported: 5, communityRuns: 52, volunteers: 890, highlights: ["Expanded partnerships to Cebu and Iloilo", "World Mental Health Day Run: 1,800 finishers", "Total adoptions through MRKN drives passed 300"] },
];

export const donationPartners: DonationPartner[] = [
  { name: "PAWS Philippines", focus: "Rescue & Rehabilitation", location: "Quezon City", since: 2021, description: "The country's leading animal welfare organization. Our donations fund kennel upkeep, veterinary care, and rehabilitation for rescued dogs and cats.", imageSeed: "mrkn-partner-1" },
  { name: "Happy Tails Sanctuary", focus: "Lifetime Shelter", location: "Cavite", since: 2022, description: "A no-kill sanctuary housing 80+ dogs deemed unadoptable elsewhere. We fund food, shade structures, and medical care for permanent residents.", imageSeed: "mrkn-partner-2" },
  { name: "Island Rescue Organization", focus: "Rescue & Adoption", location: "Cebu", since: 2023, description: "Visayas-based rescue network. Our partnership funds rescue operations, foster support, and our joint adoption drives in Cebu.", imageSeed: "mrkn-partner-3" },
  { name: "Strays Worth Saving", focus: "Street Animal Care", location: "Manila", since: 2024, description: "Community feeders and street-level care for Manila's strays. We fund vaccination sweeps and community spay-and-neuter clinics.", imageSeed: "mrkn-partner-4" },
  { name: "Bantay Hayop Foundation", focus: "Advocacy & Education", location: "Iloilo", since: 2025, description: "Humane education in schools and barangays across Western Visayas, building the next generation of responsible pet owners.", imageSeed: "mrkn-partner-5" },
];

export const rescueStories: RescueStory[] = [
  { name: "Biskwit", title: "From EDSA to every finish line", story: "Found dodging traffic on EDSA with a broken leg, Biskwit was rescued by a PAWS volunteer, rehabilitated over four months, and adopted by an MRKN community coach. He now attends every Sunday run and has personally greeted over a thousand finishers.", imageSeed: "mrkn-rescue-1" },
  { name: "Luna", title: "The sanctuary's gentlest resident", story: "Luna arrived at Happy Tails malnourished and terrified of human hands. Two years of patient care later, she's the dog they bring out to meet nervous first-time volunteers — because nobody stays nervous around Luna.", imageSeed: "mrkn-rescue-2" },
  { name: "Kape", title: "Adopted at our first Cebu drive", story: "A puspin found in a flooded lot in Mandaue, Kape was the first adoption at our first Visayas drive. His adopter, a nurse who works night shifts, says he waits by the door at 7 AM sharp, every morning, without fail.", imageSeed: "mrkn-rescue-3" },
  { name: "Tala", title: "A typhoon survivor's second act", story: "Rescued from the Bicol floods in 2024 with her three puppies, Tala's entire family survived and found homes — the puppies within weeks, and Tala herself six months later, adopted by the volunteer who first carried her out of the water.", imageSeed: "mrkn-rescue-4" },
];

export const impactTotals = {
  totalDonated: impactReports.reduce((s, r) => s + r.totalDonated, 0),
  animalsHelped: impactReports.reduce((s, r) => s + r.animalsHelped, 0),
  adoptions: 300,
  communityRuns: impactReports.reduce((s, r) => s + r.communityRuns, 0),
  volunteers: impactReports.reduce((s, r) => s + r.volunteers, 0),
  partners: donationPartners.length,
};
