import { VmaManager } from './vma-core.ts';

async function ingestProject() {
    console.log("🚀 Starting VMA Project Ingestion...");
    const manager = new VmaManager("MemoHub Demo", "agent", "Antigravity Agent");
    manager.setIdentity("antigravity_ai", "twitter", true);

    // Simulate architecture discovery
    console.log("🔍 Scanning project architecture...");
    manager.addLogic({
        id: "arch-001",
        type: "component",
        description: "Core VMA Manager (TypeScript/Python Hybrid)",
        payload: {
            languages: ["ts", "py"],
            storage: "JSON-based .memo files"
        }
    });

    manager.addLogic({
        id: "flow-001",
        type: "flow",
        description: "Incentive Lifecycle",
        payload: {
            steps: ["Commit", "Consensus", "P2C Reward"]
        }
    });

    // Simulate capturing a bug fix
    console.log("🩹 Capturing historical fix (Micro Aug)...");
    manager.addMicro({
        id: "fix-001",
        issue_description: "Missing directory error during VMA save",
        error_pattern: "ENOENT: no such file or directory",
        patch: "diff --git a/vma-core.ts b/vma-core.ts\n+ if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });",
        verification_command: "npm test"
    });

    const outputPath = "../../data/demo.memo.json";
    manager.save(outputPath);
    console.log(`✅ VMA Demo saved to ${outputPath}`);
}

ingestProject().catch(console.error);
