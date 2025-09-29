// Helper functions to account for the fact this applications is deployed on many different domains via Vercel, and on localhost
import { Member } from '@stytch/vanilla-js';

// Use on the frontend (React components) to get domain
export const getDomainFromWindow = () => {
  // First, check if this function is being called on the frontend. If so, get domain from windown
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }

  return null;
};

// Use on the frontend (React components) to check if user has admin role
export const isAdmin = (member: Member | null | undefined): boolean => {
  return (
    member?.roles?.some(
      (role: { role_id: string }) => role.role_id === 'stytch_admin',
    ) ?? false
  );
};
