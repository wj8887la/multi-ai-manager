# Multi AI Manager — Phase 1 Foundation

独立多 AI 管理系统基础架构。项目名称暂定为 `Multi AI Manager`，产品正式名称可后续调整。

## 本阶段交付
- `apps/ios`: SwiftUI iOS 客户端基础工程（登录入口、系统总览、深色科技风导航骨架）
- `apps/admin`: Next.js 管理后台基础工程
- `services/api`: NestJS API 基础工程，含健康检查、版本接口、配置校验入口
- `infra`: PostgreSQL、Redis 本地开发环境
- `docs`: 架构、环境变量、安全与验收说明

## 架构
iOS / Web Admin → API Gateway (NestJS) → PostgreSQL + Redis → 后续 AI Provider Adapter / Task Orchestrator

Cloudflare 负责 DNS、WAF、TLS/CDN；API 和后台部署在独立云服务器。不要把长期运行的队列消费者仅部署为普通请求型 Worker。

## 开发环境
建议 Node.js 22 LTS、pnpm 9+、Docker Desktop、Xcode 16+。

```bash
cp .env.example .env
docker compose -f infra/docker-compose.yml up -d
corepack enable
pnpm install
pnpm dev:api
```

另一个终端：
```bash
pnpm dev:admin
```

API 默认 `http://localhost:3001`，后台默认 `http://localhost:3000`。
健康检查：`GET http://localhost:3001/api/v1/health`

## iOS
使用 XcodeGen 根据 `apps/ios/project.yml` 生成工程：`brew install xcodegen && cd apps/ios && xcodegen generate`，然后打开生成的 `MultiAIManager.xcodeproj`。
设置 `API_BASE_URL` 为开发 API 地址。真机访问 Mac 上的 API 时，不能使用 localhost，应填写 Mac 的局域网 IP，并配置 ATS/HTTPS 开发策略。

## 当前范围与边界
本阶段是基础架构，不宣称已经完成真实 AI 平台接入、OAuth、账号管理或生产部署。下一阶段再实现账号数据模型、凭证加密与连接验证。生产环境必须配置 HTTPS、强密钥、数据库备份、日志脱敏和访问控制。
