import sys
import os
import json
import re

# Add parent directory to path so we can import chat_client
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import chat_client

PROMPT = """Act as an expert Database and Systems Examiner for the IBPS SO IT Officer (Scale 1) and GATE Computer Science exams.

Your task is to generate a highly challenging, conceptual, and numerically accurate set of 25 Multiple Choice Questions (MCQs) on the subject of Operating Systems.

Target Topics to Cover:
- CPU Scheduling Algorithms (FCFS, SJF, Round Robin, SRTF) - Include calculation-based scenarios.
- Deadlocks (Banker's Algorithm, Deadlock Prevention, Avoidance, and Detection).
- Memory Management (Paging, Segmentation, TLB, Page Replacement Algorithms like LRU, FIFO).
- Concurrency & Synchronization (Semaphores, Mutex, Critical Section Problem, Race Conditions).
- File Systems and Disk Scheduling (SCAN, C-SCAN, SSTF).

Difficulty Level:
Hard. Create traps that test the candidate's deep understanding of OS internals. Do not ask simple definition-based questions. Include scenarios where negative marking might catch an unsure candidate.

CRUCIAL: Provide 100% accurate details. DO NOT hallucinate or provide fake information. This is for a real career-defining exam.

If a question is based on or previously asked in a real exam (e.g., GATE 2024, IBPS IT SO 2023, UGC NET, etc.), add an "exam_reference" field in the JSON with that tag (e.g., "GATE 2024"). If not from a specific exam, leave this field as null.

Output ONLY a valid JSON array of objects. Do not include markdown blocks or any conversational text outside the JSON. Ensure the format perfectly matches this structure so my automated backend can parse it:
[
{
"question": "Write the complete question text here?",
"options": {
"A": "Option 1",
"B": "Option 2",
"C": "Option 3",
"D": "Option 4"
},
"answer": "Correct Option letter (e.g., B)",
"explanation": "Provide a clear and logical explanation of why this answer is correct and why other options are wrong.",
"exam_reference": "GATE 2024" 
}
]"""

# Run for all models
MODELS = chat_client.MODELS

def extract_json_array(text):
    # Sometimes LLMs wrap the output in markdown code blocks despite instructions
    match = re.search(r'\[.*\]', text, re.DOTALL)
    if match:
        try:
            return json.loads(match.group(0))
        except json.JSONDecodeError as e:
            print(f"Failed to decode regex matched block: {e}")
            pass
    
    # Try parsing the raw text just in case
    try:
        return json.loads(text)
    except json.JSONDecodeError as e:
        print(f"Failed to parse raw response as JSON: {e}")
        return []

output_path = os.path.join(os.path.dirname(__file__), "os_mcqs.json")

# Load existing data (if continuing a previous run)
if os.path.exists(output_path):
    with open(output_path, "r", encoding="utf-8") as f:
        all_mcqs_by_model = json.load(f)
else:
    all_mcqs_by_model = {}

for model in MODELS:
    if model in all_mcqs_by_model and len(all_mcqs_by_model[model]) >= 20:
        print(f"Skipping {model} (already retrieved).")
        continue

    print(f"\nFetching from {model}...")
    try:
        response = chat_client.chat(PROMPT, model)
        parsed_mcqs = extract_json_array(response)
        
        if parsed_mcqs:
            print(f"\nSuccessfully retrieved {len(parsed_mcqs)} questions from {model}.")
            all_mcqs_by_model[model] = parsed_mcqs
        else:
            print(f"\nNo valid questions retrieved from {model}.")
            
    except Exception as e:
        print(f"\nError querying {model}: {e}")

# Write to file
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(all_mcqs_by_model, f, indent=4, ensure_ascii=False)

total_qs = sum(len(qs) for qs in all_mcqs_by_model.values())
print(f"\n=======================")
print(f"Total MCQs gathered: {total_qs}")
print(f"Total models responded: {len(all_mcqs_by_model)}/{len(MODELS)}")
print(f"Saved to {output_path}")
