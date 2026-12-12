class_name Data
extends RefCounted

# Clubs, kits, formations, packs and Arabic copy.

const FORMATIONS := {
	"4-3-3": {
		"pos": [
			Vector3(0.035, 0.0, 0.0),
			Vector3(0.20, 0.0, -0.60), Vector3(0.13, 0.0, -0.20), Vector3(0.13, 0.0, 0.20), Vector3(0.20, 0.0, 0.60),
			Vector3(0.40, 0.0, -0.30), Vector3(0.34, 0.0, 0.0), Vector3(0.40, 0.0, 0.30),
			Vector3(0.70, 0.0, -0.64), Vector3(0.78, 0.0, 0.0), Vector3(0.70, 0.0, 0.64),
		],
		"roles": ["GK", "LB", "CB", "CB", "RB", "CM", "DM", "CM", "LW", "ST", "RW"],
	},
	"4-2-3-1": {
		"pos": [
			Vector3(0.035, 0.0, 0.0),
			Vector3(0.20, 0.0, -0.60), Vector3(0.13, 0.0, -0.20), Vector3(0.13, 0.0, 0.20), Vector3(0.20, 0.0, 0.60),
			Vector3(0.34, 0.0, -0.18), Vector3(0.34, 0.0, 0.18),
			Vector3(0.58, 0.0, -0.52), Vector3(0.60, 0.0, 0.0), Vector3(0.58, 0.0, 0.52),
			Vector3(0.80, 0.0, 0.0),
		],
		"roles": ["GK", "LB", "CB", "CB", "RB", "DM", "DM", "LW", "AM", "RW", "ST"],
	},
	"4-4-2": {
		"pos": [
			Vector3(0.035, 0.0, 0.0),
			Vector3(0.20, 0.0, -0.60), Vector3(0.13, 0.0, -0.20), Vector3(0.13, 0.0, 0.20), Vector3(0.20, 0.0, 0.60),
			Vector3(0.46, 0.0, -0.58), Vector3(0.42, 0.0, -0.18), Vector3(0.42, 0.0, 0.18), Vector3(0.46, 0.0, 0.58),
			Vector3(0.74, 0.0, -0.16), Vector3(0.74, 0.0, 0.16),
		],
		"roles": ["GK", "LB", "CB", "CB", "RB", "LM", "CM", "CM", "RM", "ST", "ST"],
	},
	"3-5-2": {
		"pos": [
			Vector3(0.035, 0.0, 0.0),
			Vector3(0.14, 0.0, -0.34), Vector3(0.12, 0.0, 0.0), Vector3(0.14, 0.0, 0.34),
			Vector3(0.40, 0.0, -0.66), Vector3(0.38, 0.0, -0.24), Vector3(0.34, 0.0, 0.0), Vector3(0.38, 0.0, 0.24), Vector3(0.40, 0.0, 0.66),
			Vector3(0.74, 0.0, -0.16), Vector3(0.74, 0.0, 0.16),
		],
		"roles": ["GK", "CB", "CB", "CB", "LM", "CM", "DM", "CM", "RM", "ST", "ST"],
	},
	"5-3-2": {
		"pos": [
			Vector3(0.035, 0.0, 0.0),
			Vector3(0.18, 0.0, -0.66), Vector3(0.12, 0.0, -0.34), Vector3(0.10, 0.0, 0.0), Vector3(0.12, 0.0, 0.34), Vector3(0.18, 0.0, 0.66),
			Vector3(0.42, 0.0, -0.30), Vector3(0.38, 0.0, 0.0), Vector3(0.42, 0.0, 0.30),
			Vector3(0.74, 0.0, -0.16), Vector3(0.74, 0.0, 0.16),
		],
		"roles": ["GK", "LB", "CB", "CB", "CB", "RB", "CM", "DM", "CM", "ST", "ST"],
	},
}

const CLUBS := [
	{"id": "zv", "name": "ZV United", "short": "ZV", "rating": 86,
	 "shirt": Color(0.07, 0.11, 0.28), "shirt2": Color(0.96, 0.78, 0.28), "pattern": "band",
	 "shorts": Color(0.07, 0.11, 0.28), "socks": Color(0.07, 0.11, 0.28), "trim": Color(0.96, 0.78, 0.28)},
	{"id": "liv", "name": "Liverpool", "short": "LIV", "rating": 85,
	 "shirt": Color(0.78, 0.06, 0.16), "shirt2": Color(0.78, 0.06, 0.16), "pattern": "plain",
	 "shorts": Color(0.78, 0.06, 0.16), "socks": Color(0.78, 0.06, 0.16), "trim": Color(0.96, 0.85, 0.45)},
	{"id": "bar", "name": "Barcelona", "short": "BAR", "rating": 85,
	 "shirt": Color(0.10, 0.24, 0.52), "shirt2": Color(0.62, 0.05, 0.20), "pattern": "stripes",
	 "shorts": Color(0.10, 0.24, 0.52), "socks": Color(0.10, 0.24, 0.52), "trim": Color(0.95, 0.80, 0.25)},
	{"id": "rma", "name": "Real Madrid", "short": "RMA", "rating": 86,
	 "shirt": Color(0.94, 0.95, 0.97), "shirt2": Color(0.94, 0.95, 0.97), "pattern": "plain",
	 "shorts": Color(0.94, 0.95, 0.97), "socks": Color(0.94, 0.95, 0.97), "trim": Color(0.80, 0.65, 0.20)},
	{"id": "mci", "name": "Man City", "short": "MCI", "rating": 85,
	 "shirt": Color(0.42, 0.68, 0.87), "shirt2": Color(0.42, 0.68, 0.87), "pattern": "plain",
	 "shorts": Color(0.95, 0.96, 0.98), "socks": Color(0.42, 0.68, 0.87), "trim": Color(0.08, 0.12, 0.25)},
	{"id": "ars", "name": "Arsenal", "short": "ARS", "rating": 84,
	 "shirt": Color(0.84, 0.07, 0.10), "shirt2": Color(0.95, 0.96, 0.98), "pattern": "sleeves",
	 "shorts": Color(0.95, 0.96, 0.98), "socks": Color(0.84, 0.07, 0.10), "trim": Color(0.95, 0.96, 0.98)},
	{"id": "bay", "name": "Bayern", "short": "BAY", "rating": 85,
	 "shirt": Color(0.83, 0.05, 0.14), "shirt2": Color(0.83, 0.05, 0.14), "pattern": "plain",
	 "shorts": Color(0.83, 0.05, 0.14), "socks": Color(0.83, 0.05, 0.14), "trim": Color(0.95, 0.96, 0.98)},
	{"id": "psg", "name": "Paris SG", "short": "PSG", "rating": 84,
	 "shirt": Color(0.04, 0.15, 0.34), "shirt2": Color(0.72, 0.08, 0.16), "pattern": "band",
	 "shorts": Color(0.04, 0.15, 0.34), "socks": Color(0.04, 0.15, 0.34), "trim": Color(0.95, 0.96, 0.98)},
	{"id": "ahl", "name": "Al Ahly", "short": "AHL", "rating": 82,
	 "shirt": Color(0.72, 0.05, 0.10), "shirt2": Color(0.72, 0.05, 0.10), "pattern": "plain",
	 "shorts": Color(0.95, 0.96, 0.98), "socks": Color(0.72, 0.05, 0.10), "trim": Color(0.95, 0.96, 0.98)},
	{"id": "zam", "name": "Zamalek", "short": "ZAM", "rating": 81,
	 "shirt": Color(0.95, 0.96, 0.98), "shirt2": Color(0.72, 0.05, 0.10), "pattern": "sash",
	 "shorts": Color(0.95, 0.96, 0.98), "socks": Color(0.95, 0.96, 0.98), "trim": Color(0.72, 0.05, 0.10)},
	{"id": "int", "name": "Inter", "short": "INT", "rating": 84,
	 "shirt": Color(0.02, 0.05, 0.12), "shirt2": Color(0.05, 0.35, 0.62), "pattern": "stripes",
	 "shorts": Color(0.02, 0.05, 0.12), "socks": Color(0.02, 0.05, 0.12), "trim": Color(0.95, 0.96, 0.98)},
	{"id": "acm", "name": "Milan", "short": "ACM", "rating": 83,
	 "shirt": Color(0.02, 0.05, 0.12), "shirt2": Color(0.72, 0.06, 0.10), "pattern": "stripes",
	 "shorts": Color(0.95, 0.96, 0.98), "socks": Color(0.02, 0.05, 0.12), "trim": Color(0.95, 0.96, 0.98)},
	{"id": "juv", "name": "Juventus", "short": "JUV", "rating": 83,
	 "shirt": Color(0.95, 0.96, 0.98), "shirt2": Color(0.05, 0.05, 0.07), "pattern": "stripes",
	 "shorts": Color(0.95, 0.96, 0.98), "socks": Color(0.05, 0.05, 0.07), "trim": Color(0.05, 0.05, 0.07)},
	{"id": "bvb", "name": "Dortmund", "short": "BVB", "rating": 83,
	 "shirt": Color(0.98, 0.85, 0.05), "shirt2": Color(0.98, 0.85, 0.05), "pattern": "plain",
	 "shorts": Color(0.05, 0.05, 0.07), "socks": Color(0.98, 0.85, 0.05), "trim": Color(0.05, 0.05, 0.07)},
]

const SURNAMES := [
	"HASSAN", "SALAH", "KAMAL", "FATHI", "OSMAN", "ZIDANE", "MANE", "SILVA", "COSTA", "ROCHA",
	"TAREK", "ADEL", "MORSI", "SHAWKY", "GAMAL", "LOPEZ", "MARIO", "KEITA", "DIOP", "SANE",
	"RAMOS", "TORRES", "VEGA", "ROJAS", "BRUNO", "PIRES", "MULLER", "KRUGER", "ROSSI", "NERO",
	"ABBAS", "NABIL", "HAFEZ", "SAMI", "OMAR", "YOUSSEF", "IBRAHIM", "MAHROUS", "SHERIF", "WAEL",
]

static func club(id: String) -> Dictionary:
	for c in CLUBS:
		if c["id"] == id:
			return c
	return CLUBS[0]

static func clubs_except(id: String) -> Array:
	var out: Array = []
	for c in CLUBS:
		if c["id"] != id:
			out.append(c)
	return out

# 11 players for a club, deterministic from its id.
static func squad(club_id: String) -> Array:
	var c := club(club_id)
	var rng := RandomNumberGenerator.new()
	rng.seed = hash(club_id)
	var roles: Array = (FORMATIONS["4-3-3"] as Dictionary)["roles"]
	var used := {}
	var out: Array = []
	for i in range(11):
		var nm := ""
		for tries in range(40):
			var cand: String = SURNAMES[rng.randi_range(0, SURNAMES.size() - 1)]
			if not used.has(cand):
				used[cand] = true
				nm = cand
				break
		if nm == "":
			nm = "PLAYER"
		var base: int = int(c["rating"])
		var r: int = clampi(base + rng.randi_range(-8, 6), 60, 94)
		if i == 0:
			r = clampi(base + rng.randi_range(-6, 2), 62, 92)
		out.append({
			"name": nm,
			"num": i + 1,
			"role": roles[i],
			"rating": r,
			"pace": clampi(r + rng.randi_range(-8, 8), 45, 99),
			"shoot": clampi(r + rng.randi_range(-10, 8), 40, 99),
			"pass": clampi(r + rng.randi_range(-8, 8), 45, 99),
			"def": clampi(r + rng.randi_range(-10, 8), 40, 99),
			"skill": clampi(r + rng.randi_range(-6, 10), 45, 99),
		})
	return out

# Kit texture: base, stripes, halves, sash, band, plus fabric grain and a chest badge.
static func kit_texture(c: Dictionary) -> ImageTexture:
	var key := "kit_" + String(c["id"])
	if Geo._meshes.has(key):
		return Geo._meshes[key]
	var w := 96
	var h := 96
	var img := Image.create(w, h, false, Image.FORMAT_RGB8)
	var base: Color = c["shirt"]
	var alt: Color = c["shirt2"]
	var pat: String = c["pattern"]
	var rng := RandomNumberGenerator.new()
	rng.seed = hash(String(c["id"]))
	for y in range(h):
		for x in range(w):
			var col := base
			var u := float(x) / float(w)
			var v := 1.0 - float(y) / float(h)
			match pat:
				"stripes":
					if int(u * 10.0) % 2 == 0:
						col = alt
				"halves":
					if u < 0.5:
						col = alt
				"sash":
					if absf((u - 0.5) - (v - 0.5) * 0.9) < 0.10:
						col = alt
				"band":
					if absf(u - 0.5) < 0.11:
						col = alt
			var n := rng.randf_range(-0.035, 0.035)
			col = Color(clampf(col.r + n, 0, 1), clampf(col.g + n, 0, 1), clampf(col.b + n, 0, 1))
			img.set_pixel(x, y, col)
	var badge: Color = c["trim"]
	for y in range(int(h * 0.40), int(h * 0.50)):
		for x in range(int(w * 0.19), int(w * 0.25)):
			img.set_pixel(x, y, badge)
	var tex := ImageTexture.create_from_image(img)
	Geo._meshes[key] = tex
	return tex

# Crest: small shield drawn into an image, used on the shirt and in the UI.
static func _stroke(img: Image, x0: int, y0: int, x1: int, y1: int, col: Color, th: int) -> void:
	var steps: int = max(absi(x1 - x0), absi(y1 - y0))
	if steps <= 0:
		steps = 1
	for i in range(steps + 1):
		var t := float(i) / float(steps)
		var x := int(round(lerpf(float(x0), float(x1), t)))
		var y := int(round(lerpf(float(y0), float(y1), t)))
		for dy in range(-th, th + 1):
			for dx in range(-th, th + 1):
				var px := x + dx
				var py := y + dy
				if px >= 0 and py >= 0 and px < img.get_width() and py < img.get_height():
					img.set_pixel(px, py, col)

# Crest: shield with a border and a ZV monogram, drawn in code.
static func crest_texture(c: Dictionary) -> ImageTexture:
	var key := "crest_" + String(c["id"])
	if Geo._meshes.has(key):
		return Geo._meshes[key]
	var s2 := 128
	var img := Image.create(s2, s2, false, Image.FORMAT_RGBA8)
	img.fill(Color(0, 0, 0, 0))
	var field: Color = c["shirt"]
	var accent: Color = c["trim"]
	var edge := Color(0.98, 0.99, 1.0)
	var cxp := 64.0
	for y in range(s2):
		var v := float(y) / float(s2)
		var half := 46.0 - 26.0 * maxf(0.0, v - 0.52) / 0.48
		if v > 0.99:
			continue
		for x in range(s2):
			var u := float(x) - cxp
			var inside := absf(u) <= half
			var border := absf(u) <= half and (absf(u) > half - 5.0 or y < 5 or y > s2 - 6)
			if not inside:
				continue
			var col := field
			if border:
				col = edge
			elif absf(u) < 5.0 and v > 0.12 and v < 0.20:
				col = accent
			img.set_pixel(x, y, col)
	# Z on top, V below
	var ink := accent
	if field.r + field.g + field.b < 0.6:
		ink = accent
	Data._stroke(img, 46, 34, 82, 34, ink, 3)
	Data._stroke(img, 82, 34, 46, 60, ink, 3)
	Data._stroke(img, 46, 60, 82, 60, ink, 3)
	Data._stroke(img, 44, 72, 62, 98, ink, 3)
	Data._stroke(img, 62, 98, 80, 72, ink, 3)
	var tex := ImageTexture.create_from_image(img)
	Geo._meshes[key] = tex
	return tex
