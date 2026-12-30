const ENV = process.env.APP_ENV;
const IS_PRO = ENV !== 'production';
const BASE_URL = process.env.APP_API;
const MP_COUNSELLOR_ENV_VERSION = process.env.APP_MP_COUNSELLOR_ENV_VERSION;
const IMG_DOMAIN = process.env.APP_IMAGE_DOMAIN;
const SIGN_SECRET = process.env.SIGN_SECRET;
const UNI_PLATFORM = process.env.UNI_PLATFORM;
const APP_CUSTOMER_DOMAIN = process.env.APP_CUSTOMER_DOMAIN;
const APP_OWN_CHANNEL = process.env.APP_OWN_CHANNEL;
const APP_PROJECT_STATIC = process.env.APP_PROJECT_STATIC === '/' ? '' : process.env.APP_PROJECT_STATIC;

const API_INFO = {
  API_VERSION: '1.0',
  APP_ID: 'process'
};
// 默认城市
const DEFAULT_CITY = {
  id: undefined,
  n: '定位中',
  default: true
};
export {
  ENV,
  BASE_URL,
  MP_COUNSELLOR_ENV_VERSION,
  IS_PRO,
  API_INFO,
  DEFAULT_CITY,
  IMG_DOMAIN,
  SIGN_SECRET,
  UNI_PLATFORM,
  APP_CUSTOMER_DOMAIN,
  APP_OWN_CHANNEL,
  APP_PROJECT_STATIC
};
