import { md5 } from 'js-md5';

// 排序对象
function sortObject (obj, path = []) {
  // 检查循环引用
  if (typeof obj === 'object' && obj !== null) {
    const objIndex = path.indexOf(obj); // 判断当前对象是否在路径中
    if (objIndex !== -1) {
      throw new Error('Circular reference detected');
    }
    path.push(obj); // 添加当前对象到路径中
  }

  if (Array.isArray(obj)) {
    return obj.map(item => sortObject(item, path)); // 对数组进行递归处理
  } else if (obj && typeof obj === 'object') {
    const sortedKeys = Object.keys(obj).sort(); // 排序对象的键
    const sortedObj = {};
    sortedKeys.forEach(key => {
      sortedObj[key] = sortObject(obj[key], path); // 递归排序每个属性
    });
    if (typeof obj === 'object') {
      path.pop(); // 处理完成，弹出路径
    }
    return sortedObj;
  }

  return obj; // 返回基本数据类型的原值
}
/**
 * 升序排列，并拼接
 */
function sortParams (params, signKey) {
  const keyArray = Object.keys(params);
  const newkey = keyArray.sort();
  // 先用Object内置类的keys方法获取要排序对象的属性名，再利用Array原型上的sort方法对获取的属性名进行排序，newkey是一个数组
  let str = '';
  for (let i = 0; i < newkey.length; i++) { // 遍历newkey数组undefined
    if (params[newkey[i]] !== undefined) {
      if ((params[newkey[i]] && params[newkey[i]] instanceof Object) || params[newkey[i]] instanceof Array) {
        str += newkey[i] + JSON.stringify(params[newkey[i]]);
      } else {
        str += newkey[i] + params[newkey[i]];
      }
    }
  }
  console.warn('sortParams 排序', params, str);
  str = str + signKey;
  return str;
}

function getSign (params, signKey) {
  for (const item in params) {
    if (((!params[item] && params[item] !== 0) || JSON.stringify(params[item]) === '{}') && (params[item] !== false) && (params[item] !== '')) {
      delete params[item];
    }
  }
  const str = sortParams(params, signKey);
  console.log('getSign== md5之前', str);
  return md5(str);
}

export default {
  getSign,
  sortObject
};
