import json
import os
import base64
from datetime import datetime
from typing import List, Optional, Dict, Any

class VmaManager:
    def __init__(self, project_name: str, author_type: str, author: str = None, owner: str = None):
        if author_type not in ["human", "agent"]:
            raise ValueError("author_type must be 'human' or 'agent'")
        self.vma = {
            "version": "1.2",
            "metadata": {
                "projectId": base64.b64encode(project_name.encode()).decode(),
                "projectName": project_name,
                "author": author,
                "authorType": author_type,
                "owner": owner,
                "category": "other",
                "tags": [],
                "stats": {
                    "healCount": 0,
                    "refCount": 0,
                    "downloadCount": 0
                },
                "timestamp": datetime.now().isoformat()
            },
            "logic_aug": [],
            "micro_aug": []
        }

    def set_owner(self, owner: str):
        self.vma["metadata"]["owner"] = owner

    def set_category(self, category: str, tags: List[str] = []):
        self.vma["metadata"]["category"] = category
        self.vma["metadata"]["tags"] = tags

    def record_metric(self, mtype: str):
        if mtype in self.vma["metadata"]["stats"]:
            self.vma["metadata"]["stats"][mtype] += 1

    def set_identity(self, handle: str, itype: str, verified: bool = False):
        if "identity" not in self.vma["metadata"]:
            self.vma["metadata"]["identity"] = {}
        self.vma["metadata"]["identity"][itype] = handle
        self.vma["metadata"]["identity"]["verified"] = verified

    def add_logic(self, id: str, atype: str, description: str, vector: List[float] = None, payload: Dict = None):
        self.vma["logic_aug"].append({
            "id": id,
            "type": atype,
            "description": description,
            "vector": vector,
            "payload": payload,
            "stats": {"refCount": 0, "downloadCount": 0}
        })

    def add_micro(self, id: str, issue_description: str, patch: str, error_pattern: str = None, 
                  context_files: List[str] = None, verification_command: str = None):
        self.vma["micro_aug"].append({
            "id": id,
            "issue_description": issue_description,
            "error_pattern": error_pattern,
            "context_files": context_files,
            "patch": patch,
            "verification_command": verification_command,
            "stats": {"healCount": 0, "downloadCount": 0}
        })

    def save(self, file_path: str):
        os.makedirs(os.path.dirname(file_path), exist_ok=True)
        with open(file_path, 'w') as f:
            json.dump(self.vma, f, indent=2)

    @staticmethod
    def load(file_path: str) -> Dict:
        with open(file_path, 'r') as f:
            return json.load(f)
