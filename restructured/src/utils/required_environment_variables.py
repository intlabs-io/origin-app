import json
import os
from typing import Union

_required_variables = {}
REQUIRED = "__REQUIRED__"


def _add(key: str, default: str, type: type):
    global _required_variables
    _required_variables[key] = {
        "required": default == REQUIRED,
        "default": default if default != REQUIRED else None,
        "type": type.__name__,
    }

def get_env_var_string(key: str, default: str = REQUIRED) -> str:
    value = os.environ.get(key, default)
    if value == REQUIRED:
        raise ValueError(f"Environment variable {key} is required.")

    _add(key, default, str)
    return value


def get_env_var_int(key: str, default: Union[int, str] = REQUIRED) -> int:
    value = os.environ.get(key, default)
    if value == REQUIRED:
        raise ValueError(f"Environment variable {key} is required.")
    try:
        int_value = int(value)
    except ValueError:
        raise ValueError(f"Environment variable {key} must be an int.")

    _add(key, default, int)
    return int_value


def get_env_var_float(key: str, default: Union[float, str] = REQUIRED) -> float:
    value = os.environ.get(key, default)
    if value == REQUIRED:
        raise ValueError(f"Environment variable {key} is required.")
    try:
        float_value = float(value)
    except ValueError:
        raise ValueError(f"Environment variable {key} must be a float.")

    _add(key, default, float)
    return float_value


def write_required_env_vars():
    global _required_variables
    with open("required_env_vars.json", "w") as f:
        json.dump(_required_variables, f, indent=4)
