import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

interface Listing {
  id: number;
  title: string;
  location: string;
  price_per_month: number;
  image_url: string;
  rating: number;
  reviews: number;
  capacity: number;
  type: string;
  owner_id: number;
}

export const useListings = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const data = await api.getListings();
        setListings(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  return { listings, loading, error };
};