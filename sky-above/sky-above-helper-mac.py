#!/usr/bin/env python3
import http.server, urllib.request, urllib.parse, json, os
HERE=os.path.dirname(os.path.abspath(__file__))
UP={'adsbfi':'https://opendata.adsb.fi/api/v2/lat/{lat}/lon/{lon}/dist/{nm}','adsblol':'https://api.adsb.lol/v2/lat/{lat}/lon/{lon}/dist/{nm}'}
class H(http.server.BaseHTTPRequestHandler):
 def log_message(self,*a): pass
 def sendb(self,code,typ,b):
  self.send_response(code);self.send_header('Content-Type',typ);self.send_header('Access-Control-Allow-Origin','*');self.send_header('Access-Control-Allow-Headers','Content-Type');self.end_headers();self.wfile.write(b)
 def do_OPTIONS(self): self.sendb(204,'text/plain',b'')
 def do_GET(self):
  u=urllib.parse.urlparse(self.path);q=urllib.parse.parse_qs(u.query)
  if u.path in ('/','/sky-above.html','/index.html'):
   for n in ('sky-above.html','index.html'):
    p=os.path.join(HERE,n)
    if os.path.exists(p): return self.sendb(200,'text/html',open(p,'rb').read())
   return self.sendb(404,'text/plain',b'put sky-above.html next to helper')
  if u.path=='/api/ping': return self.sendb(200,'application/json',b'{"ok":true}')
  if u.path=='/api/aircraft':
   src=q.get('src',['adsbfi'])[0];url=UP.get(src,UP['adsbfi']).format(lat=q['lat'][0],lon=q['lon'][0],nm=q['nm'][0])
   try:
    req=urllib.request.Request(url,headers={'User-Agent':'SkyAbove/1.0'})
    with urllib.request.urlopen(req,timeout=8) as r: return self.sendb(r.status,'application/json',r.read())
   except Exception as e: return self.sendb(502,'application/json',json.dumps({'error':str(e)}).encode())
  self.sendb(404,'text/plain',b'not found')
 def do_POST(self):
  body=self.rfile.read(int(self.headers.get('Content-Length',0)))
  try:
   req=urllib.request.Request('https://api.adsb.lol/api/0/routeset',data=body,headers={'Content-Type':'application/json','User-Agent':'SkyAbove/1.0'})
   with urllib.request.urlopen(req,timeout=8) as r: data=r.read()
   if not data.strip().startswith(b'['): raise ValueError('empty')
   return self.sendb(200,'application/json',data)
  except Exception:
   out=[]
   try: planes=json.loads(body).get('planes',[])[:6]
   except: planes=[]
   for p in planes:
    cs=str(p.get('callsign','')).strip().upper()
    if not cs: continue
    try:
     with urllib.request.urlopen('https://hexdb.io/api/v1/route/icao/'+urllib.parse.quote(cs),timeout=8) as r: route=json.loads(r.read()).get('route','')
     if route: out.append({'callsign':cs,'_airport_codes_iata':route,'plausible':1})
    except: pass
   return self.sendb(200,'application/json',json.dumps(out).encode())
print('Sky Above http://localhost:8787')
http.server.HTTPServer(('127.0.0.1',8787),H).serve_forever()
