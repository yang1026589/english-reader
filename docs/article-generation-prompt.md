# 英语阅读文章生成提示词

## 基础模板

```
请生成一篇1000词左右的英文故事，用于中国大学英语四级考试备考。

【主题】：[填入主题，如"校园生活-图书馆学习"]

【要求】
1. 篇幅：约1000个英文单词
2. 词汇：必须包含以下100个四级核心词汇（已分类）：
   
   高频动词(20个): 
   [列出20个动词]
   
   高频名词(30个):
   [列出30个名词]
   
   高频形容词/副词(30个):
   [列出30个形容词/副词]
   
   连接词/短语(20个):
   [列出20个连接词]

3. 结构：8-10个段落，每段100-120词
4. 难度：词汇密度约10%，即每100词中有10个目标词汇
5. 可读性：故事要有情节、有吸引力

【输出格式】
1. 英文原文（分段）
2. 中文翻译（分段对照）
3. 100个核心词汇表（含音标、释义、例句）
```

## 8大主题分类

### 1. 校园生活 (Campus Life)
- 主题词：university, professor, assignment, dormitory, scholarship, semester, lecture, exam, campus, library
- 场景：课堂、图书馆、宿舍、社团、考试、毕业

### 2. 职场与经济 (Workplace & Economy)
- 主题词：interview, promotion, salary, colleague, deadline, project, manager, career, business, investment
- 场景：面试、入职、会议、加薪、创业、投资

### 3. 文化与旅游 (Culture & Travel)
- 主题词：museum, tradition, festival, destination, heritage, customs, souvenir, adventure, passport, accommodation
- 场景：国内游、出国、博物馆、节日、美食

### 4. 科技与创新 (Technology & Innovation)
- 主题词：software, internet, device, artificial, digital, innovation, startup, algorithm, data, virtual
- 场景：编程、AI、创业、智能设备、互联网

### 5. 健康与生活 (Health & Lifestyle)
- 主题词：exercise, nutrition, mental, fitness, disease, medicine, stress, sleep, diet, habit
- 场景：运动、饮食、心理健康、作息

### 6. 人际关系 (Relationships)
- 主题词：friendship, communication, conflict, trust, respect, cooperate, forgive, support, honest, empathy
- 场景：交友、误会、家庭、团队合作

### 7. 环境与未来 (Environment & Future)
- 主题词：climate, pollution, renewable, sustainable, recycle, carbon, ecosystem, conservation, green, future
- 场景：环保、气候变化、可持续生活

### 8. 个人成长 (Personal Growth)
- 主题词：goal, challenge, confidence, failure, success, improve, courage, determination, passion, dream
- 场景：设定目标、克服困难、培养习惯

## 词汇密度控制技巧

**目标：每100词中约10个核心词汇**

```
段落示例（约100词）：

Yesterday morning, I received an unexpected phone call. 
(核心词: received, unexpected - 2个)

A famous technology company invited me to attend an interview 
that afternoon. 
(核心词: famous, technology, invited, attend, interview - 5个, 累计7个)

I felt both excited and nervous because I had applied for this 
position three weeks ago and almost forgotten about it.
(核心词: excited, nervous, applied, position, forgotten - 5个, 累计12个)

实际密度：12/35 ≈ 34% 太高，需要调整：
```

**调整方法：**
1. 用简单词替换部分核心词
2. 增加描述性内容稀释密度
3. 确保核心词自然融入语境

## 复现策略

**高频词优先复现：**
- 第1-5篇文章：重点复现前500个最高频词
- 第6-15篇：复现前1500词
- 第16-30篇：复现前2500词
- 第31-40篇：复现前4000词

**复现公式：**
- 新词：60%
- 已学词复现：40%

## 质量检查清单

- [ ] 篇幅在900-1100词之间
- [ ] 恰好包含100个目标词汇
- [ ] 词汇密度约10%
- [ ] 故事有清晰的情节线
- [ ] 中文翻译准确流畅
- [ ] 词汇表包含音标、释义、例句
- [ ] 无生僻超纲词汇
