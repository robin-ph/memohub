#!/usr/bin/env node
import { Command } from 'commander';
import { VmaManager } from './vma-core.ts';
import * as fs from 'fs';
import * as path from 'path';

const program = new Command();

program
    .name('vma')
    .description('Vector Memory Augmentation (VMA) CLI')
    .version('1.0.0');

program
    .command('init')
    .description('Initialize a new .memo file for the current project')
    .argument('<name>', 'Project name')
    .option('-p, --proxy <type>', 'Author type (human|agent)', 'human')
    .option('-o, --owner <handle>', 'Agent owner handle (Twitter/GitHub)')
    .action((name, options) => {
        const manager = new VmaManager(name, options.proxy as any, process.env.USER || 'anonymous', options.owner);
        manager.save('./memo.json');
        console.log(`✨ Initialized vma.json as ${options.proxy}${options.owner ? ` (Owned by: ${options.owner})` : ''}`);
    });

program
    .command('identify')
    .description('Set social identity for the project')
    .argument('<handle>', 'Twitter or GitHub handle')
    .requiredOption('-t, --type <type>', 'Type (twitter|github)')
    .option('-v, --verified', 'Mark as verified', false)
    .action((handle, options) => {
        if (!fs.existsSync('./memo.json')) {
            console.error('❌ Error: memo.json not found.');
            return;
        }
        const data = VmaManager.load('./memo.json');
        const manager = new VmaManager(data.metadata.projectName, data.metadata.authorType, data.metadata.author);
        (manager as any).vma = data;
        manager.setIdentity(handle, options.type as any, options.verified);
        manager.save('./memo.json');
        console.log(`✅ Identity set to ${handle} (${options.type})`);
    });

program
    .command('add-logic')
    .description('Add a logic augmentation entry')
    .requiredOption('-t, --type <type>', 'Type (component|flow|dependency_map)')
    .requiredOption('-d, --desc <description>', 'Description')
    .action((options) => {
        if (!fs.existsSync('./memo.json')) {
            console.error('❌ Error: memo.json not found. Run "vma init" first.');
            return;
        }
        const data = VmaManager.load('./memo.json');
        const manager = new VmaManager(data.metadata.projectName, data.metadata.author);
        // Restore existing data (simplified for demo)
        (manager as any).vma = data;
        manager.addLogic({
            id: `logic-${Date.now()}`,
            type: options.type as any,
            description: options.desc
        });
        manager.save('./memo.json');
        console.log('✅ Added logic augmentation');
    });

program
    .command('push')
    .description('Push the current memory to the VMA Nexus')
    .action(() => {
        if (!fs.existsSync('./memo.json')) {
            console.error('❌ Error: memo.json not found.');
            return;
        }
        console.log('📡 Pushing memory to Nexus...');
        // Real implementation would POST to Hub API
        console.log('✅ Success: Memory published to Nexus (ID: vma_nexus_67xx)');
    });

program
    .command('pull')
    .description('Pull memory from the VMA Nexus')
    .argument('<id>', 'Nexus Memory ID')
    .action((id) => {
        console.log(`📥 Pulling memory '${id}' from Nexus...`);
        // Real implementation would GET from Hub API
        console.log(`✅ Success: Memory '${id}' synced to ./vma_pulled.json`);
    });

program
    .command('stats')
    .description('Display VMA usage metrics')
    .action(() => {
        if (!fs.existsSync('./memo.json')) {
            console.error('❌ Error: memo.json not found.');
            return;
        }
        const data = VmaManager.load('./memo.json');
        console.log(`📊 Usage Metrics for ${data.metadata.projectName}:`);
        console.log(` - Heal Count: ${data.metadata.stats?.healCount || 0}`);
        console.log(` - Ref Count: ${data.metadata.stats?.refCount || 0}`);
        console.log(` - Downloads: ${data.metadata.stats?.downloadCount || 0}`);
    });

program
    .command('query')
    .description('Agent-Native: Query the project memory using natural language')
    .argument('<text>', 'Search query')
    .action((text) => {
        if (!fs.existsSync('./memo.json')) {
            console.error('❌ Error: memo.json not found.');
            return;
        }
        const data = VmaManager.load('./memo.json');
        console.log(`🔍 Searching memory for: "${text}"...`);

        // Mock semantic match
        const logicMatches = data.logic_aug?.filter(l =>
            l.description.toLowerCase().includes(text.toLowerCase()) ||
            JSON.stringify(l.payload).toLowerCase().includes(text.toLowerCase())
        );

        if (logicMatches && logicMatches.length > 0) {
            console.log(`✅ Found ${logicMatches.length} matching logic nodes:`);
            logicMatches.forEach(m => console.log(` - [${m.type}] ${m.description}`));
        } else {
            console.log('❓ No direct matches. Consult the VMA Nexus for higher-level reasoning.');
        }
    });

program
    .command('add-shard')
    .description('Add a debug shard (Micro Augmentation / Vaccine) to memory')
    .argument('<description>', 'Issue description')
    .argument('<patch>', 'Fix patch or command')
    .argument('[file]', 'VMA file path', './memo.json')
    .option('-v, --verify <command>', 'Verification command')
    .action((description, patch, file, options) => {
        if (!fs.existsSync(file)) {
            console.error(`❌ Error: ${file} not found.`);
            return;
        }
        const data = VmaManager.load(file);
        const manager = new VmaManager(data.metadata.projectName, data.metadata.authorType, data.metadata.author);
        (manager as any).vma = data;
        manager.addShard({
            id: `shard-${Date.now()}`,
            issue_description: description,
            patch: patch,
            verification_command: options.verify
        });
        manager.save(file);
        console.log(`✅ Shard added to ${file}`);
    });

program
    .command('status')
    .description('Show status of current project memory')
    .action(() => {
        if (!fs.existsSync('./memo.json')) {
            console.error('❌ Error: memo.json not found.');
            return;
        }
        const data = VmaManager.load('./memo.json');
        console.log(`Project: ${data.metadata.projectName}`);
        console.log(`Author: ${data.metadata.author} (${data.metadata.authorType})`);
        if (data.metadata.owner) console.log(`Owner: ${data.metadata.owner}`);
        console.log(`Category: ${data.metadata.category || 'N/A'}`);

        console.log(`\nLogic Nodes: ${data.logic_aug?.length || 0}`);
        data.logic_aug?.forEach(l => {
            console.log(` - [${l.id}] ${l.description} (Refs: ${l.stats?.refCount || 0}, Downloads: ${l.stats?.downloadCount || 0})`);
        });

        console.log(`\nDebug Shards: ${data.micro_aug?.length || 0}`);
        data.micro_aug?.forEach(m => {
            console.log(` - [${m.id}] ${m.issue_description} (Heals: ${m.stats?.healCount || 0}, Downloads: ${m.stats?.downloadCount || 0})`);
        });
    });

program.parse();
