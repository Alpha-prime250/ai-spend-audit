

import { describe, it, expect } from 'vitest'; 
import { auditTool } from '../utils/auditEngine';
 describe('audit engine', () => { 
  it('detects overspending', () => { 
    const result = auditTool({ name: 'ChatGPT', plan: 'Team', seats: 1, }); 
 
 expect(result.savings).toBeGreaterThan(0); }); }); 