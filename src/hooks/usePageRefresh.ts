// composables/usePageRefresh.ts
export function usePageRefresh () {
  const refreshPage = () => {
    // H5 平台：使用原生刷新
    // #ifdef H5
    location.reload();
    return;
    // #endif

    // 小程序 / App：使用 redirectTo 重载当前页面
    // #ifndef H5
    const pages = getCurrentPages();
    const currentPage = pages[pages.length - 1];
    const route = currentPage?.route || '';
    const options = currentPage?.options || {};

    const queryStr = Object.entries(options)
      .map(([key, val]) => `${key}=${encodeURIComponent(val)}`)
      .join('&');

    const fullUrl = '/' + route + (queryStr ? `?${queryStr}` : '');

    uni.redirectTo({ url: fullUrl });
    // #endif
  };

  return { refreshPage };
}
