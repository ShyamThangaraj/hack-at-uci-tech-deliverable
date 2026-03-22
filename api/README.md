# API Backend

The back end consists of an API made with the FastAPI framework and run with Uvicorn.

**Note:** Make sure to create the virtual environment in the project root, not inside the `api/` folder. Creating it inside `api/` causes uvicorn's hot reload to detect changes in the venv and restart endlessly.