# EnglishReader 开发文档

## 项目概述

一个基于语境的英语四级词汇学习工具，通过40篇文章帮助用户掌握4000个核心词汇。

## 核心特性

| 特性 | 状态 | 说明 |
|------|------|------|
| 文章列表 | ✅ | 8大分类，40篇文章目录 |
| 阅读器 | ✅ | 中英文对照，点击朗读 |
| 单词查询 | ✅ | 双击查词，显示音标/释义/例句 |
| 学习进度 | ✅ | 本地存储，进度追踪 |
| 词汇标记 | ✅ | 标记已学，颜色区分 |
| 单词本 | ✅ | 查看已学单词，分类管理 |
| 进度统计 | ✅ | 学习计划，预计完成时间 |
| 夜间模式 | ⏳ | 已集成，待完善UI适配 |

## 技术栈

- **框架**: Next.js 14 + React 18
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **图标**: Lucide React
- **语音**: Web Speech API (浏览器原生)
- **存储**: LocalStorage

## 项目结构

```
english-reader/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── page.tsx      # 主页面
│   │   └── layout.tsx    # 根布局
│   ├── components/       # React组件
│   │   ├── App.tsx       # 应用主组件
│   │   ├── ArticleList.tsx    # 文章列表
│   │   ├── ArticleReader.tsx  # 阅读器
│   │   ├── VocabPopup.tsx     # 单词弹窗
│   │   ├── ReaderPage.tsx     # 阅读页面
│   │   └── ProgressPage.tsx   # 进度页面
│   ├── data/             # 数据文件
│   │   ├── articles.ts   # 文章内容
│   │   └── catalog.ts    # 文章目录
│   ├── hooks/            # 自定义Hooks
│   │   ├── useReader.ts  # 阅读功能
│   │   └── useProgress.ts # 进度管理
│   └── types/            # TypeScript类型
│       └── index.ts
├── docs/                 # 文档
│   └── article-generation-prompt.md
└── public/               # 静态资源
```

## 数据结构

### Article (文章)
```typescript
{
  id: string;
  title: string;
  titleCn: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  wordCount: number;
  vocabularyCount: number;
  paragraphs: Paragraph[];
  vocabulary: VocabularyItem[];
}
```

### Paragraph (段落)
```typescript
{
  id: number;
  english: string;
  chinese: string;
}
```

### VocabularyItem (词汇项)
```typescript
{
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  root?: string;
  example: string;
  category: string;
}
```

## 运行项目

```bash
# 开发模式
npm run dev

# 构建
npm run build

# 生产运行
npm start
```

## 部署

项目配置为静态导出，可部署到任何静态托管服务：

```bash
# 构建静态文件
npm run build

# 输出目录: out/
```

支持平台：
- Vercel (推荐)
- Netlify
- GitHub Pages
- Cloudflare Pages

## 后续开发计划

### Phase 1: 内容填充 (当前)
- [ ] 生成40篇完整文章内容
- [ ] 建立4000词词汇库
- [ ] 每篇文章100个核心词

### Phase 2: 功能增强
- [ ] 单词本功能
- [ ] 复习提醒 (艾宾浩斯遗忘曲线)
- [ ] 学习统计图表
- [ ] 夜间模式

### Phase 3: 用户系统
- [ ] 用户注册/登录
- [ ] 云端同步进度
- [ ] 多设备支持

### Phase 4: 商业化
- [ ] 会员系统
- [ ] 高级功能解锁
- [ ] 支付集成

## 贡献指南

1. Fork 项目
2. 创建功能分支: `git checkout -b feature/xxx`
3. 提交更改: `git commit -m 'Add xxx'`
4. 推送分支: `git push origin feature/xxx`
5. 创建 Pull Request

## 许可证

MIT License
