import sys
import os
import json

# Add parent directory to path so we can import chat_client
parent_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(parent_dir)

from chat_client import chat, MODELS

def main():
    query = "Good Afternoon"
    output_file = os.path.join(os.path.dirname(os.path.abspath(__file__)), "responses.json")
    
    results = {}
    # Load existing responses if they exist
    if os.path.exists(output_file):
        try:
            with open(output_file, "r", encoding="utf-8") as f:
                results = json.load(f)
            print("Loaded existing responses. Will skip models that already responded.")
        except Exception as e:
            print(f"Failed to load existing responses: {e}")
            
    print(f"Sending query: '{query}' to all models...\n")
    
    for model in MODELS:
        if model in results and results[model] and not results[model].startswith("ERROR:"):
            print(f"[{model}] Already responded. Skipping...")
            print("\n" + "-"*40)
            continue
            
        print(f"[{model}] Pinging...")
        try:
            # The chat function prints the stream to stdout as well,
            # but we also capture the returned full response.
            resp = chat(query, model)
            results[model] = resp
            
            # Save incrementally so we don't lose progress if canceled again
            with open(output_file, "w", encoding="utf-8") as f:
                json.dump(results, f, indent=4, ensure_ascii=False)
                
        except Exception as e:
            print(f"\nError for {model}: {e}")
            results[model] = f"ERROR: {str(e)}"
        
        print("\n" + "-"*40)
        
    print(f"\n✅ All done! Responses have been automatically saved to:\n{output_file}")

if __name__ == "__main__":
    main()
