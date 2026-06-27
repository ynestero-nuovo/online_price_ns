export type Service = {
  name: string;
  prices: number[];
};

export type Category = {
  id: string;
  emoji: string;
  title: string;
  /** small subtitle shown under the title */
  note?: string;
  /** 1 or 2 price-column labels */
  columns: string[];
  services: Service[];
};

export type Clinic = {
  name: string;
  /** square logo used for the favicon (e.g. /img/logo.png) */
  logo: string;
  /** optional wide wordmark used in the header (e.g. /img/logo_header.svg) */
  logoHeader?: string;
  address: string;
  addressUrl: string;
  phone: string;
  phoneHref: string;
  instagram: string;
  telegram: string;
  /** online booking URL (e.g. ClinicCards) */
  booking?: string;
  copyright: string;
};

export type PriceData = {
  clinic: Clinic;
  /** currency symbol, e.g. "₴" */
  currency: string;
  categories: Category[];
};
