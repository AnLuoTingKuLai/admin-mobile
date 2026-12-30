export default function manifest (env: any) {
  // @ts-ignore
  const fs = require('fs');
  // manifest.json 路径
  const manifestFileUrl = './src/manifest.json';

  const getBasePath = () => {
    const isH5 = process.env.UNI_PLATFORM === 'h5';
    if (!isH5 || env.APP_ENV === 'development') {
      return '';
    }
    console.log('manifest getBasePath url', env.APP_PROJECT_STATIC);
    return env.APP_PROJECT_STATIC || '';
  };

  const manifest = {
    name: env.APP_ENV_TITLE,
    appid: '',
    description: '',
    versionName: '1.0.0',
    versionCode: '100',
    transformPx: false,
    /* 5+App特有相关 */
    'app-plus': {
      usingComponents: true,
      nvueStyleCompiler: 'uni-app',
      compilerVersion: 3,
      splashscreen: {
        alwaysShowBeforeRender: true,
        waiting: true,
        autoclose: true,
        delay: 0
      },
      /* 模块配置 */
      modules: {},
      /* 应用发布信息 */
      distribute: {
        /* android打包配置 */
        android: {
          permissions: [
            '<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE"/>',
            '<uses-permission android:name="android.permission.MOUNT_UNMOUNT_FILESYSTEMS"/>',
            '<uses-permission android:name="android.permission.VIBRATE"/>',
            '<uses-permission android:name="android.permission.READ_LOGS"/>',
            '<uses-permission android:name="android.permission.ACCESS_WIFI_STATE"/>',
            '<uses-feature android:name="android.hardware.camera.autofocus"/>',
            '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>',
            '<uses-permission android:name="android.permission.CAMERA"/>',
            '<uses-permission android:name="android.permission.GET_ACCOUNTS"/>',
            '<uses-permission android:name="android.permission.READ_PHONE_STATE"/>',
            '<uses-permission android:name="android.permission.CHANGE_WIFI_STATE"/>',
            '<uses-permission android:name="android.permission.WAKE_LOCK"/>',
            '<uses-permission android:name="android.permission.FLASHLIGHT"/>',
            '<uses-feature android:name="android.hardware.camera"/>',
            '<uses-permission android:name="android.permission.WRITE_SETTINGS"/>'
          ]
        },
        /* ios打包配置 */
        ios: {},
        /* SDK配置 */
        sdkConfigs: {}
      }
    },
    /* 快应用特有相关 */
    quickapp: {},
    /* 小程序特有相关 */
    'mp-weixin': {
      appid: env.APP_WEIXIN_APPID,
      setting: {
        urlCheck: false,
        minified: true
      },
      usingComponents: true,
      permission: {
        // 'scope.userLocation': {
        //   desc: '您的位置信息将用于定位地址'
        // },
        'scope.userFuzzyLocation': {
          desc: '您的位置信息将用于定位地址'
        }
      },
      requiredPrivateInfos: [
        'chooseAddress',
        'chooseLocation',
        'choosePoi',
        // 'getLocation',
        // 'onLocationChange',
        // 'startLocationUpdateBackground',
        // 'startLocationUpdate',
        'getFuzzyLocation'
      ],
      lazyCodeLoading: 'requiredComponents',
      optimization: {
        subPackages: true
      }
    },
    'mp-alipay': {
      usingComponents: true,
      component2: true,
      plugins: {
        tradePay: {
          version: '*',
          provider: '2021003178648009'
        },
        goodsDetailPlugin: {
          version: '*',
          provider: '2021003177653028'
        },
        groupPurchaseoucherPlugin: {
          version: '*', // 目前只支持设置 * ，自动选择版本
          provider: '2021003190661263'
        }
      }
    },
    'mp-baidu': {
      appid: env.APP_BAIDU_APPID,
      usingComponents: true
    },
    'mp-toutiao': {
      appid: env.APP_TOUTIAO_APPID,
      usingComponents: true,
      setting: {
        urlCheck: false
      }
    },
    'mp-kuaishou': {
      appid: env.APP_KUAISHOU_APPID,
      usingComponents: true,
      permission: {
        'scope.userLocation': {
          desc: '您的位置信息将用于定位地址'
        }
      }
    },
    h5: {
      router: {
        mode: 'history',
        base: getBasePath()
      },
      sdkConfigs: {
        maps: {
          qqmap: {
            // 腾讯地图秘钥（key）https://lbs.qq.com/dev/console/key/manage
            key: env.APP_ENV === 'development' ? '6FABZ-DMRRK-G66JJ-ABBCB-WZM75-7SBAC' : 'QBBBZ-ZOTRG-6WYQU-IPEFN-STIMV-AZBFA'
          }
        }
      }
    },
    uniStatistics: {
      enable: false
    },
    vueVersion: '3'
  };

  // 写入文件
  // @ts-ignore
  fs.writeFileSync(manifestFileUrl, JSON.stringify(manifest), { encoding: 'utf8' });
  // @ts-ignore
  console.log('manifestp：配置完成');
}
