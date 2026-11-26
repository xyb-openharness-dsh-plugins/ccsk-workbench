# Schema 冻结契约（小清肾宝 CcskPal · 罕见病 #14 肾透明细胞肉瘤）

- 冻结迁移文件：`schema/0001_initial.sql`
- 全量镜像文件：`schema/schema.sql`
- SHA-256：`05d165f2c23bf1d9d93679a45460996f86379f693bc70502ce0341c9d4d8e4ed`
- 冻结日期：`2026-11-27`

## 不可变契约

1. `0001_initial.sql` 冻结后禁止原地修改，后续变更只能新增 `0002_*.sql` 增量迁移。
2. `schema/schema.sql` 必须与 `schema/0001_initial.sql` 保持逐字节一致。
3. 全库 25 张表严禁出现任何判读类、分期推算类、危险度推算类或入选资格类列名；WHO 5th 病理免疫组化、`BCOR-ITD` / `YWHAE::NUTM2` 分子检测、COG/SIOP 分期、区域淋巴结采样枚数与肾窦血管受累结论仅原话照录。
4. 所有私密敏感表均带 `is_private` 字段（`feelings_logs` 缺省为 `1`），看板摘要 / 复诊导出 / AI 对话上下文三出口共享 `lib/privacy.mjs` 强制隔离。
