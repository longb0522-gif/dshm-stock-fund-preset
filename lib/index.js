/**
 * dshm-stock-fund-preset —— 空的宿主半边。
 *
 * 这个包的全部作用在 `cordis.patch.yml`（bundle patch 插入 preset 行）；
 * 宿主半边留空，是为了让 Loader 能把它当成一个合法插件包解析。
 */

export const name = 'dshm-stock-fund-preset';
export const inject = [];

export function apply() {
  /* 无运行时逻辑：preset 由 bundle patch 注入 */
}
