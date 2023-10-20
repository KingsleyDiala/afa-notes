export interface UsersType {
  fullname: string;
  email: string;
  displayName: string;
  image: {
    filename: string;
    profileId: string;
    imageURL: string;
    createdAt: Date;
  };
  verified: boolean;
  personalNumber: string;
  role: string;
  personalAddress: {
    street: string;
    city: string;
    zipCode: string;
    state: string;
    country: string;
  };
  isActive: boolean;
  status: string;
  companyId: string;
  _id: string;
  registration_date: Date;
};

export interface LoggedInUserType {
  hasMultiple: boolean,
  personalInfo?: {
    fullname: string;
    email: string;
    displayName: string;
    image: {
      createdAt: string;
      filename: string;
      imageURL: string;
      profileId: string;
    };
    verified: boolean;
    personalNumber: string;
    role: string;
    personalAddress: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
    isActive: boolean;
    status: string;
    isTerminated: boolean;
    companyId: string;
    userId: string;
    registration_date: string;
  };
  businessInfo?: {
    businessPhone: string;
    businessName: string;
    businessDomain: string;
    businessTaxId: string;
    businessAddress: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
    subscription: string;
    billingInformation: string;
  };
  users?: UsersType[];
};