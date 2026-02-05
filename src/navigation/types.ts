export type RootStackParamList = {
  Intro: undefined;
  Auth: undefined;
  App: undefined;
  NotFound: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type ExploreStackParamList = {
  Explore: undefined;
  DiscountDetail: { id: string };
  BrandDetail: { id: string };
  VerificationWizard: undefined;
  FiltersModal: undefined;
};

export type AdminStackParamList = {
  AdminOverview: undefined;
  AdminVerifications: undefined;
  AdminDiscounts: undefined;
  AdminDiscountForm: { id?: string };
  AdminBrands: undefined;
  AdminBrandForm: { id?: string };
};
