# Cloudflare 部署隔离方案（第一阶段准备，未部署）

- 不使用、不修改音乐站的 Worker、路由、WAF、缓存和额度配置。
- 本项目独立资源命名：`multi-ai-manager-admin`、`multi-ai-manager-api`（如采用 Workers）。
- 域名使用独立子域名，绑定前先确认不与现有音乐站域名冲突。
- Admin（Next.js）优先 Cloudflare Pages；API（NestJS 长驻进程）优先独立云服务器/容器，Cloudflare 只做 DNS/WAF/TLS/CDN。
- PostgreSQL/Redis 不暴露公网，仅内网或本机回环访问。
- 部署前验收：API/Admin 构建、健康检查、CI、密钥注入、回滚方式。
