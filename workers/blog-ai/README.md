# 博客 AI 部署

前端：`src/components/widget/BlogAssistant.astro`。
只允许公开的博主资料：`src/data/assistant-public.json`。不抓取文章、搜索索引或个人自传。

## 免费云端

使用 Cloudflare Workers Free 与 Workers AI 免费额度。保持 Free 计划，不自动升级付费；额度用完返回暂不可用。
模型与免费额度以官方为准：https://developers.cloudflare.com/workers-ai/platform/pricing/

1. 使用 Wrangler 4.36+ 登录 Cloudflare（`wrangler login`）。
2. 在 `workers/blog-ai` 目录运行 `wrangler deploy --config wrangler.jsonc`。
3. 前端默认连接 `https://sunshine-blog-ai.sunshine-xiao12hhh-ai.workers.dev/chat`。更换服务时，可用 GitHub 仓库变量 `PUBLIC_BLOG_AI_ENDPOINT` 覆盖。
4. 重新运行博客部署流程。此变量是公开接口地址，不是密钥。

AI binding 不需要把密钥发送到前端。“认识博主”直接显示本地公开介绍，其他问题调用云端接口；接口失败时明确显示错误。

## 数据与限制

- 仅发送当前问题，不发送历史、页面内容、邮箱或访客身份信息；本应用不存储聊天，不记录请求正文。
- 用户问题会交给 Cloudflare 推理。限流使用 Cloudflare 提供的访客 IP，不持久保存到应用数据库。
- 每 IP 每节点约 5 次/分钟；Cloudflare 的限流为近似值，CORS 不是身份认证，不能防止脚本伪造 Origin。免费计划额度仍是最终成本边界。
- 500 字输入、4096 字节请求体、700 token 输出上限。模型没有联网或文件读取工具。
- 提示词拒绝推测个人信息，但生成模型仍可能编造；隐私边界首先由资料白名单与不提供私密数据保证。

验证：`node --test workers/blog-ai/index.test.mjs`。部署后必须额外验证真实模型输出、隐私问答、额度错误与跨域调用。
