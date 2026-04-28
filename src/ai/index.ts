import { execFileSync } from 'child_process';
import { RepoAnalysis, InterviewReport } from '../types';

const MOCK_REPORT: InterviewReport = {
  questions: [
    "なぜこの技術選定（package.json参照）を行いましたか？",
    "READMEに記載されている機能の、技術的に最も苦労した点はどこですか？",
    "src配下のファイル構成について、拡張性を考慮した点はありますか？"
  ],
  strengths: [
    "READMEが整理されており、プロジェクトの目的が明確です。",
    "src配下のディレクトリ構造が関心の分離を意識されています。"
  ],
  weaknesses: [
    "テストコードが見当たらないため、品質保証の面で質問される可能性があります。",
    "エラーハンドリングの共通化について深掘りされるかもしれません。"
  ],
  readmeSuggestions: "技術スタックの選定理由と、環境構築手順をより詳細に記述するとさらに良くなります。",
  introduction: "このプロジェクトは、〇〇という課題を解決するために開発されたポートフォリオです。主要技術として△△を使用し、特に関心の分離に注力して設計しました。"
};

export async function generateReport(analysis: RepoAnalysis, noAi: boolean): Promise<InterviewReport> {
  if (noAi) {
    return MOCK_REPORT;
  }

  const prompt = `
あなたは優秀なテクニカル面接官およびキャリアアドバイザーです。
提供されたリポジトリの解析データおよび求人情報を元に、面接対策レポートを生成してください。

## 解析データ (JSON)
${JSON.stringify(analysis, null, 2)}

## 厳格な出力命令
必ず以下のJSON構造のみを返してください。
Markdownのコードブロック（\`\`\`json）や説明文、前置き、結びの言葉は一切含めないでください。
有効な単一のJSONオブジェクトのみを出力することが絶対の条件です。

{
  "questions": ["質問1", "質問2", "質問3"],
  "strengths": ["強み1", "強み2"],
  "weaknesses": ["弱点1", "弱点2"],
  "readmeSuggestions": "改善案の文章",
  "introduction": "紹介文の文章"
}
`.trim();

  let output = '';
  try {
    // execSync の代わりに execFileSync を使用
    output = execFileSync('gemini', ['-p', prompt], { 
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'ignore']
    });
    
    const jsonMatch = output.match(/```(?:json)?\s*([\s\S]*?)```/) || output.match(/(\{[\s\S]*\})/);
    
    if (!jsonMatch) {
      throw new Error('応答にJSON構造が見つかりませんでした。');
    }
    
    const jsonStr = jsonMatch[1] || jsonMatch[0];
    return JSON.parse(jsonStr.trim()) as InterviewReport;

  } catch (error: any) {
    let reason = '不明なエラー';
    if (error.code === 'ENOENT') {
      reason = 'gemini コマンドが見つかりません。パスを確認してください。';
    } else if (error instanceof SyntaxError) {
      reason = `JSONパース失敗: ${error.message}`;
    } else if (error.message) {
      reason = error.message;
    }

    console.warn(`⚠️ AIレポート生成スキップ (${reason})。モックを使用します。`);
    return MOCK_REPORT;
  }
}
