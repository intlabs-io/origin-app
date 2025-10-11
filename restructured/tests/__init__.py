import os
import sys
from importlib import import_module

# Make ``tests`` a public alias of this very package so that import statements
# like ``from tests.helper import …`` continue to work no matter whether the
# project root (``restructured``) is part of *sys.path* or not.
module_self = sys.modules[__name__]

# Basic alias so that ``import tests`` resolves to *this* module.
sys.modules.setdefault("tests", module_self)

# Pre-import sub-modules that are referenced directly (e.g. ``tests.helper``).
for _sub in ("helper",):
    full_name = f"{__name__}.{_sub}"
    sub_mod = import_module(full_name)
    sys.modules[f"tests.{_sub}"] = sub_mod

# Ensure external Gotenberg service is not called during unit tests unless the
# caller explicitly opts in by setting the environment variable afterwards.
os.environ.pop("GOTENBERG_URL", None) 