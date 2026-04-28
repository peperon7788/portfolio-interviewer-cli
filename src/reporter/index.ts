import * as fs from 'fs-extra';
import * as path from 'path';
import { InterviewReport } from '../types';

export async function saveReport(report: InterviewReport, outputDir: string): Promise<string> {
  const reportPath = path.join(outputDir, 'reports', 'interview-report.md');
  
  const content = `
# Portfolio Interview Report

## 🎤 想定質問
${report.questions.map(q => `- ${q}`).join('\n')}

## 💪 技術的な強み
${report.strengths.map(s => `- ${s}`).join('\n')}

## ⚠️ 技術的な弱点・深掘り懸念点
${report.weaknesses.map(w => `- ${w}`).join('\n')}

## 📝 README改善案
${report.readmeSuggestions}

## 🚀 企業向け紹介文
${report.introduction}
  `.trim();

  await fs.ensureDir(path.dirname(reportPath));
  await fs.writeFile(reportPath, content, 'utf-8');
  
  return reportPath;
}
