import type { Address, Order } from "./types";

export const mockUser = {
  firstName: "Omar",
  lastName: "Alcos",
  email: "omar@example.com",
  phone: "+63 917 555 0123",
  memberSince: "2023",
};

export const mockOrders: Order[] = [
  {
    id: "MRKN-88291",
    date: "2026-07-08",
    status: "In Transit",
    items: [
      { name: "Pace Performance Tee", slug: "pace-performance-tee-1", size: "M", color: "Jet Black", qty: 1, price: 1290, imageSeed: "mrkn-order-1a" },
      { name: "Stride 5\" Run Short", slug: "stride-5-run-short-2", size: "M", color: "Charcoal", qty: 1, price: 1490, imageSeed: "mrkn-order-1b" },
    ],
    total: 2780,
  },
  {
    id: "MRKN-87410",
    date: "2026-06-21",
    status: "Delivered",
    items: [
      { name: "Solace Recovery Hoodie", slug: "solace-recovery-hoodie-3", size: "L", color: "Off White", qty: 1, price: 2990, imageSeed: "mrkn-order-2a" },
    ],
    total: 2990,
  },
  {
    id: "MRKN-86077",
    date: "2026-05-14",
    status: "Delivered",
    items: [
      { name: "Cadence Race Singlet", slug: "cadence-race-singlet-4", size: "M", color: "Off White", qty: 2, price: 1090, imageSeed: "mrkn-order-3a" },
      { name: "North Crew Sock", slug: "north-crew-sock-6", size: "M", color: "Jet Black", qty: 3, price: 390, imageSeed: "mrkn-order-3b" },
    ],
    total: 3350,
  },
  {
    id: "MRKN-84512",
    date: "2026-04-02",
    status: "Delivered",
    items: [
      { name: "Atlas Run Cap", slug: "atlas-run-cap-5", size: "One Size", color: "Jet Black", qty: 1, price: 790, imageSeed: "mrkn-order-4a" },
    ],
    total: 790,
  },
];

export const mockAddresses: Address[] = [
  { id: "addr-1", label: "Home", name: "Omar Alcos", line1: "Unit 12B, Verve Residences", line2: "Taguig", city: "Taguig", province: "Metro Manila", postal: "1634", phone: "+63 917 555 0123", isDefault: true },
  { id: "addr-2", label: "Office", name: "Omar Alcos", line1: "18F Constellation Tower", line2: "Ayala Avenue", city: "Makati", province: "Metro Manila", postal: "1226", phone: "+63 917 555 0123", isDefault: false },
];
