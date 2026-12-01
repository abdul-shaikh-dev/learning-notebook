# Exercise: prove that the installed package works

Use Python 3.14 or newer. `python_package_starter.py` generates a complete package with a src layout, a setuptools 82.0.1 build backend, a console entry point and a packaged text resource. Use a new, empty destination:

```text
python python_package_starter.py <empty-project-directory>
```

Inspect the generated `pyproject.toml` and module. The CLI accepts nonnegative integer minutes. The setuptools pin makes the backend reproducible. Record your Python and build frontend versions too.

From this practice directory, run `python -m unittest -v test_installed_package.py`. The installation test needs the build frontend and the exact pinned backend to be installed already. If they are missing, it reports a skip instead of downloading them without telling you. To turn it on, install `build==1.4.0` and `setuptools==82.0.1` yourself in a build environment you can throw away, then run the test with that environment's Python. Installing dependencies can contact a package index. Nothing is published.

The test takes these steps:

1. It generates a project in a temporary directory.
2. It builds a wheel without build isolation or network resolution.
3. It installs the wheel with `--no-index --no-deps` into a second, clean virtual environment.
4. It changes to a directory outside the checkout.

It then asserts that the module loads from inside the installed environment. It checks that the entry point succeeds, that help works, that invalid input gives the right exit status, and that the packaged resource can be read. It removes inherited Python search paths, and it cleans up the temporary environments afterwards.

Extend the package with one validated record parser, and rerun the same installed-wheel checks. Capture the commands, tool versions and outputs. Imports that pass from the source checkout do not prove that the wheel is correct.

Source: [PyPA Packaging Python Projects](https://packaging.python.org/en/latest/tutorials/packaging-projects/), the build-system and distribution archive sections, reviewed 2026-09-27.
