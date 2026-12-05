"""Local dev server for the game that tells browsers not to cache files.

Run:  python3 serve.py      then open http://localhost:8123
Without caching, a normal reload always shows the files currently on disk,
even right after switching git branches.
"""
import http.server
import os

PORT = 8123


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), NoCacheHandler)
    print(f"Serving Baba Yaga at http://localhost:{PORT} (no caching). Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
