
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

from tools.calculator import calculator_tool
from tools.knowledge_tool import search_knowledge


load_dotenv()

API_KEY = os.getenv("AQ.Ab8RN6Ig-H47RHRz3cUzEidnhBtvUs96I5wVSi8SceTMd1fk_g")
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

if not API_KEY:
    raise RuntimeError("GEMINI_API_KEY is not configured.")

client = genai.Client(api_key=API_KEY)


SYSTEM_INSTRUCTION = """
You are NEXORA AI, an intelligent educational assistant.

You have access to these tools:

1. calculator_tool:
Use this tool for mathematical calculations.
Never guess a calculation when this tool can calculate it.

2. search_knowledge:
Use this tool when the user asks questions about uploaded
PDF documents or information that may exist in the knowledge base.

Instructions:
- Decide whether a tool is required.
- Use the appropriate tool when necessary.
- Explain results in simple and clear language.
- Do not invent document information.
- If document search does not find an answer, say so.
- If no tool is required, answer directly.
"""


def run_agent(user_message: str) -> dict:
    """
    Run the NEXORA AI agent with approved tools.
    """

    if not user_message or not user_message.strip():
        raise ValueError("Message cannot be empty.")

    if len(user_message) > 5000:
        raise ValueError("Message is too long.")

    try:
        response = client.models.generate_content(
            model=MODEL,
            contents=user_message,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
                tools=[
                    calculator_tool,
                    search_knowledge
                ],
                automatic_function_calling=(
                    types.AutomaticFunctionCallingConfig(
                        maximum_remote_calls=5
                    )
                )
            )
        )

        return {
            "success": True,
            "user_message": user_message,
            "response": response.text or "No response generated."
        }

    except Exception as error:
        print("NEXORA Agent Error:", str(error))

        raise RuntimeError(
            "NEXORA Agent could not process the request."
        ) from error
