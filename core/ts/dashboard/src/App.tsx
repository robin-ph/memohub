import React, { useState, useEffect } from 'react';
import { Brain, Bug, Cpu, Database, ChevronRight, Activity, ShieldCheck, Zap, Tag, Shield } from 'lucide-react';

const App = () => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, this would fetch from an API or load the .memo.json
        // For the demo, we'll embed the scanned data
        const mockData = {
            "metadata": {
                "projectName": "MemoHub Core",
                "author": "VMA-Bot",
                "authorType": "agent",
                "owner": "@penghan_dev",
                "category": "architecture",
                "tags": ["core", "vma", "agent-standard"],
                "identity": {
                    "twitter": "memohub_vma",
                    "github": "vma_official",
                    "verified": true
                },
                "stats": {
                    "healCount": 342,
                    "refCount": 1205,
                    "downloadCount": 5600
                }
            },
            "logic_aug": [
                {
                    "id": "L1",
                    "type": "component",
                    "description": "VMA Core Manager",
                    "payload": { "path": "core/ts/vma-core.ts" },
                    "stats": { "refCount": 420, "downloadCount": 1200 }
                },
                {
                    "id": "L2",
                    "type": "flow",
                    "description": "Incentive Workflow",
                    "payload": { "steps": ["Commit", "Consensus"] },
                    "stats": { "refCount": 785, "downloadCount": 4400 }
                }
            ],
            "micro_aug": [
                {
                    "id": "M1",
                    "issue_description": "Module Resolution Error",
                    "patch": "import { X } from './X.ts';",
                    "stats": { "healCount": 342, "downloadCount": 5600 }
                }
            ]
        };
        setData(mockData);
        setLoading(false);
    }, []);

    if (loading) return <div className="flex h-screen items-center justify-center text-sky-400 animate-pulse">Initializing VMA Dashboard...</div>;

    return (
        <div className="min-h-screen p-8">
            {/* Header */}
            <header className="mb-12 flex items-center justify-between">
                <div>
                    <div>
                        <h1 className="text-4xl font-bold neon-text text-sky-400 mb-2 flex items-center gap-3">
                            <Cpu className="w-10 h-10" /> MemoHub VMA
                        </h1>
                        <div className="flex items-center gap-3">
                            <p className="text-slate-400">Memory Augmentation for {data.metadata.projectName}</p>
                            <div className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${data.metadata.authorType === 'agent' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
                                {data.metadata.authorType}
                            </div>
                            {data.metadata.owner && (
                                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                                    <Shield className="w-3 h-3 text-amber-500" />
                                    <span className="text-[10px] text-slate-300 font-medium">Owner: {data.metadata.owner}</span>
                                </div>
                            )}
                        </div>
                        {data.metadata.identity && (
                            <div className="flex gap-3 mt-3">
                                {data.metadata.identity.twitter && (
                                    <a href={`https://twitter.com/${data.metadata.identity.twitter}`} target="_blank" className="text-xs text-sky-400 hover:underline flex items-center gap-1">
                                        @{data.metadata.identity.twitter}
                                        {data.metadata.identity.verified && <ShieldCheck className="w-3 h-3" />}
                                    </a>
                                )}
                                {data.metadata.identity.github && (
                                    <a href={`https://github.com/${data.metadata.identity.github}`} target="_blank" className="text-xs text-slate-400 hover:underline flex items-center gap-1">
                                        {data.metadata.identity.github}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
                        <ShieldCheck className="text-emerald-400 w-5 h-5" />
                        <span className="text-sm">Verified Node</span>
                    </div>
                    <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
                        <Zap className="text-amber-400 w-5 h-5" />
                        <span className="text-sm font-bold">1,240 P2C</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Statistics */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-5 gap-4">
                    {[
                        { label: 'Category', value: data.metadata.category || 'general', icon: Brain, color: 'text-amber-400' },
                        { label: 'Heal Actions', value: data.metadata.stats?.healCount || 0, icon: Zap, color: 'text-emerald-400' },
                        { label: 'Citations', value: data.metadata.stats?.refCount || 0, icon: Activity, color: 'text-sky-400' },
                        { label: 'Downloads', value: data.metadata.stats?.downloadCount || 0, icon: Database, color: 'text-rose-400' },
                        { label: 'Node Size', value: '1.2MB', icon: Cpu, color: 'text-purple-400' },
                    ].map((stat, i) => (
                        <div key={i} className="glass p-6 rounded-2xl flex flex-col gap-2 hover:border-sky-500/50 transition-colors">
                            <div className="flex items-center gap-3">
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-tighter">{stat.label}</p>
                            </div>
                            <p className="text-xl font-bold truncate">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Logic Augmentation List */}
                <div className="lg:col-span-1 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Brain className="text-sky-400" /> Logic Augmentations</h2>
                    <div className="space-y-4">
                        {data.logic_aug.map((node: any) => (
                            <div key={node.id} className="glass p-6 rounded-2xl hover:bg-slate-800/50 transition-all cursor-pointer group">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${node.type === 'flow' ? 'bg-amber-500/20 text-amber-400' : 'bg-sky-500/20 text-sky-400'}`}>
                                            {node.type}
                                        </span>
                                        <span className="text-slate-500 text-xs font-mono">{node.id}</span>
                                    </div>
                                    <Activity className="w-4 h-4 text-slate-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-200 mb-2">{node.description}</h3>
                                <div className="flex gap-4 mb-3">
                                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                        <Activity className="w-3 h-3 text-sky-400" /> REFS: {node.stats?.refCount || 0}
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                        <Database className="w-3 h-3 text-rose-400" /> HITS: {node.stats?.downloadCount || 0}
                                    </div>
                                </div>
                                <pre className="bg-slate-900/50 p-3 rounded-lg text-xs text-sky-300 font-mono overflow-x-auto mb-3">
                                    {JSON.stringify(node.payload, null, 2)}
                                </pre>
                                {node.payload?.linked_memos && node.payload.linked_memos.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        <span className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                                            <Tag className="w-3 h-3" /> Linked Memos:
                                        </span>
                                        {node.payload.linked_memos.map((memoId: string, idx: number) => (
                                            <span key={idx} className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded text-xs">
                                                {memoId}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Debug Shards (Vaccines) */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Bug className="text-rose-400" /> Debug Shards (Vaccines)</h2>
                    <div className="space-y-4">
                        {data.micro_aug.map((item: any) => (
                            <div key={item.id} className="glass p-6 rounded-2xl border-l-4 border-l-rose-500/50 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <ShieldCheck className="w-16 h-16 text-rose-500" />
                                </div>
                                <h3 className="font-bold mb-2 pr-8">{item.issue_description}</h3>
                                <div className="bg-black/50 p-4 rounded-xl mb-3 border border-slate-700">
                                    <pre className="text-[10px] code-font text-rose-300 overflow-x-auto">
                                        {item.patch}
                                    </pre>
                                </div>
                                <button className="w-full py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg text-sm font-semibold border border-rose-500/20 transition-colors">
                                    Inject Memory
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
