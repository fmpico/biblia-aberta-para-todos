"""Converte os arquivos USFM da ONBV em um JSON por livro para o site.

Uso: python3 -I usfm2json.py <pasta_usfm> <pasta_saida>

Formato de saída (data/<id>.json):
{"id":..., "name":..., "ch":[ {"v":[[num, texto, estilo], ...], "h":{"num":[titulo,...]}, "n":[[num, ref, nota], ...]} ]}
No texto: ⟨ ⟩ marcam "Senhor" (versaletes), ⟦i⟧ marca a nota i do capítulo, ¶ marca quebra de parágrafo dentro do versículo.
Estilo: "p" novo parágrafo, "q1"/"q2" poesia, "li" lista, "" continuação.
"""
import json, os, re, sys, unicodedata

ORDER = ("GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM "
         "EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL "
         "1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV").split()
NAMES = ("Gênesis|Êxodo|Levítico|Números|Deuteronômio|Josué|Juízes|Rute|1 Samuel|2 Samuel|1 Reis|2 Reis|1 Crônicas|"
         "2 Crônicas|Esdras|Neemias|Ester|Jó|Salmos|Provérbios|Eclesiastes|Cântico dos Cânticos|Isaías|Jeremias|"
         "Lamentações|Ezequiel|Daniel|Oseias|Joel|Amós|Obadias|Jonas|Miqueias|Naum|Habacuque|Sofonias|Ageu|"
         "Zacarias|Malaquias|Mateus|Marcos|Lucas|João|Atos|Romanos|1 Coríntios|2 Coríntios|Gálatas|Efésios|"
         "Filipenses|Colossenses|1 Tessalonicenses|2 Tessalonicenses|1 Timóteo|2 Timóteo|Tito|Filemom|Hebreus|"
         "Tiago|1 Pedro|2 Pedro|1 João|2 João|3 João|Judas|Apocalipse").split("|")


def slug(name):
    s = unicodedata.normalize("NFD", name)
    s = re.sub(r"[\u0300-\u036f]", "", s).lower()
    s = re.sub(r"[^a-z0-9]", "", s)
    return re.sub(r"^(\d)", r"\1-", s)


def inline(text, notes, verse):
    """Trata marcadores de linha: notas, Senhor, itálico, referências."""
    def fn(m):
        body = m.group(1)
        ref = re.search(r"\\fr\s+([^\\]*)", body)
        txt = re.sub(r"\\fr\s+[^\\]*", "", body)
        txt = re.sub(r"\\(ft|xt|fq|fqa|fk)\*?\s?", "", txt)
        txt = re.sub(r"\\[a-z0-9]+\*?\s?", "", txt).strip()
        notes.append([verse, (ref.group(1).strip() if ref else ""), re.sub(r"\s+", " ", txt)])
        return "⟦%d⟧" % (len(notes) - 1)
    text = re.sub(r"\\f\s+\+\s*(.*?)\\f\*", fn, text)
    text = text.replace("\\nd*", "⟩").replace("\\nd ", "⟨")
    text = re.sub(r"\\(it|bd|em|xt|w)\*?\s?", "", text)
    text = re.sub(r"\\[a-z0-9]+\*?\s?", "", text)
    return re.sub(r"[ \t]+", " ", text)


def parse(path):
    lines = open(path, encoding="utf-8-sig").read().split("\n")
    chapters, ch, verse, style = [], None, None, "p"
    pending_heads = []
    for raw in lines:
        line = raw.strip()
        if not line:
            continue
        m = re.match(r"\\(\w+)\s?(.*)$", line)
        if not m:
            if ch is not None and verse is not None:
                ch["v"][-1][1] += " " + inline(line, ch["n"], verse[0])
            continue
        tag, rest = m.group(1), m.group(2)
        if tag in ("id", "h", "toc1", "toc2", "toc3", "mt1", "mt", "ide", "rem"):
            continue
        if tag == "c":
            ch = {"v": [], "h": {}, "n": []}
            chapters.append(ch)
            verse, style, pending_heads = None, "p", []
            continue
        if ch is None:
            continue
        if tag in ("d", "s1", "s", "sp", "qa", "lh", "lf"):
            t = inline(rest, ch["n"], (verse[0] + 1) if verse else 1).strip()
            if t:
                pending_heads.append(t)
            if tag in ("lh", "lf"):
                style = "p"
            continue
        if tag in ("p", "m", "b", "q1", "q2", "q", "li1", "li2", "li"):
            st = {"p": "p", "m": "p", "b": "p", "q": "q1", "q1": "q1", "q2": "q2"}.get(tag, "li")
            if rest.startswith("\\v "):
                style = st
                tag, rest = "v", rest[3:]
            elif rest.strip() and verse is not None:
                ch["v"][-1][1] += "¶" + inline(rest, ch["n"], verse[0])
                continue
            else:
                style = st
                continue
        if tag == "v":
            mv = re.match(r"(\d+)\s*(.*)$", rest)
            num = int(mv.group(1))
            verse = [num]
            if pending_heads:
                ch["h"][str(num)] = pending_heads
                pending_heads = []
            ch["v"].append([num, inline(mv.group(2), ch["n"], num), style])
            style = ""
            continue
    for c in chapters:
        for v in c["v"]:
            v[1] = re.sub(r"\s+", " ", v[1]).replace(" ⟦", "⟦").strip().replace("¶ ", "¶").strip("¶ ")
    return chapters


def main(src, out):
    os.makedirs(out, exist_ok=True)
    files = {re.match(r"\d+-(\w+?)poronbv", f).group(1): f for f in os.listdir(src) if f.endswith(".usfm")}
    summary = []
    for code, name in zip(ORDER, NAMES):
        chs = parse(os.path.join(src, files[code]))
        bid = slug(name)
        with open(os.path.join(out, bid + ".json"), "w", encoding="utf-8") as fh:
            json.dump({"id": bid, "name": name, "ch": chs}, fh, ensure_ascii=False, separators=(",", ":"))
        summary.append((name, len(chs), sum(len(c["v"]) for c in chs), sum(len(c["n"]) for c in chs)))
    for s in summary:
        print("%-22s cap=%3d vers=%5d notas=%4d" % s)
    print("TOTAL versículos", sum(s[2] for s in summary), "notas", sum(s[3] for s in summary))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
