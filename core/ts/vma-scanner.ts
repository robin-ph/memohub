import * as fs from 'fs';
import * as path from 'path';
import { VmaManager } from './vma-core.ts';

export class AutoScanner {
    private manager: VmaManager;
    constructor(manager: VmaManager) {
        this.manager = manager;
    }

    async scan(dir: string) {
        console.log(`📡 Scanning directory: ${dir}`);

        // 1. Tech Stack Detection
        const pkgPath = path.join(dir, 'package.json');
        if (fs.existsSync(pkgPath)) {
            const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
            this.manager.addLogic({
                id: `tech-stack-${Date.now()}`,
                type: 'dependency_map',
                description: 'Technology Stack Detection',
                payload: {
                    dependencies: pkg.dependencies,
                    devDependencies: pkg.devDependencies
                }
            });
        }

        // 2. Component Scanning (Simplified)
        this.scanDir(dir, dir);
    }

    private scanDir(baseDir: string, currentDir: string) {
        const files = fs.readdirSync(currentDir);
        for (const file of files) {
            const fullPath = path.join(currentDir, file);
            if (fs.statSync(fullPath).isDirectory()) {
                if (!['node_modules', '.git', 'dist'].includes(file)) {
                    this.scanDir(baseDir, fullPath);
                }
            } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.py')) {
                const content = fs.readFileSync(fullPath, 'utf8');
                const relPath = path.relative(baseDir, fullPath);

                // Simple regex for functions/classes
                const functions = (content.match(/function\s+(\w+)|class\s+(\w+)|def\s+(\w+)/g) || []);

                // Agent-Native: Memo-Tag Detection
                const vmaTags = (content.match(/@vma\(logic_id:\s*"([^"]+)"\)/g) || []);

                if (functions.length > 0 || vmaTags.length > 0) {
                    this.manager.addLogic({
                        id: `logic-${relPath.replace(/\//g, '-')}`,
                        type: 'component',
                        description: `Logic found in ${relPath}${vmaTags.length > 0 ? ' [Agent-Native Tagged]' : ''}`,
                        payload: {
                            path: relPath,
                            signatures: functions.map(f => f.trim()),
                            linked_memos: vmaTags.map(t => {
                                const match = t.match(/"([^"]+)"/);
                                return match ? match[1] : null;
                            }).filter(Boolean)
                        }
                    });
                }
            }
        }
    }
}

// CLI Integration
if (process.argv[1].endsWith('vma-scanner.ts')) {
    const targetDir = process.argv[2] || './';
    const manager = new VmaManager("MemoHub Core", "agent", "VMA-Bot");
    manager.setIdentity("memohub_vma", "github", true);
    manager.setCategory("architecture", ["core", "automation"]);

    const scanner = new AutoScanner(manager);
    scanner.scan(targetDir).then(() => {
        const savePath = path.join(process.cwd(), '../../data/auto-scanned.memo.json');
        manager.save(savePath);
        console.log(`✅ Auto-scan complete for [${targetDir}]. Saved to ${savePath}`);
    }).catch(err => {
        console.error("❌ Scan failed:", err);
    });
}
