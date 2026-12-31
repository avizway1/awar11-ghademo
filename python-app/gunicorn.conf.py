import multiprocessing
import os

bind = f"0.0.0.0:{os.getenv('PORT', '8000')}"
default_workers = multiprocessing.cpu_count() * 2 + 1
workers = int(os.getenv("GUNICORN_WORKERS", default_workers))
timeout = 30
accesslog = "-"
errorlog = "-"
loglevel = os.getenv("LOG_LEVEL", "info")
