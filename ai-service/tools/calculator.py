
import ast
import operator


# Only allow these mathematical operations
ALLOWED_OPERATORS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.Pow: operator.pow,
    ast.Mod: operator.mod,
    ast.USub: operator.neg,
    ast.UAdd: operator.pos,
}


def safe_calculate(expression: str):
    """
    Safely evaluate a basic mathematical expression.
    Supports addition, subtraction, multiplication,
    division, modulo and powers.
    """

    if not expression or len(expression) > 100:
        raise ValueError("Invalid mathematical expression.")

    def evaluate(node):

        if isinstance(node, ast.Constant):
            if type(node.value) not in (int, float):
                raise ValueError("Only numbers are allowed.")

            if abs(node.value) > 1e12:
                raise ValueError("Number is too large.")

            return node.value

        if isinstance(node, ast.BinOp):
            operation = ALLOWED_OPERATORS.get(type(node.op))

            if operation is None:
                raise ValueError("Operation not allowed.")

            left = evaluate(node.left)
            right = evaluate(node.right)

            if isinstance(node.op, ast.Pow) and abs(right) > 10:
                raise ValueError("Exponent is too large.")

            result = operation(left, right)

            if abs(result) > 1e15:
                raise ValueError("Result is too large.")

            return result

        if isinstance(node, ast.UnaryOp):
            operation = ALLOWED_OPERATORS.get(type(node.op))

            if operation is None:
                raise ValueError("Operation not allowed.")

            return operation(evaluate(node.operand))

        raise ValueError("Invalid expression.")

    try:
        parsed = ast.parse(expression, mode="eval")
        return evaluate(parsed.body)

    except ZeroDivisionError:
        raise ValueError("Cannot divide by zero.")

    except (SyntaxError, OverflowError):
        raise ValueError("Invalid mathematical expression.")


def calculator_tool(expression: str) -> str:
    """
    Calculate a mathematical expression accurately.

    Args:
        expression: Mathematical expression, for example 25 * 4 + 10.
    """

    result = safe_calculate(expression)

    return str(result)
