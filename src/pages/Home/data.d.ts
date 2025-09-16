export class InvoiceItemTable {
  serialNo: string;
  productDescription: string;
  productTariffCode: string;
  quantity: string;
  unitPrice: string;
  totalDiscountAmount: string;
  totalDiscountDetails: DiscountAmountDetails;
  discountAmount?: string;
  discountRate?: string;
  taxAmount: string;
  taxTypeCode: string;
  taxTypeDescription: string;
  measurement?: string;
  subTotal: string;
}
export class InvoiceItem {
  serialNo: string;
  productDescription: string;
  productTariffCode: string;
  quantity: number;
  unitPrice: number;
  totalDiscountAmount: number;
  totalDiscountDetails: DiscountAmountDetails;
  discountAmount?: number;
  discountRate?: number;
  taxAmount: number;
  taxRate: number;
  taxTypeCode: string;
  taxTypeDescription: string;
  measurement?: string;
  subTotal: number;
}

export type BillingDetails = {
  freqOfBill?: string;
  billingStartDate?: string;
  billingEndDate?: string;
  paymentMode?: string;
  paymentTerms?: string;
  prepaymentAmount?: number;
  prepaymentDate?: Date;
  prepaymentTime?: string;
  prepaymentReferenceNumber?: string;
  billRefNumber?: string;
};

export type TaxExemptionDetails = {
  amountExemptedTax?: number;
  detailsOfExemption?: string;
};
export type DiscountAmountDetails = {
  discountAmount: number;
  discountRate: number;
};

export type InvoiceDetails = {
  shippingDetails: PartyResponse;
  uuid: string;
  invoiceType: string;
  eInvoiceNo: string;
  invoiceVersion: string;
  classification: string;
  isConsolidated: boolean;
  isSelfInvoice: boolean;
  IrbmUIN: string;
  IrbmLongID?: string;
  validatedDateTime: Date;
  eInvoiceDate: Date;
  eInvoiceTime: Date;
  supplier: PartyResponse;
  buyer: PartyResponse;
  taxExemptionDetails?: TaxExemptionDetails;
  discountAmountDetails?: DiscountAmountDetails;
  billingDetails?: BillingDetails;
  eInvoiceStatus: EInvoiceStatus;
  currency: string;
  exchangeRate: string;
  subTotal: number;
  totalDiscountAmount: number;
  totalExcludingTax: number;
  totalIncludingTax: number;
  totalPayableAmount: number;
  invoiceItems: InvoiceItem[];
  issuerDigitalSignature?: string;
  errors: any[];
  timeLineResponse: any[];
  incoterms: string;
  mulesoftStatus: boolean;
  mulesoftRetry: number;
};

export enum eInvoiceStatus {
    // PENDING = "pending",
    // PROCESSING = "processing",
    FAILED = "failed",
    PASSED = "passed",
    SUBMITTED = "submitted",
    REJECTED = "rejected",
    VALIDATED = "validated",
    INVALID = "invalid",
    CANCELLED = "cancelled",
    ACCEPTED = "accepted",
}
