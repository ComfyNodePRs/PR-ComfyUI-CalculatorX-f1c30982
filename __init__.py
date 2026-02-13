from .nodes import Calculator, IntToFloat

NODE_CLASS_MAPPINGS = {
    "Calculator": Calculator,
    "IntToFloat": IntToFloat,
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "Calculator": "Calculator",
    "IntToFloat": "Int to Float",
}

WEB_DIRECTORY = "./js"

__all__ = ["NODE_CLASS_MAPPINGS", "NODE_DISPLAY_NAME_MAPPINGS", "WEB_DIRECTORY"]
