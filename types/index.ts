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
  registrationDate: Date;
};

// history on each payment which occured for a specific workspace
export interface PaymentHistoryType {
    invoiceNumber: string;
    transactionReference: string;
    currency: string;
    chargedAmount: string;
    appFee: string;
    totalFees: string;
    merchantFee: string;
    planId: string;
    last4Digits: string;
    cardType: string;
    transactionDate: string;
    activeUserCost: string;
    currentBillingMonth: string;
}

export interface LoggedInUserType {
  hasMultiple: boolean,
  personalInfo?: {
    userId: string;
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
    companyId: string;
    registrationDate: string;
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
    businessProfileImage: {
      filename: string;
      profileId: string;
      imageURL: string;
      createdAt: string;
    }
  };

  payment?: {
    isCardTokenized: boolean;
    isSubscriptionActive: boolean;
    billingInfo: {
      tx_ref: string;
      billingId: string;
      current: string;
      next: string;
    };
    cardInfo: {
      cardName: string;
      last4Digits: string;
      cardType: string;
    };
    history: PaymentHistoryType[];
  };
  users?: UsersType[];
};