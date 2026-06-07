import fs from 'fs';
import path from 'path';
import { parse as parseYaml } from 'yaml';
import type { StylePreset } from '@/types';

let _presets: StylePreset[] | null = null;

export function loadStylePresets(): StylePreset[] {
  if (_presets) return _presets;

  const yamlPath = path.join(process.cwd(), 'src', 'data', 'styles.yaml');
  const raw = fs.readFileSync(yamlPath, 'utf-8');
  const parsed = parseYaml(raw);

  _presets = (parsed as { styles: StylePreset[] }).styles;
  return _presets!;
}

export function getStylePreset(id: string): StylePreset | undefined {
  return loadStylePresets().find((s) => s.id === id);
}

export function getDefaultPreset(): StylePreset {
  return loadStylePresets()[0];
}
