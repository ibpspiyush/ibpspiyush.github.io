import sys
import os
import json
import re

# Add parent directory to path so we can import chat_client
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import chat_client

PROMPT = """Act as an expert Exam Setter for the IBPS Specialist Officer (IT) Exam. Generate exactly 25 highly relevant multiple-choice questions (MCQs) strictly on the topic of DBMS (Database Management System). DO NOT deviate from DBMS. Focus on IBPS standard topics: SQL execution, Normalization, Joins, Keys, and ACID properties. Include a mix of previous years' trends and highly expected new conceptual questions.

CRUCIAL: Provide 100% accurate details. DO NOT hallucinate or provide fake information. This is for a real career-defining exam.

If a question is based on or previously asked in a real exam (e.g., GATE 2024, IBPS IT SO 2023, UGC NET, etc.), add an "exam_reference" field in the JSON with that tag (e.g., "GATE 2024"). If not from a specific exam, leave this field as null.

Output the result STRICTLY in a valid JSON array format. Do not include any introductory or concluding text, markdown code blocks, or explanations outside the JSON array. Use this exact JSON structure:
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

# Run only for the failed model
MODELS = ["gpt-5-6-luna"]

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

output_path = os.path.join(os.path.dirname(__file__), "dbms_mcqs.json")

# Load existing data
if os.path.exists(output_path):
    with open(output_path, "r", encoding="utf-8") as f:
        all_mcqs_by_model = json.load(f)
else:
    all_mcqs_by_model = {}

for model in MODELS:
    print(f"\nFetching from {model}...")
    try:
        # We need to capture the output since chat_client.chat also prints to stdout
        # But we only want the returned string. 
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
