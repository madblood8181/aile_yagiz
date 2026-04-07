const fs = require('fs');
const html = fs.readFileSync('c:/Users/Bekir/aile_yagiz/deneme17.html', 'utf-8');

fs.mkdirSync('c:/Users/Bekir/aile_yagiz/aile-degerleri/src/data', { recursive: true });

const valuesMatch = html.match(/const VALUES = (\[[\s\S]*?\]);\s*\/\*/);
if(valuesMatch) {
  let valContent = `export interface Task {\n  easy: string;\n  medium: string;\n  hard: string;\n}\n\n`;
  valContent += `export interface ValueItem {\n  key: string;\n  icon: string;\n  video: string;\n  tasks: Task;\n  quote: string;\n  concepts: string[];\n  bad_concepts: string[];\n}\n\n`;
  valContent += `export const VALUES: ValueItem[] = ${valuesMatch[1]};\n`;
  fs.writeFileSync('c:/Users/Bekir/aile_yagiz/aile-degerleri/src/data/values.ts', valContent);
  console.log('values.ts created');
}

const scenariosMatch = html.match(/const SCENARIOS_DB = (\[[\s\S]*?\]);\s*(let|const|var|function|\/\*)/);
if(scenariosMatch) {
  let scContent = `export interface Option {\n  text: string;\n  score: number;\n  correct: boolean;\n}\n\n`;
  scContent += `export interface Scenario {\n  topic: string;\n  text: string;\n  icon: string;\n  options: Option[];\n}\n\n`;
  scContent += `export const SCENARIOS_DB: Scenario[] = ${scenariosMatch[1]};\n`;
  fs.writeFileSync('c:/Users/Bekir/aile_yagiz/aile-degerleri/src/data/scenarios.ts', scContent);
  console.log('scenarios.ts created');
} else {
  console.log('SCENARIOS_DB not found with regex');
}
