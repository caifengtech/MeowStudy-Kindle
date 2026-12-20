# -*- coding: utf-8 -*-
"""
MeowStudy (小猫学堂) 本地预览 & 局域网试玩服务器
运行：python preview_server.py
"""
import http.server
import os
import socket
import socketserver

PORT = 8765
APP_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "app", "com.kids.meowstudy")


def get_lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=APP_DIR, **kwargs)


if __name__ == "__main__":
    lan_ip = get_lan_ip()
    print("=== MeowStudy (小猫学堂) Local Preview Server ===")
    print(f"PC Browser:     http://127.0.0.1:{PORT}/")
    print(f"Kindle / Phone: http://{lan_ip}:{PORT}/")
    print("Press Ctrl+C to stop")
    with socketserver.TCPServer(("0.0.0.0", PORT), QuietHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped")
