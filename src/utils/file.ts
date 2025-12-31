import * as fs from 'fs';
import * as yaml from 'js-yaml';
import * as path from 'path';
import { Profile } from '../types';

export const readProfile = (filePath: string): Profile => {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  return yaml.load(fileContent) as Profile;
};

export const saveMarkdown = (filePath: string, content: string): void => {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content, 'utf8');
};
