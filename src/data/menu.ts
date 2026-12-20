import { MenuItem, Table } from '@/models/types';

// Mock data: no server in the first version.
export const menu: MenuItem[] = [
  { id: 'plov', name: 'Plov', category: 'Main', price: 75000, prepTime: 60, emoji: '🍚', description: 'Rice with meat, carrots and spices.' },
  { id: 'lagman', name: 'Lagman', category: 'Main', price: 55000, prepTime: 25, emoji: '🍜', description: 'Noodles with meat and vegetables.' },
  { id: 'shashlik', name: 'Shashlik', category: 'Main', price: 40000, prepTime: 20, emoji: '🍢', description: 'Grilled meat skewers.' },
  { id: 'salad', name: 'Salad', category: 'Salads', price: 30000, prepTime: 10, emoji: '🥗', description: 'Fresh vegetable salad.' },
  { id: 'achichuk', name: 'Achichuk', category: 'Salads', price: 25000, prepTime: 5, emoji: '🍅', description: 'Tomato and onion salad.' },
  { id: 'tea', name: 'Green tea', category: 'Drinks', price: 10000, prepTime: 5, emoji: '🍵', description: 'A pot of hot green tea.' },
  { id: 'compote', name: 'Compote', category: 'Drinks', price: 15000, prepTime: 5, emoji: '🥤', description: 'Cold dried-fruit compote.' },
];

export const categories = ['Main', 'Salads', 'Drinks'] as const;

export const tables: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 4 },
  { number: 6, seats: 6 },
  { number: 7, seats: 6 },
  { number: 8, seats: 8 },
];

export function findMenuItem(id: string): MenuItem | undefined {
  return menu.find((item) => item.id === id);
}
