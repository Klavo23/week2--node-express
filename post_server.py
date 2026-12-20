from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import parse_qs
class MyServer(BaseHTTPRequestHandler):

     def do_GET(self):
          message = "Welcome to my Medical Study Assistant!"
          self.send_response(200)
          self.send_header("content-Type", "text/plain")
          self.end_headers()
          self.wfile.write(message.encode("utf-8"))
          
     def do_POST(self):
          cotent_length = int(self.headers["Content-Length"])
          post_data = self.rfile.read(cotent_length).decode('utf-8')
          data = parse_qs(post_data)
          name = data.get("name", ["Student"])[0]
          message = f"Welcome, {name}!"
          self.send_response(200)
          self.send_header("Content-type", "text/plain")
          self.end_headers()
          self.wfile.write(message.encode("utf-8"))
          
server = HTTPServer(("127.0.0.1", 8000), MyServer)
print("Server is running on port 8000...")
server.serve_forever()
                