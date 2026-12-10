#!/bin/zsh
# check.sh – measures the design rules on a rendered HTML page (headless Chrome, 1440 and 390 px).
# Usage: zsh checker/check.sh [--only "<selector|pattern ids>"] <path/to/page.html>   (older German names --nur, --schnell, --breiten, --modi, MODUS still work)
#   --only "t8 t29" or "#pricing,#faq" or a CSS selector: check only these sections (isolated, fast; page-wide rules off).
#   Fast layout mode (no motion rules): zsh checker/check.sh --fast [--widths 1440,390] [--modes light,dark] page1.html [page2.html …]
#   MODE=dark|light checks the page in that mode; run both before you call a page done.
#   CHROME=<path> overrides the Chrome binary. Optional: PRUEF_JSON=<file> writes the raw findings; PRUEF_BEWEGUNG=0 skips the reduced-motion run.
# Exit 0 = no findings, 1 = findings, 2 = measurement error. --help shows this header.
emulate -L zsh
setopt no_unset pipe_fail
zmodload zsh/datetime
HIER="${0:A:h}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
LOCKS="${CHECKER_LOCKS:-${TMPDIR:-/tmp}/checker-chrome-locks}"
EXTERN=""

NUR="${PRUEF_NUR:-}"
SCHNELL=""; BREITEN=""; MODI=""; STRESS=""; TEIL="${PRUEF_TEIL:-1}"; KMODUS="${MODUS:-}"; STRESSCSS=""
while [ $# -gt 0 ]; do
  case "$1" in
    -h|--help) sed -n '2,/^emulate/p' "${0:A}" | sed '$d; s/^# \{0,1\}//'; exit 0 ;;
    --schnell|--fast) SCHNELL=1; shift ;;
    --widths) [ $# -ge 2 ] || { print -u2 "--widths needs a value (e.g. 1440,390)"; exit 2; }; BREITEN="$2"; shift 2 ;;
    --widths=*) BREITEN="${1#--widths=}"; shift ;;
    --modes) [ $# -ge 2 ] || { print -u2 "--modes needs a value (e.g. light,dark)"; exit 2; }; MODI="$2"; shift 2 ;;
    --modes=*) MODI="${1#--modes=}"; shift ;;
    --only) [ $# -ge 2 ] || { print -u2 "--only needs a value"; exit 2; }; NUR="$2"; shift 2 ;;
    --only=*) NUR="${1#--only=}"; shift ;;
    --breiten) [ $# -ge 2 ] || { print -u2 "--breiten needs a value (e.g. 1440,390)"; exit 2; }; BREITEN="$2"; shift 2 ;;
    --breiten=*) BREITEN="${1#--breiten=}"; shift ;;
    --modi) [ $# -ge 2 ] || { print -u2 "--modi needs a value (e.g. light,dark)"; exit 2; }; MODI="$2"; shift 2 ;;
    --modi=*) MODI="${1#--modi=}"; shift ;;
    --stress) STRESS=1; shift ;;
    --nur) [ $# -ge 2 ] || { print -u2 "--nur needs a value"; exit 2; }; NUR="$2"; shift 2 ;;
    --nur=*) NUR="${1#--nur=}"; shift ;;
    *) break ;;
  esac
done
MODI=${MODI//light/hell}; MODI=${MODI//dark/dunkel}
[ -n "${MODE:-}" ] && [ -z "${MODUS:-}" ] && MODUS="$MODE"
[ "${MODUS:-}" = light ] && MODUS=hell; [ "${MODUS:-}" = dark ] && MODUS=dunkel
typeset -A _EN=(RULES REGELN COPY KOPIE COPY_INDEX KOPIE_INDEX MOTION BEWEGUNG WEIGHT GEWICHT ONLY NUR FAST SCHNELL PART TEIL SOURCE QUELLE TIME ZEIT)
for _v in ${(k)parameters[(I)CHECK_*]}; do _n="${_v#CHECK_}"; _n="${_EN[$_n]:-$_n}"; [ -z "${(P)${:-PRUEF_$_n}}" ] && export "PRUEF_$_n=${(P)_v}"; done
[ $# -ge 1 ] || { print -u2 "Usage: zsh checker/check.sh [--only \"<selector|pattern ids>\"] <page.html>   (--help for all options)"; exit 2; }
nur_norm() { NRAW="$1" NSEITE="$2" perl -e '
  my $s = $ENV{NRAW}; $s =~ s/^\s+|\s+$//g; my @t = grep { length } split /[\s,]+/, $s;
  my $h = ""; if (open(my $f, "<", $ENV{NSEITE})) { local $/; $h = <$f>; close $f; }
  my $ok = sub { my $x = shift; return 1 if $x =~ /^(?:t\d+|[#.][\w-]+(?:[.#][\w-]+)*|\[[^\]\s]+\]|\@probe)$/i; return ($x =~ /^[a-z][\w-]*$/i && $h =~ /\bid="\Q$x\E"/) ? 1 : 0; };
  if (@t && !grep { !$ok->($_) } @t) { print join(",", map { /^t(\d+)$/i ? "[data-muster=\"t$1\"]" : /^\@probe$/i ? "[data-pruef-probe]" : /^[a-z][\w-]*$/i ? "#$_" : $_ } @t) } else { print $s }'; }
SKV=""
if false; then
  :
fi
SEITE="${1:A}"
[ -f "$SEITE" ] || { print -u2 "File not found: $SEITE"; exit 2; }
[ -z "$SCHNELL" ] && [ -n "$NUR" ] && NUR=$(nur_norm "$NUR" "$SEITE")
[ -x "$CHROME" ] || { print -u2 "Chrome not found: $CHROME (set CHROME=/path/to/chrome)"; exit 2; }
[ -n "${MODUS:-}" ] && print -r -- "Mode: $([ "$MODUS" = dunkel ] && print dark || print light) (html[data-modus=\"$MODUS\"])"

T=$(mktemp -d "${TMPDIR:-/tmp}/checker.XXXXXX")
L=""
trap 'rm -rf "$T"; [ -n "$L" ] && rmdir "$L" 2>/dev/null' EXIT INT TERM

QUELLE="$HIER/../checker/rules.json"; [ -f "$QUELLE" ] || QUELLE="$HIER/rules.json"
cp "$QUELLE" "$T/r1.json" 2>/dev/null || print '{}' > "$T/r1.json"
R2="${PRUEF_REGELN:-$EXTERN}"
if [ -f "$R2" ]; then cp "$R2" "$T/r2.json"; else print '{}' > "$T/r2.json"; fi
cat "$HIER/measure.part-1.js" "$HIER/measure.part-2.js" > "$T/measure.js"   # the engine ships in parts (file size limit); joined = measure.js
cp "$HIER/report.js" "$HIER/signature.js" "$T/"
[ -f "$HIER/textfit.js" ] && cp "$HIER/textfit.js" "$T/"
[ -f "$HIER/part.js" ] && cp "$HIER/part.js" "$T/"
if [ -f "$HIER/copy-index.json" ]; then { print -n 'window.__PRUEF_KOPIE_INDEX='; perl -pe 's{</}{<\\/}g' "$HIER/copy-index.json"; print ';'; } > "$T/kopie-index.js"; else print '' > "$T/kopie-index.js"; fi

QINJ=""
if [ -n "${PRUEF_QUELLE:-}" ]; then
  mkdir -p "$T/pal"
  for f in "$HIER/../rules/tokens.css" "${PRUEF_QUELLE:A}"; do
    [ -f "$f" ] || { print -u2 "PRUEF_QUELLE: file not found: $f"; exit 2; }
    perl -pe 's/:root\b/[data-pruef-palette]/g' "$f" > "$T/pal/${f:t}"
    QINJ="$QINJ<link rel=\"stylesheet\" href=\"file://$T/pal/${f:t}\">"
  done
  QINJ="$QINJ<script>window.__PRUEF_QUELLE=1;</script>"
fi
seite_kopie() {
SEITE="$1" ZIEL="$2" T="$T" QINJ="$QINJ" NUR="$NUR" SCHNELL="$SCHNELL" MODUS="$KMODUS" TEIL="$TEIL" STRESSCSS="$STRESSCSS" perl -0777 -e '
  use strict;
  sub url { my $p = shift; $p =~ s/([^A-Za-z0-9\/._~-])/sprintf("%%%02X", ord($1))/ge; return "file://".$p; }
  local $/; open(my $f, "<", $ENV{SEITE}) or die; my $h = <$f>; close $f;
  open($f, "<", "$ENV{T}/r1.json"); my $r1 = <$f>; close $f;
  open($f, "<", "$ENV{T}/r2.json"); my $r2 = <$f>; close $f;
  (my $dir = $ENV{SEITE}) =~ s/[^\/]*$//;
  my %gw; my $gsum = (-s $ENV{SEITE}) || 0;
  my $lok; $lok = sub { my ($ref, $basis) = @_; return "" if !defined $ref || $ref =~ m{^(?:[a-z][a-z0-9+.-]*:|//|#)}i;
    (my $p = $ref) =~ s/[?#].*$//; return "" if $p eq "" || $p =~ /\.html?$/i || exists $gw{$ref}; $p =~ s/%([0-9A-Fa-f]{2})/chr(hex($1))/ge;
    my $abs = $p =~ m{^/} ? $p : $basis.$p; return "" unless -f $abs; $gw{$ref} = -s $abs; $gsum += $gw{$ref};
    if ($abs =~ /\.css$/i && open(my $c, "<", $abs)) { local $/; my $css = <$c>; close $c; (my $cd = $abs) =~ s/[^\/]*$//; my @u = $css =~ /url\(\s*["\x27]?([^"\x27\)]+)/gi; $lok->($_, $cd) for @u; }
    return $abs; };
  for my $tg ($h =~ /<(?:img|script|source|video|audio|link|iframe|embed)\b[^>]*>/gi) {
    next if $tg =~ /^<link/i && $tg !~ /\brel\s*=\s*["\x27]?[^"\x27>]*\b(?:stylesheet|preload|modulepreload|icon)\b/i;
    for my $att (qw(src href poster)) { $lok->(defined $1 ? $1 : $2, $dir) if $tg =~ /\s$att\s*=\s*(?:"([^"]*)"|\x27([^\x27]*)\x27)/i; }
    if ($tg =~ /\ssrcset\s*=\s*(?:"([^"]*)"|\x27([^\x27]*)\x27)/i) { my $ss = defined $1 ? $1 : $2; my ($erst) = $ss =~ /^\s*(\S+)/; $lok->($erst, $dir); } }
  my $gjs = "{\"summe\":$gsum,\"dateien\":{" . join(",", map { (my $k = $_) =~ s/([\\"])/\\$1/g; $k =~ s/</\\u003c/g; "\"$k\":$gw{$_}" } sort keys %gw) . "}}";
  my $inj = "<base href=\"".url($dir)."\">"
    ."<style id=\"pruef-css\">*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important;animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important;scroll-behavior:auto!important;caret-color:transparent!important}</style>"
    ."<script>window.__PRUEF_REGELN=".$r1.";window.__PRUEF_REGELN2=".$r2.";window.__PRUEF_DEBUG=".($ENV{PRUEF_DEBUG}?1:0).";window.__PRUEF_GEWICHT=".$gjs.";</script>"
    .($ENV{STRESSCSS} ? "<script>(function(){var R=window.__PRUEF_REGELN2=window.__PRUEF_REGELN2||{};R.regeln_aus=((window.__PRUEF_REGELN||{}).regeln_aus||[]).concat(R.regeln_aus||[],[\"T1\",\"T2\",\"A1\",\"A2\"]);})();</script>" : "")
    .($ENV{QINJ} || "")
    .($ENV{SCHNELL} ? "<script>window.__PRUEF_SCHNELL=1;</script>" : "")
    .($ENV{NUR} ne "" && $ENV{TEIL} ? "<script>window.__PRUEF_TEIL=1;".($ENV{NUR} =~ /data-pruef-probe/ ? "window.__PRUEF_PROBE=1;" : "")."</script>" : "")
    .($ENV{NUR} ne "" ? do { (my $n = $ENV{NUR}) =~ s/([\\"])/\\$1/g; $n =~ s/</\\u003c/g; "<script>window.__PRUEF_NUR=\"$n\";</script>" } : "")
    .($ENV{PRUEF_KOPIE} ? "<script>window.__PRUEF_KOPIE=\"".($ENV{PRUEF_KOPIE} =~ s/[^a-z]//gr)."\";</script>" : "")
    ."<script src=\"".url("$ENV{T}/kopie-index.js")."\"></script><script src=\"".url("$ENV{T}/signature.js")."\"></script>"
    .(-f "$ENV{T}/textfit.js" ? "<script src=\"".url("$ENV{T}/textfit.js")."\"></script>" : "")
    ."<script src=\"".url("$ENV{T}/measure.js")."\"></script>";
  if ($h !~ /<html[\s>]/i) {
    $h = "<!doctype html><html lang=\"de\" data-grundlagen=\"aus\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">$inj</head><body>$h</body></html>";
  } elsif ($h =~ /<head[^>]*>/i) { $h =~ s/(<head[^>]*>)/$1$inj/i; }
  else { $h =~ s/(<html[^>]*>)/$1<head>$inj<\/head>/i; }
  if ($ENV{STRESSCSS}) { my $l = "<link rel=\"stylesheet\" data-pruef-stress href=\"".url($ENV{STRESSCSS})."\">"; $h =~ s/<\/head>/$l<\/head>/i or $h =~ s/(<body\b)/$l$1/i; }
  if ($ENV{NUR} ne "" && $ENV{TEIL} && -f "$ENV{T}/part.js") { my $t = "<script src=\"".url("$ENV{T}/part.js")."\"></script>"; $h =~ s/(<\/body>(?![\s\S]*<\/body>))/$t$1/i or $h .= $t; }
  if (($ENV{MODUS} // "") =~ /^(hell|dunkel)$/) { my $m = $1; $h =~ s/(<html\b[^>]*?)\s+data-modus="[^"]*"/$1/i; $h =~ s/<html\b/<html data-modus="$m"/i; }
  open($f, ">", "$ENV{T}/$ENV{ZIEL}"); print $f $h; close $f;
' || { print -u2 "Page copy failed: $1"; exit 2; }
}

if [ -n "$SCHNELL" ]; then
  BR="${BREITEN:-1440}"; BR="${BR// /,}"; i=0; LISTE=(); NUR_ROH="$NUR"; MODUS0="${MODUS:-}"; TEILZEILE=""; STRESSZEILE=""
  while [ $# -gt 0 ]; do
    case "$1" in
      --nur) NUR_ROH="${2:-}"; shift 2; continue ;;
      --nur=*) NUR_ROH="${1#--nur=}"; shift; continue ;;
      --only) NUR_ROH="${2:-}"; shift 2; continue ;;
      --only=*) NUR_ROH="${1#--only=}"; shift; continue ;;
      --stress) STRESS=1; shift; continue ;;
      --ohne-stress|--no-stress) STRESS=""; shift; continue ;;
    esac
    q="$1"; shift
    [ -f "$q" ] || { print -u2 "File not found: $q"; exit 2; }
    NUR=""; [ -n "$NUR_ROH" ] && NUR=$(nur_norm "$NUR_ROH" "${q:A}")
    STRESSCSS=""; if [ -n "$STRESS" ]; then STRESSCSS="$T/stress$i.css"; python3 "$HIER/stress.py" "${q:A}" > "$STRESSCSS" || { print -u2 "stress.py fehlgeschlagen: $q"; exit 2; }; fi
    [ -n "$NUR" ] && [ "$TEIL" != "0" ] && TEILZEILE=1
    [ -n "$STRESSCSS" ] && STRESSZEILE=1
    for m in ${(s:,:)${MODI:-${MODUS0:--}}}; do
    KMODUS="$m"; [ "$m" = "-" ] && KMODUS=""
    i=$((i+1)); seite_kopie "${q:A}" "seite$i.html"
    { print '<!doctype html><html><head><meta charset="utf-8"></head>'
      print "<body style=\"margin:0\" data-breiten=\"$BR\" data-timeout=\"25000\">"
      for b in ${(s:,:)BR}; do print "<iframe src=\"seite$i.html\" width=\"$b\" height=\"$([ $b -lt 768 ] && print 844 || print 900)\" style=\"border:0;display:block\"></iframe>"; done
      print '<pre id="pruef-out"></pre><script src="report.js"></script></body></html>'; } > "$T/huelle$i.html"
    LISTE+=("$T/huelle$i.html" "$q${KMODUS:+ · $KMODUS}${STRESSCSS:+ · stress}${NUR_ROH:+ · only $NUR_ROH} · $BR")
    done
  done
  [ -n "$STRESSZEILE" ] && print -r -- "Stress run: type roles and weight per role (T1, T2) and spacing scale and proximity (A1, A2) are off – the stress brand moves type (×1.15) and spacing (×1.30) off the scale on purpose. Checked are rendering faults: clipping, collision, overflow, axes, equality (A7, A11, A12, L1, TB1, X1, G1 …)."
  [ -n "$TEILZEILE" ] && print -r -- "Partial mode: isolated check page per area (neighbours hidden). Off: KO1, GV1, H1, A1r (gap rhythm), A2 between sections/page-wide, quotas – the final full run checks those. The header, announcement bar and dock are hidden too: check changes to them with --nur \".k-header, .m-announce, .k-dock\" or in a full run."
  while (( $(LC_ALL=C sysctl -n vm.loadavg | awk '{print int($2)}') >= 10 )); do print -u2 "Load high, waiting 10 s"; sleep 10; done
  mkdir -p "$LOCKS" 2>/dev/null; n=0
  while [ -z "$L" ]; do
    for k in 1 2 3; do if mkdir "$LOCKS/chrome.slot$k" 2>/dev/null; then L="$LOCKS/chrome.slot$k"; break; fi; done
    [ -z "$L" ] && { sleep 2; n=$((n+1)); [ $n -gt 300 ] && rmdir "$LOCKS"/chrome.slot* 2>/dev/null; }
  done
  START=$EPOCHREALTIME
  PORT=$(( 9600 + RANDOM % 150 ))
  nice -n 15 "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
    --disable-extensions --allow-file-access-from-files --mute-audio --user-data-dir="$T/profil-schnell" \
    --remote-debugging-port=$PORT --window-size=1460,1800 about:blank >/dev/null 2>&1 &
  CPID=$!
  trap 'kill $CPID 2>/dev/null; rm -rf "$T"; [ -n "$L" ] && rmdir "$L" 2>/dev/null' EXIT INT TERM
  nice -n 15 node "$HIER/fast.mjs" "$PORT" "$START" "${PRUEF_JSON:-}" "${LISTE[@]}"
  RC=$?
  kill $CPID 2>/dev/null; wait $CPID 2>/dev/null
  rmdir "$L" 2>/dev/null; L=""
  exit $RC
fi
seite_kopie "$SEITE" seite.html

cat > "$T/huelle-red.html" <<EOF
<!doctype html><html><head><meta charset="utf-8"></head>
<body style="margin:0" data-breiten="reduziert" data-timeout="12000">
<iframe src="seite.html#reduziert" width="1440" height="900" style="border:0;display:block"></iframe>
<pre id="pruef-out"></pre>
<script src="report.js"></script>
</body></html>
EOF

mkdir -p "$LOCKS" 2>/dev/null
n=0
while [ -z "$L" ]; do
  for i in 1 2 3; do if mkdir "$LOCKS/chrome.slot$i" 2>/dev/null; then L="$LOCKS/chrome.slot$i"; break; fi; done
  [ -z "$L" ] && { sleep 2; n=$((n+1)); [ $n -gt 300 ] && rmdir "$LOCKS"/chrome.slot* 2>/dev/null; }
done

START=$EPOCHREALTIME
chrome_lauf() {
  local huelle="$1" aus="$2" t0=$EPOCHREALTIME; shift 2
  nice -n 15 "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
    --disable-extensions --allow-file-access-from-files --user-data-dir="$T/profil-$aus" "$@" \
    --window-size=1460,1800 --virtual-time-budget=15000 --dump-dom "file://$T/$huelle" > "$T/$aus" 2>/dev/null &
  local CPID=$! w=0
  while kill -0 $CPID 2>/dev/null; do sleep 0.5; w=$((w+1)); [ $w -gt 180 ] && { kill $CPID 2>/dev/null; break; }; done
  wait $CPID 2>/dev/null
  [ -n "${PRUEF_ZEIT:-}" ] && printf 'Zeit %s: %.1f s (Messung %s)\n' "$huelle" $(( EPOCHREALTIME - t0 )) "$(perl -ne 'print $1 if /data-ms="([^"]*)"/' "$T/$aus")" >&2
}
print -r -- '' > "$T/extra.js"
if [ "${PRUEF_BEWEGUNG:-1}" != "0" ] && [ -z "$NUR" ]; then
  chrome_lauf huelle-red.html dom-red.html --force-prefers-reduced-motion
  ROH=$(perl -ne 'print $1 if /data-roh="([^"]*)"/' "$T/dom-red.html")
  if [ -n "$ROH" ]; then
    print -r -- "$ROH" | base64 -d | perl -0777 -pe 's{</}{<\\/}g; $_ = "window.__PRUEF_EXTRA={\"reduziert\":$_};"' > "$T/extra.js"
  else
    print -r -- 'window.__PRUEF_EXTRA={"reduziert":{"pruef":1,"modus":"reduziert","fehler":"reduced-motion run returned nothing (M4 not measured)"}};' > "$T/extra.js"
  fi
fi
cat > "$T/huelle.html" <<EOF
<!doctype html><html><head><meta charset="utf-8"><script src="extra.js"></script></head>
<body style="margin:0" data-breiten="1440,390" data-timeout="13000">
<iframe src="seite.html" width="1440" height="900" style="border:0;display:block"></iframe>
<iframe src="seite.html" width="390" height="844" style="border:0;display:block"></iframe>
<pre id="pruef-out"></pre>
<script src="report.js"></script>
</body></html>
EOF
chrome_lauf huelle.html dom.html
if [ -n "$NUR" ] && [ "${PRUEF_BEWEGUNG:-1}" != "0" ] && grep -q 'data-bewegt="1"' "$T/dom.html"; then
  chrome_lauf huelle-red.html dom-red.html --force-prefers-reduced-motion
  ROH=$(perl -ne 'print $1 if /data-roh="([^"]*)"/' "$T/dom-red.html")
  ALLE=$(perl -ne 'print $1 if /data-roh-alle="([^"]*)"/' "$T/dom.html")
  if [ -n "$ALLE" ]; then
    { print -n 'window.__PRUEF_EXTRA='; print -r -- "$ALLE" | base64 -d | perl -0777 -pe 's{</}{<\\/}g; s/\}\s*$//'
      if [ -n "$ROH" ]; then print -n ',"reduziert":'; print -r -- "$ROH" | base64 -d | perl -0777 -pe 's{</}{<\\/}g'
      else print -n ',"reduziert":{"pruef":1,"modus":"reduziert","fehler":"reduced-motion run returned nothing (M4 not measured)"}'; fi
      print '};'; } > "$T/extra.js"
    cat > "$T/huelle-merge.html" <<EOF
<!doctype html><html><head><meta charset="utf-8"><script src="extra.js"></script></head>
<body style="margin:0" data-breiten="" data-timeout="20"><pre id="pruef-out"></pre><script src="report.js"></script></body></html>
EOF
    chrome_lauf huelle-merge.html dom.html
  fi
fi
rmdir "$L" 2>/dev/null; L=""
DAUER=$(( EPOCHREALTIME - START ))

B64=$(perl -ne 'print $1 if /data-b64="([^"]*)"/' "$T/dom.html")
if [ -z "$B64" ]; then print "ERROR: no measurement received (page does not load or Chrome time limit)"; exit 2; fi
print -r -- "$B64" | base64 -d
print
printf 'Check time %.1f s\n' $DAUER
if [ -n "${PRUEF_JSON:-}" ]; then perl -ne 'print $1 if /data-json="([^"]*)"/' "$T/dom.html" | base64 -d > "$PRUEF_JSON"; fi
N=$(perl -ne 'print $1 if /data-n="(\d+)"/' "$T/dom.html")
F=$(perl -ne 'print $1 if /data-fehler="(\d+)"/' "$T/dom.html")
[ "${F:-0}" != "0" ] && exit 2
[ "${N:-1}" = "0" ] && exit 0
exit 1
