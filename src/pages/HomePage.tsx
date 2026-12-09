import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { NewArrivalsSection } from '../components/sections/NewArrivalsSection';
import { CategoryShowcaseSection } from '../components/sections/CategoryShowcaseSection';
import { EditorialCampaignSection } from '../components/sections/EditorialCampaignSection';
import { FeaturedCollectionsSection } from '../components/sections/FeaturedCollectionsSection';
import { DualSplitSection } from '../components/sections/DualSplitSection';
import { BrandStatementSection } from '../components/sections/BrandStatementSection';
import { LookbookPreviewSection } from '../components/sections/LookbookPreviewSection';
import { NewsletterSection } from '../components/sections/NewsletterSection';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <NewArrivalsSection />
      <CategoryShowcaseSection />
      <EditorialCampaignSection />
      <FeaturedCollectionsSection />
      <DualSplitSection />
      <BrandStatementSection />
      <LookbookPreviewSection />
      <NewsletterSection />
    </div>
  );
};
