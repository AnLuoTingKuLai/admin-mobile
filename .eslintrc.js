module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'plugin:vue/vue3-recommended',
    'plugin:@typescript-eslint/recommended',
    'standard'
  ],
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: ['vue', '@typescript-eslint', 'json'],
  overrides: [
    {
      files: ['*.json'],
      parser: 'eslint-plugin-json/parser',
      rules: {
        // 你可以在这里添加对 JSON 文件的规则，比如格式化
      }
    }
  ],
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    camelcase: [2, { properties: 'always' }], // 检查对象属性名是否为驼峰形式
    semi: ['error', 'always'], // 强制分号结尾
    quotes: ['error', 'single'], // 强制单引号
    'no-param-reassign': 0, // 关闭了参数赋值的限制，允许修改函数参数的值
    'no-empty-function': 1, // 空函数会警告，但不会报错
    'no-extra-semi': 2, // 禁止使用多余的冒号
    'no-nested-ternary': 1, // 禁止嵌套使用三目运算
    indent: [2, 2], // 锁进风格两个空格
    '@typescript-eslint/no-unused-vars': 2,
    '@typescript-eslint/no-explicit-any': 'warn',
    'vue/html-indent': ['error', 2], // Vue template 中的缩进
    'vue/no-v-model-argument': 'off', // 关闭了 Vue 3 中 v-model 使用参数的规则限制（允许 v-model 带参数）
    'vue/singleline-html-element-content-newline': 'off', // 关闭元素压缩
    'vue/multiline-html-element-content-newline': 'off', // 同上
    'vue/html-self-closing': ['off'] // 禁用自闭合标签规则

  },
  globals: {
    uni: 'readonly',
    wx: 'readonly',
    tt: 'readonly',
    my: 'readonly',
    getCurrentPages: 'readonly',
    getApp: 'readonly',
    mq: 'readonly',
    WechatMiniprogram: 'readonly',
    UniApp: 'readonly'
  }
};
