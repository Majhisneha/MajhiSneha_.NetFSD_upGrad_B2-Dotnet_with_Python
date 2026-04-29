# utils/decorators.py — @log_call and @retry decorators

import functools
import time
import logging

logger = logging.getLogger(__name__)


def log_call(func):
    """Decorator that logs function entry and exit."""
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        logger.info(f"Calling {func.__name__}")
        result = func(*args, **kwargs)
        logger.info(f"{func.__name__} completed")
        return result
    return wrapper


def retry(times=3, delay=1):
    """Decorator that retries a function up to `times` attempts on exception."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    logger.warning(
                        f"{func.__name__} failed on attempt {attempt}/{times}: {e}"
                    )
                    if attempt == times:
                        logger.error(f"{func.__name__} exhausted all {times} retries.")
                        raise
                    time.sleep(delay)
        return wrapper
    return decorator
