/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（肾透明细胞肉瘤 CCSK · 小清肾宝 CcskPal · 罕见病 #14）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（ccsk-main）。
 * `API_PREFIX` 必须为包名 slug（ccsk-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'ccsk-main'
export const PACKAGE_NAME = '@xyb-community/ccsk-workbench'
export const API_PREFIX = 'ccsk'
export const HOME_DIR = 'ccsk'
export const DB_FILE = 'ccsk_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7864
