export interface CoffeeProduct {
  slug: string;
  name: string;
  region?: string;
  description: string;
  country: string;
  supplierScore: number;
  sensoryProfile: string;
  altitude: string;
  variety: string;
  process: string;
  label: string;
  hasWideLabelMargin?: boolean;
  pack: string;
}
