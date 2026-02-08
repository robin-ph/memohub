from vma_core import VmaManager
import json

def run_demo():
    print("🤖 Agent initializing in 'Zero-State'...")
    memo_path = "../../data/demo.memo.json"
    
    try:
        vma = VmaManager.load(memo_path)
        print(f"📥 Loading VMA for project: {vma['metadata']['projectName']}")
        
        print("\n🧠 [Augmenting Logic Sense]")
        for logic in vma.get("logic_aug", []):
            print(f" - Learned about: {logic['description']} ({logic['type']})")
            
        print("\n💊 [Injecting Debug Shards]")
        for micro in vma.get("micro_aug", []):
            print(f" - Found vaccine for: '{micro['issue_description']}'")
            print(f" - Applying Git Patch: \n{micro['patch']}")
            print(f" - Verification command: {micro['verification_command']}")
            
        print("\n✅ Agent now possesses project 'Superpowers'!")
        
    except FileNotFoundError:
        print("❌ Error: Demo memo file not found. Run the TS ingest first!")

if __name__ == "__main__":
    run_demo()
