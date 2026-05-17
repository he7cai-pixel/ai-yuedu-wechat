# 爱朗诵吧 — 微信小程序项目

## 项目简介

「爱朗诵吧」是一个诗词朗诵社交小程序，用户可以录制朗诵作品、参与活动、点评互动、关注其他朗诵爱好者。

## 当前开发进度（截至 2026-05-10）

### ✅ 已完成功能

#### 第一阶段：基础框架
1. **自定义导航栏** — 所有页面 `navigationStyle: "custom"`
2. **自定义 TabBar** — 首页 / 朗诵 / 活动 / 我的
3. **用户登录** — 云函数获取 openId，自动创建用户记录
4. **云函数** — `getUserInfo`（获取用户 openId）

#### 第二阶段：核心功能
1. **首页** (`pages/home/`) — 领读者列表、诗词推荐、热门作品
2. **朗诵页** (`pages/recite/`) — 诗词分类浏览
3. **作品录制** (`pages/record/`) — 上传音频到云存储，保存作品到数据库
4. **作品详情** (`pages/work-detail/`) — 播放/暂停、进度条、播放计数
5. **活动列表** (`pages/activity/`) — 活动展示
6. **活动详情** (`pages/activity-detail/`) — 报名/取消报名，人数限制
7. **我的** (`pages/mine/`) — 个人中心

#### 第三阶段：社交功能
1. **点赞** (`pages/work-detail/`) — 点赞/取消点赞，原子更新点赞数
2. **评论列表** (`pages/work-detail/`) — 展示作品评论
3. **点评功能** (`pages/comment/`) — 文字/音频点评、评分、标签
4. **关注/取关** (`pages/user-detail/`) — 关注其他用户，更新粉丝数
5. **用户主页** (`pages/user-detail/`) — 查看用户信息、作品列表、点赞作品

---

## 项目结构

```
/Users/lvwei/WorkBuddy/2026-05-10-task-17/
├── app.js                          # 全局逻辑（登录、云开发初始化）
├── app.json                        # 全局配置（页面路由、TabBar、云开发）
├── app.wxss                        # 全局样式
├── project.config.json             # 项目配置（需填入 AppID）
├── project.private.config.json     # 本地配置
├── sitemap.json                    # 站点地图
│
├── cloud/
│   └── functions/
│       └── getUserInfo/           # 云函数：获取用户 openId
│           ├── index.js
│           └── package.json
│
├── custom-tab-bar/                # 自定义底部导航
│   ├── index.js
│   ├── index.json
│   ├── index.wxml
│   └── index.wxss
│
├── pages/
│   ├── home/                      # 首页
│   ├── recite/                    # 朗诵页
│   ├── activity/                  # 活动列表
│   ├── mine/                      # 我的
│   ├── record/                    # 作品录制
│   ├── work-detail/               # 作品详情（含点赞、评论）
│   ├── comment/                   # 点评页
│   ├── activity-detail/           # 活动详情（含报名）
│   └── user-detail/              # 用户主页（含关注）
│
├── utils/
│   └── util.js                    # 工具函数
│
└── images/                        # 图片资源
```

---

## 数据库集合（需在云开发控制台手动创建）

| 集合名称 | 说明 | 权限 |
|---------|------|------|
| `users` | 用户表 | 仅创建者可读写 |
| `works` | 作品表 | 所有人可读，创建者可写 |
| `poems` | 诗词表 | 所有人可读 |
| `activities` | 活动表 | 所有人可读 |
| `comments` | 点评表 | 所有人可读，创建者可写 |
| `followers` | 关注关系表 | 仅创建者可写，本人可读 |
| `likes` | 点赞表 | 仅创建者可写，本人可读 |
| `activity_registrations` | 活动报名表 | 仅创建者可写，本人可读 |

### 集合字段说明

**users**
```json
{
  "_id": "自动生成",
  "openId": "微信openId",
  "nickName": "昵称",
  "avatarUrl": "头像URL",
  "role": "user|reader|master",
  "followCount": 0,
  "fansCount": 0,
  "workCount": 0,
  "flowerCount": 0,
  "isVip": false,
  "vipLevel": "",
  "createTime": "创建时间"
}
```

**works**
```json
{
  "_id": "自动生成",
  "userId": "用户ID",
  "audioUrl": "音频URL",
  "poemId": "诗词ID",
  "title": "作品标题",
  "duration": 120,
  "playCount": 0,
  "likeCount": 0,
  "commentCount": 0,
  "createTime": "创建时间"
}
```

**comments**
```json
{
  "_id": "自动生成",
  "workId": "作品ID",
  "userId": "评论者ID",
  "content": "文字点评",
  "audioUrl": "音频点评URL",
  "score": 5,
  "tags": ["发音准确"],
  "createTime": "创建时间"
}
```

**followers**
```json
{
  "_id": "自动生成",
  "userId": "被关注者ID",
  "followerId": "关注者ID",
  "createTime": "创建时间"
}
```

**likes**
```json
{
  "_id": "自动生成",
  "workId": "作品ID",
  "userId": "点赞者ID",
  "createTime": "创建时间"
}
```

**activity_registrations**
```json
{
  "_id": "自动生成",
  "activityId": "活动ID",
  "userId": "用户ID",
  "createTime": "报名时间"
}
```

---

## 配置说明（需技术人员完成）

### 1. 修改 `project.config.json`
将 `appid` 改为你的小程序 AppID：
```json
{
  "appid": "你的AppID"
}
```

### 2. 修改 `app.js` 云开发环境ID
将第7行的占位符改为你的云开发环境ID：
```javascript
wx.cloud.init({
  env: 'your-env-id', // ← 改成真实环境ID
  traceUser: true,
})
```

### 3. 部署云函数
在微信开发者工具中：
1. 右键点击 `cloud/functions/getUserInfo/`
2. 选择 **上传并部署：云端安装依赖**

### 4. 创建数据库集合
在微信开发者工具 → 云开发控制台 → 数据库中，手动创建上述8个集合，并设置权限。

---

## 下一步开发建议

1. **修复已知问题**
   - `app.js` 第7行云开发环境ID为占位符
   - `project.config.json` 的 AppID 需要替换
   - 部分页面使用了 ES6 模板字符串（微信小程序不支持），需改为字符串拼接

2. **待实现功能**
   - 搜索功能
   - 消息通知
   - 排行榜
   - 支付功能（VIP会员）
   - 分享功能完善

3. **性能优化**
   - 图片懒加载
   - 分页加载
   - 缓存策略

---

## 技术栈

- 微信小程序原生开发
- 微信云开发（云函数、云数据库、云存储）
- 自定义组件（TabBar、导航栏）

---

## 联系方式

项目负责人：贺彩
