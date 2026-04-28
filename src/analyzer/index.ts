import * as fs from 'fs-extra';
import * as path from 'path';
import { glob } from 'glob';
import { RepoAnalysis } from '../types';

export async function analyzeRepo(targetDir: string, jobPath?: string): Promise<RepoAnalysis> {
  const readmePath = path.join(targetDir, 'README.md');
  const packageJsonPath = path.join(targetDir, 'package.json');
  const srcPath = path.join(targetDir, 'src');

  const readmeContent = (await fs.pathExists(readmePath)) 
    ? await fs.readFile(readmePath, 'utf-8') 
    : 'README.md not found';

  const packageJson = (await fs.pathExists(packageJsonPath))
    ? await fs.readJson(packageJsonPath)
    : {};

  const fileStructure = await glob('**/*', { 
    cwd: srcPath, 
    nodir: false,
    ignore: ['**/node_modules/**', '**/dist/**'] 
  }).catch(() => [] as string[]);

  let jobDescription = '';
  if (jobPath && await fs.pathExists(jobPath)) {
    jobDescription = await fs.readFile(jobPath, 'utf-8');
  }

  return {
    readmeContent,
    packageJson,
    fileStructure,
    jobDescription
  };
}
