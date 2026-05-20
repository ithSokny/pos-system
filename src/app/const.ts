export const Locale: { KH: any; EN: any; ZH: any; DEFAULT: any } | any = {
//   KH: { local: km_KH, localId: "km" },
//   EN: { local: en_US, localId: "en" },
//   ZH: { local: zh_CN, localId: "zh" },
//   DEFAULT: { local: km_KH, localId: "km" },
};
export const LANGUAGES: {
  key: { local: any; localId: string };
  image: string;
  label: string;
}[] = [
  { key: Locale.KH, label: "ភាសាខ្មែរ", image: "./assets/image/kh_FLAG.png" },
  { key: Locale.EN, label: "English", image: "./assets/image/en_FLAG.png" },
  { key: Locale.ZH, label: "中文", image: "./assets/image/ch_FLAG.png" },
];
export const APP_STORAGE_KEY = {
  Authorized: "authorized",
  RefreshToken: "RefreshToken",
  Language: "cashzy-lang",
  Tenant: "cashzy-tenant",
  App: "cashzy-appinfo",
};
export const PAGE_SIZE_OPTION = [10, 25, 50, 100];