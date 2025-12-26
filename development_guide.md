# “eVIP”小程序开发对接指南 (Development Guide)

本指南旨在协助开发者在 UI 原型实现的基础上，完成与后端 API 的对接及业务逻辑的最终落地。

## 1. 前端环境准备
- **框架**: Uni-app + Vue 3 (Script Setup)
- **语言**: TypeScript
- **构建工具**: Vite
- **全局样式**: `src/uni.scss`（含主题变量与 Mixins）

## 2. 接口对接建议

### 2.1 请求封装
建议在 `src/utils/request.ts` 中封装统一的请求工具：
```ts
// 伪代码示例
export const request = <T>(options: UniApp.RequestOptions): Promise<T> => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      header: {
        'Authorization': `Bearer ${uni.getStorageSync('token')}`,
        ...options.header
      },
      success: (res) => {
        if (res.statusCode === 200) resolve(res.data as T);
        else reject(res);
      },
      fail: (err) => reject(err)
    });
  });
};
```

### 2.2 核心模块接口清单
| 页面 | 对应接口/服务 | 关键数据结构 |
| :--- | :--- | :--- |
| **首页** | `GET /v1/home/data` | 轮播图、金刚区配置、统计看板数据、推荐流列表 |
| **合规** | `POST /v1/compliance/scan` | 内容扫描结果、风险分值、区块链存证进度追踪 |
| **培训** | `GET /v1/user/skills` | 用户技能分、勋章墙、课程分类列表、赛事状态 |
| **商业** | `GET /v1/business/stats` | 实时 GMV、分佣明细、供应链商品库、授信额度 |
| **个人** | `GET /v1/user/profile` | 认证等级、数字资产统计、权益开关状态 |

## 3. 样式与交互规范
- **响应式**: 必须使用 `rpx` 作为单位，适配不同分辨率手机。
- **反馈**: 异步操作必须配合 `uni.showLoading`，操作结果需调用 `uni.showToast` 或 `uni.showModal`。
- **性能**: 长列表（如选品库、推荐流）建议使用 `scroll-view` 或分页加载逻辑。

## 4. 关键业务逻辑占位符
目前页面代码中已预留了事件处理函数（如 `handleJoinEvent`, `handleWithdraw` 等），对接时只需替换内部的 `setTimeout` 模拟逻辑为真实的 API 调用即可。

## 5. 构建与发布
- 运行：`npm run dev:mp-weixin` (以微信小程序为例)
- 发布：通过 HBuilderX 或 CLI 进行打包，确保生产环境混淆与压缩。
