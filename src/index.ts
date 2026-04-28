import { Command } from 'commander';
import * as path from 'path';
import { analyzeRepo } from './analyzer';
import { generateReport } from './ai';
import { saveReport } from './reporter';

const program = new Command();

program
  .name('portfolio-interviewer')
  .description('ポートフォリオ用リポジトリを解析して面接対策レポートを生成します')
  .version('1.0.0');

program
  .argument('<directory>', '対象リポジトリのディレクトリパス')
  .option('-j, --job <file>', '求人票テキストファイルのパス')
  .option('--no-ai', 'AI連携をスキップしてモックを使用する')
  .action(async (directory: string, options: { job?: string; ai: boolean }) => {
    try {
      const targetDir = path.resolve(directory);
      console.log(`🔍 解析中: ${targetDir}...`);

      const analysis = await analyzeRepo(targetDir, options.job);
      if (options.ai) {
        console.log('🤖 Gemini CLI でレポート生成中...');
      } else {
        console.log('💡 モックでレポート生成中...');
      }

      const report = await generateReport(analysis, !options.ai);
      const reportPath = await saveReport(report, process.cwd());

      console.log(`✅ レポートが生成されました: ${reportPath}`);
    } catch (error) {
      console.error('❌ エラーが発生しました:', error);
      process.exit(1);
    }
  });

program.parse();
