# Gera os lembretes de água pro calendário do celular: um arquivo por combinação de começo, fim e intervalo.
# python3 agua/monta.py AAAAMMDD   (a data é o primeiro dia dos avisos)
import os, sys
dia = sys.argv[1] if len(sys.argv) > 1 else '20261227'; pasta = os.path.dirname(os.path.abspath(__file__)); n = t = 0
for f in os.listdir(pasta):
    if f.endswith('.ics'): os.remove(f'{pasta}/{f}')
for de in range(6, 11):
    for ate in range(19, 24):
        for cada in (60, 90, 120, 180):
            L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Janta//Agua//PT', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Beber água']
            for m in range(de * 60, ate * 60 + 1, cada):
                h = f'{m // 60:02d}{m % 60:02d}'; f = f'{(m + 5) // 60:02d}{(m + 5) % 60:02d}'
                L += ['BEGIN:VEVENT', f'UID:agua-{h}@janta', f'DTSTAMP:{dia}T000000Z', f'DTSTART:{dia}T{h}00', f'DTEND:{dia}T{f}00', 'RRULE:FREQ=DAILY', 'SUMMARY:💧 Beber água',
                      'DESCRIPTION:Um copo agora. Pra anotar, abra o Janta.', 'URL:https://oveelhafps-bit.github.io/janta/?agua', 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Beber água', 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT']
            s = '\r\n'.join(L + ['END:VCALENDAR', '']).encode(); assert all(len(x.encode()) <= 75 for x in L), max(L, key=len); open(f'{pasta}/{de}-{ate}-{cada}.ics', 'wb').write(s); n += 1; t += len(s)
print(n, 'arquivos,', t // 1024, 'KB')
