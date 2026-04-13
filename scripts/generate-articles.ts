/**
 * 文章批量生成脚本
 * 使用AI生成40篇完整文章内容
 * 
 * 使用方法:
 * 1. 配置API密钥
 * 2. 运行: npx ts-node scripts/generate-articles.ts
 */

import { writeFileSync } from 'fs';
import { join } from 'path';

const categories = [
  { id: 'campus', name: '校园生活', articles: [
    { id: '6', title: 'Freshman Year Memories', titleCn: '大一回忆', difficulty: 'easy' },
    { id: '7', title: 'The Final Exam Week', titleCn: '期末考试周', difficulty: 'medium' },
    { id: '8', title: 'Joining a Student Club', titleCn: '加入社团', difficulty: 'easy' },
    { id: '9', title: 'My Part-time Job', titleCn: '兼职经历', difficulty: 'medium' },
    { id: '10', title: 'Graduation Day', titleCn: '毕业那天', difficulty: 'medium' },
  ]},
  { id: 'workplace', name: '职场与经济', articles: [
    { id: '2', title: 'My First Day at Work', titleCn: '入职第一天', difficulty: 'easy' },
    { id: '3', title: 'The Promotion Meeting', titleCn: '晋升答辩', difficulty: 'medium' },
    { id: '4', title: 'Starting a Small Business', titleCn: '创业起步', difficulty: 'hard' },
    { id: '5', title: 'Understanding Investment', titleCn: '理解投资', difficulty: 'medium' },
  ]},
  { id: 'culture', name: '文化与旅游', articles: [
    { id: '11', title: 'A Trip to Beijing', titleCn: '北京之旅', difficulty: 'easy' },
    { id: '12', title: 'Exploring Ancient Temples', titleCn: '探访古寺', difficulty: 'medium' },
    { id: '13', title: 'Learning Traditional Art', titleCn: '学习传统艺术', difficulty: 'medium' },
    { id: '14', title: 'The Food Festival', titleCn: '美食节', difficulty: 'easy' },
    { id: '15', title: 'Studying Abroad', titleCn: '留学经历', difficulty: 'hard' },
  ]},
  { id: 'technology', name: '科技与创新', articles: [
    { id: '16', title: 'My First Smartphone', titleCn: '第一部智能手机', difficulty: 'easy' },
    { id: '17', title: 'Learning to Code', titleCn: '学习编程', difficulty: 'medium' },
    { id: '18', title: 'AI in Daily Life', titleCn: '人工智能在日常', difficulty: 'medium' },
    { id: '19', title: 'Building an App', titleCn: '开发一款应用', difficulty: 'hard' },
    { id: '20', title: 'The Future of Work', titleCn: '工作的未来', difficulty: 'medium' },
  ]},
  { id: 'health', name: '健康与生活', articles: [
    { id: '21', title: 'Morning Exercise Routine', titleCn: '晨练习惯', difficulty: 'easy' },
    { id: '22', title: 'Healthy Eating Habits', titleCn: '健康饮食', difficulty: 'easy' },
    { id: '23', title: 'Dealing with Stress', titleCn: '应对压力', difficulty: 'medium' },
    { id: '24', title: 'My Fitness Journey', titleCn: '健身之路', difficulty: 'medium' },
    { id: '25', title: 'Mental Health Awareness', titleCn: '心理健康意识', difficulty: 'hard' },
  ]},
  { id: 'relationships', name: '人际关系', articles: [
    { id: '26', title: 'Making New Friends', titleCn: '结交新朋友', difficulty: 'easy' },
    { id: '27', title: 'A Misunderstanding', titleCn: '一场误会', difficulty: 'medium' },
    { id: '28', title: 'Family Reunion', titleCn: '家庭团聚', difficulty: 'easy' },
    { id: '29', title: 'Teamwork Experience', titleCn: '团队合作', difficulty: 'medium' },
    { id: '30', title: 'Resolving Conflicts', titleCn: '化解冲突', difficulty: 'hard' },
  ]},
  { id: 'environment', name: '环境与未来', articles: [
    { id: '31', title: 'Reducing Plastic Use', titleCn: '减少塑料使用', difficulty: 'easy' },
    { id: '32', title: 'Urban Gardening', titleCn: '城市园艺', difficulty: 'medium' },
    { id: '33', title: 'Climate Change Concerns', titleCn: '气候变化担忧', difficulty: 'hard' },
    { id: '34', title: 'Sustainable Living', titleCn: '可持续生活', difficulty: 'medium' },
    { id: '35', title: 'Protecting Wildlife', titleCn: '保护野生动物', difficulty: 'medium' },
  ]},
  { id: 'personal-growth', name: '个人成长', articles: [
    { id: '36', title: 'Setting Goals', titleCn: '设定目标', difficulty: 'easy' },
    { id: '37', title: 'Overcoming Fear', titleCn: '克服恐惧', difficulty: 'medium' },
    { id: '38', title: 'Learning from Failure', titleCn: '从失败中学习', difficulty: 'medium' },
    { id: '39', title: 'Developing Confidence', titleCn: '培养自信', difficulty: 'medium' },
    { id: '40', title: 'Finding My Passion', titleCn: '寻找热爱', difficulty: 'hard' },
  ]},
];

// 生成提示词
function generatePrompt(article: any, categoryName: string) {
  return `请生成一篇1000词左右的英文故事，用于中国大学英语四级考试备考。

【主题】：${categoryName} - ${article.titleCn}

【要求】
1. 篇幅：约1000个英文单词
2. 结构：8-10个段落，每段100-120词
3. 难度：${article.difficulty === 'easy' ? '简单（基础词汇为主）' : article.difficulty === 'medium' ? '中等（适当挑战）' : '困难（复杂句型和词汇）'}
4. 故事要有情节、有吸引力，适合中国大学生阅读

【输出格式】
1. 英文原文（分段，用数字标记段落）
2. 中文翻译（分段对照）
3. 列出文中出现的20-30个重要词汇（含音标、中文释义、例句）

标题：${article.title}
中文标题：${article.titleCn}`;
}

// 主函数
async function main() {
  console.log('文章生成脚本');
  console.log('================');
  
  let totalArticles = 0;
  
  for (const category of categories) {
    console.log(`\n${category.name}:`);
    for (const article of category.articles) {
      console.log(`  - ${article.titleCn} (${article.title})`);
      totalArticles++;
    }
  }
  
  console.log(`\n总计: ${totalArticles} 篇文章待生成`);
  console.log('\n提示：请使用AI工具（如ChatGPT/Claude）配合 prompts/article-generation-prompt.md 中的模板');
  console.log('批量生成文章内容，然后手动整合到 src/data/articles.ts 文件中。');
}

main();
