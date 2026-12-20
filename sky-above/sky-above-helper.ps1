# =====================================================================
#  SKY ABOVE helper
#  Serves sky-above.html at http://localhost:8787 and fetches plane data
#  for it. Needed because the flight data sites don't let web pages read
#  them directly (CORS). Uses only built-in Windows PowerShell.
#  Close this window to stop it.
# =====================================================================

# ---- Easy knobs ----
$Port = 8787                      # change if 8787 is busy (also change CONFIG.helper in the HTML)
$CacheSeconds = 4                 # reuse a fresh answer instead of asking again (protects rate limits)

# ---- Setup ----
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Html = Join-Path $Here 'sky-above.html'
$Inv  = [Globalization.CultureInfo]::InvariantCulture   # always use "." for decimals (French Windows uses ",")
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Upstream = @{
  adsbfi  = 'https://opendata.adsb.fi/api/v2/lat/{0}/lon/{1}/dist/{2}'
  adsblol = 'https://api.adsb.lol/v2/lat/{0}/lon/{1}/dist/{2}'
}
$RouteUrl = 'https://api.adsb.lol/api/0/routeset'
$Cache = @{}
$RouteCache = @{}

# Fetch a URL from the internet and return status code + text
function Get-Remote([string]$Url, [string]$Method = 'GET', [string]$Body = '') {
  $req = [System.Net.HttpWebRequest]::Create($Url)
  $req.Method = $Method
  $req.UserAgent = 'SkyAbove-desktop-widget/1.0'
  $req.Accept = 'application/json'
  $req.Timeout = 8000
  $req.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate
  if ($Body) {
    $bytes = [Text.Encoding]::UTF8.GetBytes($Body)
    $req.ContentType = 'application/json'
    $req.ContentLength = $bytes.Length
    $s = $req.GetRequestStream(); $s.Write($bytes, 0, $bytes.Length); $s.Close()
  }
  try { $res = $req.GetResponse() }
  catch {
    $ex = $_.Exception
    while ($ex -and -not ($ex -is [System.Net.WebException])) { $ex = $ex.InnerException }
    if ($ex -and $ex.Response) { $res = $ex.Response } else { throw }
  }
  $reader = New-Object IO.StreamReader($res.GetResponseStream(), [Text.Encoding]::UTF8)
  $text = $reader.ReadToEnd(); $reader.Close()
  $code = [int]$res.StatusCode; $res.Close()
  return @{ code = $code; text = $text }
}

# Send an answer back to the widget
function Send($Ctx, [int]$Code, [string]$Type, [byte[]]$Bytes) {
  $r = $Ctx.Response
  $r.StatusCode = $Code
  $r.ContentType = $Type
  $r.AddHeader('Access-Control-Allow-Origin', '*')
  $r.AddHeader('Access-Control-Allow-Headers', 'Content-Type')
  $r.AddHeader('Cache-Control', 'no-store')
  $r.ContentLength64 = $Bytes.Length
  if ($Bytes.Length) { $r.OutputStream.Write($Bytes, 0, $Bytes.Length) }
  $r.OutputStream.Close()
}
function SendText($Ctx, [int]$Code, [string]$Type, [string]$Text) {
  Send $Ctx $Code $Type ([Text.Encoding]::UTF8.GetBytes($Text))
}

# ---- Start listening ----
$listener = New-Object Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
try { $listener.Start() }
catch {
  Write-Host "Port $Port is busy. Sky Above may already be running." -ForegroundColor Yellow
  Start-Sleep -Seconds 4
  exit 1
}
$Host.UI.RawUI.WindowTitle = 'Sky Above helper (close to stop)'
Write-Host "Sky Above helper running at http://localhost:$Port/" -ForegroundColor Green
Write-Host "Leave this window open (minimized is fine). Close it to stop."

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $path = $ctx.Request.Url.AbsolutePath
    $q = $ctx.Request.QueryString

    if ($ctx.Request.HttpMethod -eq 'OPTIONS') {
      SendText $ctx 204 'text/plain' ''
    }
    elseif ($path -eq '/' -or $path -eq '/sky-above.html') {
      if (Test-Path $Html) { Send $ctx 200 'text/html; charset=utf-8' ([IO.File]::ReadAllBytes($Html)) }
      else { SendText $ctx 404 'text/plain' "sky-above.html not found next to this script ($Here)" }
    }
    elseif ($path -eq '/api/ping') {
      SendText $ctx 200 'application/json' '{"ok":true}'
    }
    elseif ($path -eq '/api/aircraft') {
      $src = [string]$q['src']; if (-not $Upstream.ContainsKey($src)) { $src = 'adsbfi' }
      $lat = [double]::Parse([string]$q['lat'], $Inv)
      $lon = [double]::Parse([string]$q['lon'], $Inv)
      $nm  = [Math]::Min(250, [Math]::Max(1, [int]$q['nm']))
      $url = [string]::Format($Inv, $Upstream[$src], $lat, $lon, $nm)
      $hit = $Cache[$url]
      if ($hit -and ((Get-Date) - $hit.t).TotalSeconds -lt $CacheSeconds) {
        SendText $ctx 200 'application/json' $hit.text
      } else {
        $r = Get-Remote $url
        if ($r.code -eq 200) { $Cache[$url] = @{ t = Get-Date; text = $r.text } }
        SendText $ctx $r.code 'application/json' $r.text
        Write-Host ("{0:HH:mm:ss}  {1}  {2}" -f (Get-Date), $src, $r.code)
      }
    }
    elseif ($path -eq '/api/routes' -and $ctx.Request.HttpMethod -eq 'POST') {
      $sr = New-Object IO.StreamReader($ctx.Request.InputStream, [Text.Encoding]::UTF8)
      $body = $sr.ReadToEnd(); $sr.Close()
      # 1) try adsb.lol's route service
      $text = ''
      try { $r = Get-Remote $RouteUrl 'POST' $body; if ($r.code -lt 300) { $text = $r.text } } catch {}
      # 2) empty? fall back to hexdb.io, one callsign at a time (remembered for 6 h)
      if (-not $text -or $text.Trim() -notlike '[[]*') {
        $out = @()
        foreach ($p in @((ConvertFrom-Json $body).planes | Select-Object -First 6)) {
          $cs = ([string]$p.callsign).Trim().ToUpper()
          if (-not $cs) { continue }
          $hit = $RouteCache[$cs]
          if (-not $hit -or ((Get-Date) - $hit.t).TotalHours -gt 6) {
            $route = ''
            try { $h = Get-Remote ('https://hexdb.io/api/v1/route/icao/' + [Uri]::EscapeDataString($cs)); if ($h.code -eq 200) { $route = [string](ConvertFrom-Json $h.text).route } } catch {}
            $hit = @{ t = Get-Date; route = $route }; $RouteCache[$cs] = $hit
          }
          if ($hit.route) { $out += [pscustomobject]@{ callsign = $cs; _airport_codes_iata = $hit.route; plausible = 1 } }
        }
        $text = ConvertTo-Json -InputObject @($out) -Compress
      }
      SendText $ctx 200 'application/json' $text
    }
    else {
      SendText $ctx 404 'text/plain' 'Not found'
    }
  }
  catch {
    $msg = ($_.Exception.Message -replace '[\\"\r\n]', ' ')
    Write-Host "Error: $msg" -ForegroundColor Red
    try { SendText $ctx 502 'application/json' ('{"error":"' + $msg + '"}') } catch {}
  }
}
