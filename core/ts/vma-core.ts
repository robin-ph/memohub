import * as fs from 'fs';
import * as path from 'path';

export interface VmaMetadata {
    projectId: string;
    projectName: string;
    author?: string;
    authorType: 'human' | 'agent';
    owner?: string; // Twitter/GitHub handle of the agent owner
    category?: 'architecture' | 'logic_flow' | 'security' | 'devops' | 'performance' | 'other';
    tags?: string[];
    stats?: {
        healCount: number;
        refCount: number;
        downloadCount: number;
    };
    identity?: {
        twitter?: string;
        github?: string;
        verified?: boolean;
        adoption_hash?: string;
    };
    timestamp: string;
}

export interface LogicAug {
    id: string;
    type: 'component' | 'flow' | 'dependency_map';
    description: string;
    vector?: number[];
    payload?: any;
    stats?: {
        refCount: number;
        downloadCount: number;
    };
}

export interface MicroAug {
    id: string;
    issue_description: string;
    error_pattern?: string;
    context_files?: string[];
    patch: string;
    verification_command?: string;
    stats?: {
        healCount: number;
        downloadCount: number;
    };
}

export interface VmaFile {
    version: string;
    metadata: VmaMetadata;
    logic_aug?: LogicAug[];
    micro_aug?: MicroAug[];
}

export class VmaManager {
    private vma: VmaFile;

    constructor(projectName: string, authorType: 'human' | 'agent', author?: string, owner?: string) {
        this.vma = {
            version: "1.2",
            metadata: {
                projectId: Buffer.from(projectName).toString('base64'),
                projectName,
                author,
                authorType,
                owner,
                timestamp: new Date().toISOString(),
                stats: { healCount: 0, refCount: 0, downloadCount: 0 }
            },
            logic_aug: [],
            micro_aug: []
        };
    }

    setOwner(owner: string) {
        this.vma.metadata.owner = owner;
    }

    setCategory(cat: any, tags: string[] = []) {
        this.vma.metadata.category = cat;
        this.vma.metadata.tags = tags;
    }

    recordMetric(type: 'healCount' | 'refCount' | 'downloadCount') {
        if (!this.vma.metadata.stats) {
            this.vma.metadata.stats = { healCount: 0, refCount: 0, downloadCount: 0 };
        }
        this.vma.metadata.stats[type]++;
    }

    setIdentity(handle: string, type: 'twitter' | 'github', verified = false) {
        this.vma.metadata.identity = {
            ...this.vma.metadata.identity,
            [type]: handle,
            verified
        };
    }

    addLogic(aug: LogicAug) {
        if (!aug.stats) aug.stats = { refCount: 0, downloadCount: 0 };
        this.vma.logic_aug?.push(aug);
    }

    addShard(aug: MicroAug) {
        if (!aug.stats) aug.stats = { healCount: 0, downloadCount: 0 };
        this.vma.micro_aug?.push(aug);
    }

    addMicro(aug: MicroAug) {
        this.addShard(aug);
    }

    save(filePath: string) {
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(filePath, JSON.stringify(this.vma, null, 2));
    }

    static load(filePath: string): VmaFile {
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
}
