import { defineConfig } from 'vite';
import uni from '@dcloudio/vite-plugin-uni';
import manifest from './manifest';
import fs from 'fs';

// @ts-ignore
const mode = process.env.npm_lifecycle_script.split('--mode ')[1].trim();
// env 按项目分目录：mode 为 devadmin / testadmin / admin，去掉环境前缀后得到项目名
const projectName = mode.replace(/(dev|test)/g, '');
// 文件名只保留环境：dev / test / 生产（无前缀的项目名）对应 env.prod
let envName = 'prod';
if (mode.indexOf('dev') === 0) {
  envName = 'dev';
} else if (mode.indexOf('test') === 0) {
  envName = 'test';
}
const envFileName = `env.${envName}`;
// 读取环境文件数据
// eslint-disable-next-line n/no-path-concat
const envData = fs.readFileSync(`${__dirname}/env/${projectName}/${envFileName}`, { encoding: 'utf8' });

// 格式化环境变量并提取
const env: any = {};
envData.replace(/(\w+)=((\d+)|.+)/g, function ($0: any, $1: string, $2: string, $3: any): string {
  env[$1] = $3 ? Number($3) : $2;
  return '';
});

// 生成manifest
manifest(env);

// 生成环境变量
const define: any = {};
for (const key in env) {
  define[`process.env.${key}`] = JSON.stringify(env[key]);
}

const getBasePath = () => {
  const isH5 = process.env.UNI_PLATFORM === 'h5';
  if (!isH5 || env.APP_ENV === 'development') {
    return '';
  }
  console.log('view getBasePath url', env.APP_PROJECT_STATIC);
  return env.APP_PROJECT_STATIC || '';
};
// https://vitejs.dev/config/
export default defineConfig({
  base: getBasePath(),
  plugins: [uni()],
  define,
  css: {
    preprocessorOptions: {
      scss: {
        // 屏蔽警告
        quietDeps: true
      }
    }
  },
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        // drop_console: env.APP_ENV === 'production', // 删除所有 console
        drop_debugger: env.APP_ENV === 'production' // 删除所有 debugger
      }
    }
  },
  server: {
    fs: {
      strict: true
    },
    proxy: {
      // 使用 proxy 实例
      // '/live-project': {
      //   target: env.APP_API,
      //   changeOrigin: true
      // }
      '/api': {
        target: env.APP_API,
        changeOrigin: true,
        rewrite: (path: any) => path.replace(/^\/api/, '')
      }
    }
  }
});
