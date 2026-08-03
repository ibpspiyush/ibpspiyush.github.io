import requests
import json
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3ODYyNzIyNjUsImlhdCI6MTc4NTY2NzQ2NSwianRpIjoiNjA5OTAxNGQtOGJiNC00MDkwLTliNzAtMWMzYzBiYzU1MTEyIiwidXNlcl9pZCI6IjZhNmRkZTU3YTBkNGEyMzAwMjUyNzU4ZiJ9.r2It6iweZJcEMT7W1RtHalIboV-5D_F0WLnGC19UvWE"
ENDPOINT = "http://127.0.0.1:5000/chat/stream-raw"

MODELS = [
    "claude-sonnet-5",
    "deepseek-v4-pro",
    "kimi-k2-6",
    "gemini-3.1-pro",
    "glm-5-2",
    "gpt-5.5",
    "grok-4.3",
    "qwen-3.5-397b",
    "gpt-5.6",
    "fable-5",
    "gpt-5-6-luna",
    "gpt-5-6-terra",
    "opus-4-8",
    "opus-5",
    "sonnet-4-6"
]


def chat(query: str, model: str = "claude-sonnet-5") -> str:
    headers = {
        "Authorization": f"Bearer {AUTH_TOKEN}",
        "Content-Type": "application/json",
        "Accept": "text/event-stream",
    }
    payload = {"model": model, "query": query}

    response = requests.post(ENDPOINT, headers=headers, json=payload, stream=True)
    response.raise_for_status()

    full_response = ""

    for line in response.iter_lines(decode_unicode=True):
        if not line or not line.startswith("data:"):
            continue

        raw = line[len("data:"):].strip()
        if not raw:
            continue

        try:
            event = json.loads(raw)
        except json.JSONDecodeError:
            continue

        if event.get("type") == "done":
            break

        chunk = event.get("chunk", {})
        if chunk.get("type") == "text-delta":
            delta = chunk.get("delta", "")
            full_response += delta
            print(delta, end="", flush=True)

    print()
    return full_response


def ping_all(query: str):
    print(f'Query: "{query}"\n')
    print("-" * 50)

    results = {}
    for model in MODELS:
        print(f"\n[{model}]")
        try:
            resp = chat(query, model)
            results[model] = resp
        except Exception as e:
            print(f"Error: {e}")
            results[model] = f"ERROR: {e}"
        print("-" * 50)

    print("\n=== SUMMARY ===")
    for model, resp in results.items():
        print(f"\n{model}: {resp}")


if __name__ == "__main__":
    print("Select mode:")
    print("  1. Single model chat")
    print("  2. Ping all models")
    choice = input("Choice (1/2): ").strip()

    if choice == "2":
        query = input("Enter query to send to all models: ")
        ping_all(query)
    else:
        print("\nModels:")
        for i, m in enumerate(MODELS, 1):
            print(f"  {i}. {m}")
        idx = int(input("Pick model number: ")) - 1
        model = MODELS[idx]
        query = input("Enter your message: ")
        print(f"\n[{model}] Response: ", end="")
        result = chat(query, model)
        print(f"\nFull: {result}")
