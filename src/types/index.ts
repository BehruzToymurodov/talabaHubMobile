export type Role = "student" | "admin";

export type City = "Tashkent" | "Samarkand" | "Bukhara" | "Namangan" | "Andijan";

export type Category =
  | "Food"
  | "Fashion"
  | "Fitness"
  | "Electronics"
  | "Transport"
  | "Education"
  | "Lifestyle";

export type DiscountType = "online" | "in_store";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  city: City;
};

export type Brand = {
  id: string;
  name: string;
  category: Category;
  city: City;
  description: string;
  website?: string;
};

export type Discount = {
  id: string;
  brandId: string;
  title: string;
  description: string;
  percentage: number;
  expiry: string;
  category: Category;
  city: City;
  type: DiscountType;
  featured?: boolean;
  code?: string;
  terms?: string[];
};

export type VerificationStatus = "not_started" | "pending" | "verified" | "rejected";

export type VerificationRequest = {
  id: string;
  userId: string;
  university: string;
  studentIdImage?: string;
  selfieImage?: string;
  status: VerificationStatus;
  reason?: string;
  submittedAt?: string;
  reviewedAt?: string;
};

export type Redemption = {
  id: string;
  userId: string;
  discountId: string;
  code: string;
  createdAt: string;
};

export type SavedMap = Record<string, string[]>;
export type ViewedMap = Record<string, string[]>;

export type DataStore = {
  version: number;
  users: User[];
  brands: Brand[];
  discounts: Discount[];
  verifications: VerificationRequest[];
  savedByUser: SavedMap;
  recentlyViewedByUser: ViewedMap;
  redemptions: Redemption[];
};
