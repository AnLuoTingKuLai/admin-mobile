export interface ThemeStore {
    [key: string]: any;
    themePurple: {},
    themeDark: {},
    // 主题方案
    scheme: string[],
    // 当前主题
    theme: string
}
