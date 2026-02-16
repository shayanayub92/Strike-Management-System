# Backend installation guide (Windows, no Rust)

## Why you saw the Rust/Cargo error

1. **Pydantic** (used by FastAPI) depends on **pydantic-core**, which is written in **Rust** for speed.
2. On PyPI, most installs use **pre-built wheels** (binary packages). No compiler is needed.
3. **Python 3.14 is very new.** For some combinations of (Python 3.14 + Windows), there may be no pre-built wheel yet. In that case, `pip` tries to **build from source**, which requires Rust and Cargo – hence the error.

So the failure is not because “Rust is required in general” – it’s because your environment is using a build-from-source path when a wheel isn’t available.

---

## Easiest solution (step-by-step)

### Option A – Use pre-built wheels only (try this first)

This tells `pip` to **only** use binary wheels and **never** compile from source, so Rust is never needed. If a wheel exists for your Python version, the install will succeed.

In **PowerShell**, from the project backend folder:

```powershell
cd "c:\Users\Hp\Desktop\fastapi\Hosting Project\backend"
pip install --only-binary :all: -r requirements.txt
```

- If this **succeeds**, you’re done. Run the app with:
  ```powershell
  uvicorn app.main:app --reload
  ```
- If you get **“Could not find a version that satisfies the requirement”** or **“No matching distribution”**, then there is no wheel for your Python version. Use **Option B**.

---

### Option B – Use Python 3.11 or 3.12 (most reliable for beginners)

Python 3.11 and 3.12 have excellent wheel support; no Rust or compiler needed.

1. **Install Python 3.12** (or 3.11):
   - Go to [python.org/downloads](https://www.python.org/downloads/).
   - Download **Windows installer (64-bit)** for **Python 3.12** (or 3.11).
   - Run the installer and check **“Add Python to PATH”**.
   - Finish the installation.

2. **Use that Python for this project** (in PowerShell):

   ```powershell
   cd "c:\Users\Hp\Desktop\fastapi\Hosting Project\backend"
   py -3.12 -m venv venv
   .\venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

   If you installed 3.11 instead:

   ```powershell
   py -3.11 -m venv venv
   .\venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

3. **Run the app:**

   ```powershell
   uvicorn app.main:app --reload
   ```

---

## Quick reference

| Goal                         | Command |
|-----------------------------|--------|
| Try install without Rust    | `pip install --only-binary :all: -r requirements.txt` |
| Create venv with Python 3.12| `py -3.12 -m venv venv` |
| Activate venv (PowerShell)  | `.\venv\Scripts\Activate.ps1` |
| Normal install (in venv)    | `pip install -r requirements.txt` |
| Run FastAPI                 | `uvicorn app.main:app --reload` |

---

## What was changed in `requirements.txt`

- **Flexible versions** (e.g. `pydantic>=2.9.0`) so `pip` can choose a version that has a wheel for your platform and Python.
- **Newer FastAPI/uvicorn** so they work with current Pydantic and Python 3.11–3.14.
- No Rust or Cargo is required when a pre-built wheel is used; Option A forces wheel-only install, and Option B uses a Python version that has wheels for all these packages.
