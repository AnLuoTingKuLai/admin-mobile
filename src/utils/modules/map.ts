import uniTools from './uniTools';
import type { LocationResult } from '@/types/location';
import commonApi from '@/api/modules/commonApi';
import { useLocationStore } from '@/stores';

let timeout: number | undefined;

/**
 * @description 基础定位
 * @async
 * @return Object
 */
function globalLocation () {
  return new Promise((resolve, reject) => {
    console.log('globalLocation  使用 uni.getLocation');
    // #ifdef H5
    uni.getLocation({
      success (res) {
        console.log('globalLocation  使用 uni.getLocation 成功', res);
        resolve(res);
      },
      fail (err) {
        console.error('globalLocation 使用 uni.getLocation 失败', err);
        reject(err);
      }
    });
    // #endif
    // #ifdef MP-WEIXIN
    uni.getPrivacySetting({
      success (res) {
        if (res.needAuthorization) {
          console.log('没授权');
          uni.requirePrivacyAuthorize({
            success () {
              callFuzzyLocation().then(resolve).catch(reject);
            },
            fail () {
              reject(new Error('用户拒绝隐私授权'));
            }
          });
        } else {
          console.log('授权过');
          callFuzzyLocation().then(resolve).catch(reject);
        }
      },
      fail () {
        reject(new Error('获取隐私设置失败'));
      }
    });
    // #endif
  });
}

function callFuzzyLocation () {
  return new Promise((resolve, reject) => {
    uni.getFuzzyLocation({
      type: 'wgs84',
      success: res => {
        console.log('callFuzzyLocation 模糊定位成功', res);
        resolve(res);
      },
      fail: err => {
        console.error('callFuzzyLocation 模糊定位失败', err);
        reject(err);
      }
    });
  });
}

/**
 * @description 定位成功后的处理
 * @async
 * @param {Object} res 定位后的对象
 * @return Object
 */
function locationSuccess (res: any): Promise<LocationResult> {
  const locationStore = useLocationStore();

  return new Promise((resolve) => {
    console.log('locationSuccess 开始 geocoder 获取腾讯定位', res);
    commonApi.geocoder(res).then(newRes => {
      // const bMap = qqMapTransBMap(newRes.location.lng, newRes.location.lat);
      const locationInfo: LocationResult = {
        city: newRes.city,
        address: newRes.address,
        province: newRes.province,
        lat: `${newRes.latitude}`,
        lng: `${newRes.longitude}`
      };

      // 设置经纬度
      if (res.latitude) {
        locationStore.setLocationInfo({
          latitude: res.latitude,
          longitude: res.longitude
        });
      } else {
        locationStore.setLocationInfo({
          latitude: locationInfo.lat,
          longitude: locationInfo.lng
        });
      }

      // 设置城市名字
      locationStore.setCity(locationInfo.city);

      resolve(locationInfo);
    }).catch(() => {
      locationStore.setCity('定位失败');
      resolve({ city: '定位失败' });
    });
  });
}
/**
 * @description IP定位延迟执行
 * @return Object
 */
function ipLocationSetTimeout () {
  return new Promise((resolve, reject) => {
    console.log('ipLocationSetTimeout 使用ip定位');
    timeout = setTimeout(() => {
      ipLocation().then(res => {
        console.log('ipLocationSetTimeout 使用ip定位 成功', res);
        resolve(res);
      }).catch((err) => {
        console.log('ipLocationSetTimeout 使用ip定位 失败', err);
        reject(err);
      });
    }, 1500);
  });
}
/**
 * @description IP定位
 * @return Object
 */
function ipLocation () {
  return new Promise((resolve, reject) => {
    console.log('ipLocation===');
    // #ifdef H5
    const header = document.getElementsByTagName('HEAD').item(0);
    const payScript = document.createElement('script');
    payScript.type = 'text/javascript';

    const txMapKeys = [
      '2KOBZ-XGTKA-YOBK7-CHSOL-GS5V3-VRF24',
      'NEHBZ-UQGCJ-NS7FO-XWTFE-D4EBF-J4BJK',
      'QCWBZ-7LZCM-K6F6T-6W4ZU-OCWCF-75FSJ',
      'WA4BZ-57SKI-6VNG2-U22GN-QL37J-WLFLE',
      'RMKBZ-4XJ6L-67NPO-M2F46-JOFHV-GVFKX',
      '5GBBZ-H4PLQ-VFH5U-44QD7-JBOQE-NPBNP'
    ];
    const _mapKey = txMapKeys[Math.floor(Math.random() * 6) % 5];
    payScript.src = `https://map.qq.com/api/gljs?v=1.exp&key=${_mapKey}&libraries=service`;
    // @ts-ignore
    header.appendChild(payScript);
    payScript.onload = function () {
      // @ts-ignore
      const iPLocation = new window.TMap.service.IPLocation();
      iPLocation.locate().then((res: { result: { location: any; }; }) => {
        const { location } = res.result;
        resolve({
          latitude: location.lat,
          longitude: location.lng
        });
      }).catch((err: any) => {
        reject(err);
      });
    };
    // #endif
    // #ifndef H5
    // eslint-disable-next-line prefer-promise-reject-errors
    reject({ city: '定位失败' });
    // #endif
  });
}
/**
 * @description 腾讯地图坐标转百度地图坐标
 * @param {Number} lng
 * @param {Number} lat
 * @return Object
 */
function qqMapTransBMap (lng: any, lat: any) {
  // eslint-disable-next-line no-loss-of-precision
  const xPi = 3.14159265358979324 * 3000.0 / 180.0;
  const x = lng;
  const y = lat;
  const z = Math.sqrt(x * x + y * y) + 0.00002 * Math.sin(y * xPi);
  const theta = Math.atan2(y, x) + 0.000003 * Math.cos(x * xPi);
  const lngs = z * Math.cos(theta) + 0.0065;
  const lats = z * Math.sin(theta) + 0.006;
  return {
    lng: lngs,
    lat: lats
  };
}
/**
 * @description 百度地图坐标转换为腾讯地图坐标
 * @param {Number} lng
 * @param {Number} lat
 * @return Object
 */
function bMapTransQQMap (lng: number, lat: number) {
  // eslint-disable-next-line no-loss-of-precision
  const xPi = 3.14159265358979324 * 3000.0 / 180.0;
  const x = lng - 0.0065;
  const y = lat - 0.006;
  const z = Math.sqrt(x * x + y * y) - 0.00002 * Math.sin(y * xPi);
  const theta = Math.atan2(y, x) - 0.000003 * Math.cos(x * xPi);
  const lngs = z * Math.cos(theta);
  const lats = z * Math.sin(theta);
  return {
    lng: lngs,
    lat: lats
  };
}
/**
 * @description promiseAny 数组内某个promises执行成功后回调 或 全部失败
 * @param {Array} promises
 * @return Object
 */
function promiseAny (promises: any[]) {
  return new Promise((resolve, reject) => {
    promises = Array.isArray(promises) ? promises : [];
    let len = promises.length;
    // 用于收集所有 reject
    const errs: any[] = [];
    // 如果传入的是一个空数组，那么就直接返回 AggregateError
    if (len === 0) return reject(errs);
    promises.forEach((promise) => {
      promise.then((value: unknown) => {
        resolve(value);
      }, (err: any) => {
        len--;
        errs.push(err);
        if (len === 0) {
          // eslint-disable-next-line no-undef
          reject(errs);
        }
      });
    });
  });
}
/**
 * @description 地图定位
 */

/**
 * @description 获取地址及坐标(后台逆地址解析)
 * @async
 * @return Object
 */
const getLocation = (): Promise<LocationResult> => {
  return new Promise((resolve) => {
    // uniTools.showLoading('定位中');
    console.log('getLocation=== 开始');
    promiseAny([globalLocation(), ipLocationSetTimeout()]).then(async (res) => {
      console.log('getLocation=== 获取到结果', res);
      clearTimeout(timeout);
      uniTools.hideLoading();
      const result = await locationSuccess(res);

      resolve(result);
    }).catch(() => {
      // uniTools.hideLoading();
      // locationStore.setCity('定位失败');
      resolve({ city: '定位失败' });
    });
  });
};

export {
  getLocation,
  qqMapTransBMap,
  bMapTransQQMap,
  locationSuccess
};
