import math


class Calculator:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "calc_expression": ("STRING", {"default": "0"}),
            },
            "optional": {
                "value_a": ("FLOAT", {"default": 0.0, "step": 0.01, "forceInput": True}),
                "value_b": ("FLOAT", {"default": 0.0, "step": 0.01, "forceInput": True}),
                "value_c": ("FLOAT", {"default": 0.0, "step": 0.01, "forceInput": True}),
            },
        }

    RETURN_TYPES = ("FLOAT", "INT", "STRING")
    RETURN_NAMES = ("result_float", "result_int", "result_string")
    FUNCTION = "calculate"
    CATEGORY = "utils"
    OUTPUT_NODE = False

    SAFE_NAMES = {
        "abs": abs, "round": round, "min": min, "max": max,
        "int": int, "float": float,
        "sqrt": math.sqrt, "pow": pow,
        "sin": math.sin, "cos": math.cos, "tan": math.tan,
        "asin": math.asin, "acos": math.acos, "atan": math.atan,
        "log": math.log, "log10": math.log10, "log2": math.log2,
        "ceil": math.ceil, "floor": math.floor,
        "pi": math.pi, "e": math.e,
    }

    def calculate(self, calc_expression="0", value_a=0.0, value_b=0.0, value_c=0.0):
        expr = calc_expression.strip() if calc_expression else "0"
        if not expr:
            return (0.0, 0, "0")

        safe_dict = dict(self.SAFE_NAMES)
        safe_dict.update({"A": value_a, "B": value_b, "C": value_c})
        safe_dict["__builtins__"] = {}

        try:
            result = float(eval(expr, safe_dict))
        except Exception as e:
            print(f"[Calculator] Error evaluating '{expr}': {e}")
            return (0.0, 0, f"Error: {e}")

        return (result, int(result), str(result))


class IntToFloat:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "value": ("INT", {"default": 0, "forceInput": True}),
            },
        }

    RETURN_TYPES = ("FLOAT",)
    RETURN_NAMES = ("float",)
    FUNCTION = "convert"
    CATEGORY = "utils"

    def convert(self, value):
        return (float(value),)
