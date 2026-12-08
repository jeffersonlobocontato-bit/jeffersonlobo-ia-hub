import { ReactNode, useEffect } from 'react';
import { instalarCliquesWhatsApp } from '@/lib/ga4';
import { useAnalytics } from '@/hooks/useAnalytics';

interface AnalyticsTrackerProps {
  children: ReactNode;
}

export const AnalyticsTracker = ({ children }: AnalyticsTrackerProps) => {
  useAnalytics();
  useEffect(() => instalarCliquesWhatsApp(), []);
  return <>{children}</>;
};
