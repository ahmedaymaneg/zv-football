class_name UI
extends Control

signal start_match()
signal nav(id: String)

var coins := 25000
var rating := 86
var formation := "4-3-3"
var cur := "home"
var screens := {}
var coins_lbl: Label
var rating_lbl: Label
var overlay: Control
var ft_layer: Control
var squad_layer: Control
var sel_player := -1
var last_score_lbl: Label
var last_teams_lbl: Label
var last_hint_lbl: Label

func set_last_result(h: int, a: int, away: String, won: bool) -> void:
	if last_score_lbl == null:
		return
	last_score_lbl.text = Geo.L("%d - %d" % [h, a])
	last_teams_lbl.text = "ZV United ضد " + away
	last_hint_lbl.text = "كسبت المباراة" if won else ("تعادل" if h == a else "خسرت المباراة")

const GOLD := Color(0.98, 0.79, 0.29)
const GOLD2 := Color(0.90, 0.60, 0.12)
const INK := Color(0.04, 0.06, 0.12)
const BLUE := Color(0.36, 0.66, 0.96)
const PANEL := Color(0.07, 0.10, 0.19, 0.94)

func setup() -> void:
	set_anchors_preset(PRESET_FULL_RECT)
	mouse_filter = MOUSE_FILTER_PASS
	_bg()
	_topbar()
	_build_home()
	_build_store()
	_build_squad()
	_build_tactics()
	_build_nav()
	_show("home")

func _bg() -> void:
	var tex := GradientTexture2D.new()
	var g := Gradient.new()
	g.set_color(0, Color(0.03, 0.05, 0.11))
	g.set_color(1, Color(0.07, 0.11, 0.22))
	g.add_point(0.55, Color(0.05, 0.08, 0.17))
	tex.gradient = g
	tex.fill_from = Vector2(0.1, 0.0)
	tex.fill_to = Vector2(0.9, 1.0)
	var tr := TextureRect.new()
	tr.texture = tex
	tr.set_anchors_preset(PRESET_FULL_RECT)
	tr.stretch_mode = TextureRect.STRETCH_SCALE
	add_child(tr)
	# glow behind the wordmark
	var glow := ColorRect.new()
	glow.position = Vector2(440, 12)
	glow.size = Vector2(1040, 700)
	glow.color = Color(0.10, 0.22, 0.45, 0.30)
	glow.mouse_filter = MOUSE_FILTER_IGNORE
	add_child(glow)
	for i in range(14):
		var line := ColorRect.new()
		line.color = Color(1, 1, 1, 0.014)
		line.position = Vector2(0, 120 + i * 46)
		line.size = Vector2(1920, 1)
		line.mouse_filter = MOUSE_FILTER_IGNORE
		add_child(line)

func _topbar() -> void:
	var coins_panel := Panel.new()
	coins_panel.add_theme_stylebox_override("panel", _style(Color(0.06, 0.09, 0.17, 0.9), Color(0.98, 0.79, 0.29, 0.55), 24))
	coins_panel.position = Vector2(1560, 26)
	coins_panel.size = Vector2(330, 62)
	add_child(coins_panel)
	var coin := Panel.new()
	coin.add_theme_stylebox_override("panel", _style(GOLD, Color(1, 0.92, 0.65, 0.9), 20))
	coin.position = Vector2(270, 12)
	coin.size = Vector2(38, 38)
	coins_panel.add_child(coin)
	coins_lbl = _lbl(coins_panel, str(coins), 30, GOLD, 800)
	coins_lbl.position = Vector2(20, 10)
	coins_lbl.size = Vector2(240, 44)
	coins_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	var rate_panel := Panel.new()
	rate_panel.add_theme_stylebox_override("panel", _style(Color(0.06, 0.09, 0.17, 0.9), Color(0.36, 0.66, 0.96, 0.55), 24))
	rate_panel.position = Vector2(28, 26)
	rate_panel.size = Vector2(300, 62)
	add_child(rate_panel)
	rating_lbl = _lbl(rate_panel, "التقييم " + Geo.L(str(rating)), 28, Color(0.85, 0.92, 1.0), 700)
	rating_lbl.position = Vector2(16, 12)
	rating_lbl.size = Vector2(268, 42)
	rating_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT

func _build_home() -> void:
	var s := Control.new()
	s.set_anchors_preset(PRESET_FULL_RECT)
	s.mouse_filter = MOUSE_FILTER_IGNORE
	add_child(s)
	screens["home"] = s
	var badge := Label.new()
	badge.text = "ZV"
	badge.add_theme_font_override("font", Geo.font(900.0, "cairo"))
	badge.add_theme_font_size_override("font_size", 210)
	badge.add_theme_color_override("font_color", Color(1, 1, 1, 0.06))
	badge.position = Vector2(700, 120)
	badge.size = Vector2(560, 260)
	badge.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	s.add_child(badge)
	var title := Label.new()
	title.text = "ZV FOOTBALL"
	title.add_theme_font_override("font", Geo.font(900.0, "cairo"))
	title.add_theme_font_size_override("font_size", 112)
	title.add_theme_color_override("font_color", GOLD)
	title.add_theme_constant_override("outline_size", 16)
	title.add_theme_color_override("font_outline_color", Color(0.06, 0.05, 0.02, 0.85))
	title.position = Vector2(360, 150)
	title.size = Vector2(1200, 140)
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	s.add_child(title)
	var sub := Label.new()
	sub.text = "لعبة كورة قدم 3D على موبايلك — باقات، تشكيلة، وخطط"
	sub.add_theme_font_override("font", Geo.font(600.0))
	sub.add_theme_font_size_override("font_size", 38)
	sub.add_theme_color_override("font_color", Color(0.80, 0.87, 1.0))
	sub.position = Vector2(360, 296)
	sub.size = Vector2(1200, 60)
	sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	s.add_child(sub)
	var play := _big_btn(s, "العب مباراة", Vector2(660, 400), Vector2(600, 130))
	play.pressed.connect(func() -> void:
		Sfx.inst.play("click", -8.0)
		start_match.emit())
	var tag := Label.new()
	tag.text = "مباراة " + Geo.L("11") + " ضد " + Geo.L("11") + " • " + Geo.L("4-3-3") + " • استاد النصر"
	tag.add_theme_font_override("font", Geo.font(600.0))
	tag.add_theme_font_size_override("font_size", 26)
	tag.add_theme_color_override("font_color", Color(0.62, 0.70, 0.85))
	tag.position = Vector2(560, 548)
	tag.size = Vector2(800, 40)
	tag.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	s.add_child(tag)
	# club crest cards
	var c := Data.club("zv")
	var card := Panel.new()
	card.add_theme_stylebox_override("panel", _style(PANEL, Color(0.98, 0.79, 0.29, 0.35), 22))
	card.position = Vector2(140, 380)
	card.size = Vector2(360, 300)
	s.add_child(card)
	var crest := TextureRect.new()
	crest.texture = Data.crest_texture(c)
	crest.position = Vector2(120, 30)
	crest.size = Vector2(120, 120)
	crest.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	card.add_child(crest)
	var nm := _lbl(card, String(c["name"]), 34, Color(0.95, 0.97, 1.0), 800)
	nm.position = Vector2(20, 160)
	nm.size = Vector2(320, 44)
	nm.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var rl := _lbl(card, "التقييم " + Geo.L(str(c["rating"])), 26, GOLD, 700)
	rl.position = Vector2(20, 210)
	rl.size = Vector2(320, 40)
	rl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var card2 := Panel.new()
	card2.add_theme_stylebox_override("panel", _style(PANEL, Color(0.36, 0.66, 0.96, 0.35), 22))
	card2.position = Vector2(1420, 380)
	card2.size = Vector2(360, 300)
	s.add_child(card2)
	var t2 := _lbl(card2, "آخر نتيجة", 28, Color(0.75, 0.85, 1.0), 700)
	t2.position = Vector2(20, 24)
	t2.size = Vector2(320, 40)
	t2.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var t3 := _lbl(card2, "—", 64, Color(0.95, 0.97, 1.0), 900)
	t3.position = Vector2(20, 80)
	t3.size = Vector2(320, 80)
	t3.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var t4 := _lbl(card2, "لسه ملعبتش مباراة", 24, Color(0.62, 0.70, 0.85), 600)
	t4.position = Vector2(20, 180)
	t4.size = Vector2(320, 40)
	t4.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var t5 := _lbl(card2, "الفريق جاهز للمباراة", 22, Color(0.55, 0.75, 1.0), 600)
	t5.position = Vector2(20, 224)
	t5.size = Vector2(320, 40)
	t5.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	last_score_lbl = t3
	last_teams_lbl = t4
	last_hint_lbl = t5

func _build_store() -> void:
	var s := Control.new()
	s.set_anchors_preset(PRESET_FULL_RECT)
	s.visible = false
	add_child(s)
	screens["store"] = s
	var h := _lbl(s, "المتجر", 64, GOLD, 900)
	h.position = Vector2(80, 110)
	h.size = Vector2(500, 80)
	var h2 := _lbl(s, "افتح باقات وضيّف لاعبين جدد للتشكيلة", 28, Color(0.72, 0.80, 0.95), 600)
	h2.position = Vector2(80, 196)
	h2.size = Vector2(800, 44)
	var packs := [
		{"name": "باقة برونزية", "price": 2500, "n": 3, "col": Color(0.72, 0.46, 0.24), "rate": "72 - 80"},
		{"name": "باقة فضية", "price": 7500, "n": 5, "col": Color(0.78, 0.82, 0.90), "rate": "78 - 85"},
		{"name": "باقة ذهبية", "price": 15000, "n": 7, "col": GOLD, "rate": "84 - 92"},
	]
	for i in range(3):
		var pk: Dictionary = packs[i]
		var card := Panel.new()
		card.add_theme_stylebox_override("panel", _style(Color(0.07, 0.10, 0.19, 0.95), Color(pk["col"], 0.5), 26))
		card.position = Vector2(1020 - i * 380, 300)
		card.size = Vector2(340, 420)
		s.add_child(card)
		var band := Panel.new()
		band.add_theme_stylebox_override("panel", _style(pk["col"], Color(1, 1, 1, 0.25), 18))
		band.position = Vector2(30, 30)
		band.size = Vector2(280, 120)
		card.add_child(band)
		var bt := _lbl(band, String(pk["name"]), 36, Color(0.06, 0.07, 0.12), 900)
		bt.position = Vector2(0, 36)
		bt.size = Vector2(280, 50)
		bt.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		var bl := _lbl(card, Geo.L(str(pk["n"])) + " لاعبين", 30, Color(0.92, 0.95, 1.0), 700)
		bl.position = Vector2(20, 176)
		bl.size = Vector2(300, 40)
		bl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		var br := _lbl(card, "تقييم " + Geo.L(String(pk["rate"])), 26, Color(0.68, 0.76, 0.92), 600)
		br.position = Vector2(20, 220)
		br.size = Vector2(300, 40)
		br.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		var btn := Button.new()
		btn.text = Geo.L(str(pk["price"])) + " عملة"
		btn.add_theme_font_override("font", Geo.font(800.0))
		btn.add_theme_font_size_override("font_size", 30)
		btn.add_theme_color_override("font_color", Color(0.06, 0.07, 0.12))
		btn.add_theme_stylebox_override("normal", _style(pk["col"], Color(1, 1, 1, 0.4), 18))
		btn.add_theme_stylebox_override("hover", _style(pk["col"].lightened(0.12), Color(1, 1, 1, 0.6), 18))
		btn.add_theme_stylebox_override("pressed", _style(pk["col"].darkened(0.1), Color(1, 1, 1, 0.6), 18))
		btn.position = Vector2(30, 320)
		btn.size = Vector2(280, 72)
		var price: int = int(pk["price"])
		btn.pressed.connect(func() -> void: _open_pack(price, String(pk["name"])))
		card.add_child(btn)

func _build_squad() -> void:
	var s := Control.new()
	s.set_anchors_preset(PRESET_FULL_RECT)
	s.visible = false
	add_child(s)
	screens["squad"] = s
	var h := _lbl(s, "الفريق", 64, GOLD, 900)
	h.position = Vector2(80, 110)
	h.size = Vector2(400, 80)
	var pitch := Control.new()
	pitch.position = Vector2(560, 190)
	pitch.size = Vector2(800, 620)
	pitch.draw.connect(func() -> void: _draw_pitch(pitch, formation, true))
	s.add_child(pitch)
	var note := _lbl(s, "دوس على اللاعب عشان تشوف كرته", 26, Color(0.68, 0.76, 0.92), 600)
	note.position = Vector2(80, 210)
	note.size = Vector2(420, 40)
	squad_layer = s
	_build_squad_chips(pitch)

func _build_squad_chips(pitch: Control) -> void:
	var squad := Data.squad("zv")
	var f: Dictionary = Data.FORMATIONS[formation]
	var pw: float = pitch.size.x
	var ph: float = pitch.size.y
	for i in range(11):
		var v: Vector3 = (f["pos"] as Array)[i]
		var px: float = 46.0 + pow(v.x, 0.82) * (pw - 92.0)
		var pz: float = 48.0 + (v.z + 1.0) * 0.5 * (ph - 96.0)
		var chip := Panel.new()
		chip.add_theme_stylebox_override("panel", _style(Color(0.06, 0.09, 0.17, 0.95), Color(0.98, 0.79, 0.29, 0.7), 14))
		chip.size = Vector2(92, 74)
		chip.position = Vector2(px - 46, pz - 37)
		pitch.add_child(chip)
		var r := _lbl(chip, str(squad[i]["rating"]), 27, GOLD, 900)
		r.position = Vector2(0, 4)
		r.size = Vector2(96, 32)
		r.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		var nm2 := String(squad[i]["name"])
		var fs: int = 14
		if nm2.length() > 7:
			fs = 11
		elif nm2.length() > 5:
			fs = 12
		var n := _lbl(chip, nm2, fs, Color(0.92, 0.95, 1.0), 700)
		n.position = Vector2(0, 35)
		n.size = Vector2(92, 17)
		n.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		n.clip_text = true
		var ps := _lbl(chip, String(squad[i]["role"]), 13, Color(0.65, 0.75, 0.95), 600)
		ps.position = Vector2(0, 53)
		ps.size = Vector2(92, 17)
		ps.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		var idx := i
		chip.gui_input.connect(func(ev: InputEvent) -> void:
			if ev is InputEventMouseButton and (ev as InputEventMouseButton).pressed:
				_show_player_card(idx))
		chip.mouse_filter = MOUSE_FILTER_STOP

func _draw_pitch(c: Control, form: String, with_lines: bool) -> void:
	c.draw_rect(Rect2(Vector2.ZERO, c.size), Color(0.05, 0.22, 0.10, 0.95))
	var w := c.size.x
	var h := c.size.y
	for i in range(10):
		if i % 2 == 0:
			c.draw_rect(Rect2(i * w / 10.0, 0, w / 10.0, h), Color(0.07, 0.26, 0.12, 0.55))
	var line := Color(0.85, 0.92, 0.85, 0.55)
	c.draw_rect(Rect2(0, 0, w, h), line, false, 2.0)
	c.draw_line(Vector2(w * 0.5, 0), Vector2(w * 0.5, h), line, 2.0)
	c.draw_arc(Vector2(w * 0.5, h * 0.5), h * 0.13, 0, TAU, 40, line, 2.0)
	c.draw_rect(Rect2(0, h * 0.24, w * 0.14, h * 0.52), line, false, 2.0)
	c.draw_rect(Rect2(w * 0.86, h * 0.24, w * 0.14, h * 0.52), line, false, 2.0)
	c.draw_rect(Rect2(0, h * 0.37, w * 0.05, h * 0.26), line, false, 2.0)
	c.draw_rect(Rect2(w * 0.95, h * 0.37, w * 0.05, h * 0.26), line, false, 2.0)

func _build_tactics() -> void:
	var s := Control.new()
	s.set_anchors_preset(PRESET_FULL_RECT)
	s.visible = false
	add_child(s)
	screens["tactics"] = s
	var h := _lbl(s, "الخطط", 64, GOLD, 900)
	h.position = Vector2(80, 110)
	h.size = Vector2(400, 80)
	var h2 := _lbl(s, "اختار التشكيلة اللي تلعب بيها", 28, Color(0.72, 0.80, 0.95), 600)
	h2.position = Vector2(80, 196)
	h2.size = Vector2(600, 44)
	var preview := Control.new()
	preview.position = Vector2(1080, 200)
	preview.size = Vector2(700, 560)
	preview.name = "Preview"
	s.add_child(preview)
	preview.draw.connect(func() -> void:
		_draw_pitch(preview, formation, true)
		var f: Dictionary = Data.FORMATIONS[formation]
		for i in range(11):
			var v: Vector3 = (f["pos"] as Array)[i]
			var px: float = 46.0 + v.x * (preview.size.x - 92.0)
			var pz: float = 40.0 + (v.z + 1.0) * 0.5 * (preview.size.y - 80.0)
			preview.draw_circle(Vector2(px, pz), 13.0, Color(0.98, 0.79, 0.29))
			preview.draw_circle(Vector2(px, pz), 13.0, Color(0.05, 0.06, 0.10), false, 2.0))
	var names := ["4-3-3", "4-2-3-1", "4-4-2", "3-5-2", "5-3-2"]
	for i in range(names.size()):
		var fname: String = names[i]
		var b := Button.new()
		b.text = Geo.L(fname)
		b.add_theme_font_override("font", Geo.font(800.0, "cairo"))
		b.add_theme_font_size_override("font_size", 34)
		b.add_theme_color_override("font_color", Color(0.95, 0.97, 1.0))
		b.add_theme_stylebox_override("normal", _style(Color(0.07, 0.10, 0.19, 0.95), Color(0.36, 0.66, 0.96, 0.4), 18))
		b.add_theme_stylebox_override("hover", _style(Color(0.12, 0.18, 0.30, 0.95), Color(0.98, 0.79, 0.29, 0.6), 18))
		b.add_theme_stylebox_override("pressed", _style(Color(0.98, 0.79, 0.29, 0.95), Color(1, 1, 1, 0.6), 18))
		b.position = Vector2(80 + (i % 2) * 300, 280 + (i / 2) * 110)
		b.size = Vector2(270, 88)
		b.pressed.connect(func() -> void:
			formation = fname
			Sfx.inst.play("click", -10.0)
			preview.queue_redraw()
			_refresh_squad())
		s.add_child(b)

func _build_nav() -> void:
	var bar := Panel.new()
	bar.add_theme_stylebox_override("panel", _style(Color(0.03, 0.05, 0.10, 0.96), Color(0.30, 0.45, 0.70, 0.35), 0))
	bar.position = Vector2(0, 744)
	bar.size = Vector2(1920, 120)
	add_child(bar)
	var items := [["home", "الرئيسية"], ["store", "المتجر"], ["squad", "الفريق"], ["tactics", "الخطط"]]
	for i in range(4):
		var id: String = items[i][0]
		var b := Button.new()
		b.text = String(items[i][1])
		b.add_theme_font_override("font", Geo.font(700.0))
		b.add_theme_font_size_override("font_size", 32)
		b.add_theme_color_override("font_color", Color(0.80, 0.87, 1.0))
		b.add_theme_color_override("font_hover_color", GOLD)
		b.add_theme_stylebox_override("normal", _style(Color(0, 0, 0, 0), Color(0, 0, 0, 0), 0))
		b.add_theme_stylebox_override("hover", _style(Color(1, 1, 1, 0.04), Color(0, 0, 0, 0), 0))
		b.add_theme_stylebox_override("pressed", _style(Color(1, 1, 1, 0.06), Color(0, 0, 0, 0), 0))
		b.position = Vector2(1200 - i * 300, 24)
		b.size = Vector2(260, 76)
		var nid := id
		b.pressed.connect(func() -> void:
			Sfx.inst.play("click", -14.0)
			_show(nid))
		bar.add_child(b)

func _show(id: String) -> void:
	cur = id
	for k in screens.keys():
		(screens[k] as Control).visible = (k == id)
	nav.emit(id)

func _style(col: Color, border: Color, radius: int) -> StyleBoxFlat:
	var sb := StyleBoxFlat.new()
	sb.bg_color = col
	sb.corner_radius_top_left = radius
	sb.corner_radius_top_right = radius
	sb.corner_radius_bottom_left = radius
	sb.corner_radius_bottom_right = radius
	sb.border_width_left = 2
	sb.border_width_right = 2
	sb.border_width_top = 2
	sb.border_width_bottom = 2
	sb.border_color = border
	return sb

func _lbl(parent: Node, text: String, fs: int, col: Color, weight: float) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", Geo.font(weight))
	l.add_theme_font_size_override("font_size", fs)
	l.add_theme_color_override("font_color", col)
	l.mouse_filter = MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l

func _big_btn(parent: Node, text: String, pos: Vector2, sz: Vector2) -> Button:
	var b := Button.new()
	b.text = text
	b.add_theme_font_override("font", Geo.font(900.0))
	b.add_theme_font_size_override("font_size", 52)
	b.add_theme_color_override("font_color", Color(0.07, 0.06, 0.02))
	b.add_theme_stylebox_override("normal", _style(GOLD, Color(1, 0.95, 0.75, 0.85), 28))
	b.add_theme_stylebox_override("hover", _style(GOLD.lightened(0.10), Color(1, 1, 1, 0.95), 28))
	b.add_theme_stylebox_override("pressed", _style(GOLD2, Color(1, 1, 1, 0.95), 28))
	b.position = pos
	b.size = sz
	parent.add_child(b)
	return b

func _refresh_squad() -> void:
	if squad_layer == null:
		return
	for c in squad_layer.get_children():
		if c is Control and (c as Control).get_child_count() > 0 and (c as Control).get_child(0) is Panel:
			pass

func _show_player_card(idx: int) -> void:
	if overlay != null:
		overlay.queue_free()
	var squad := Data.squad("zv")
	var p: Dictionary = squad[idx]
	overlay = Control.new()
	overlay.set_anchors_preset(PRESET_FULL_RECT)
	overlay.mouse_filter = MOUSE_FILTER_STOP
	add_child(overlay)
	var dim := ColorRect.new()
	dim.color = Color(0, 0, 0, 0.6)
	dim.set_anchors_preset(PRESET_FULL_RECT)
	overlay.add_child(dim)
	var card := Panel.new()
	card.add_theme_stylebox_override("panel", _style(Color(0.07, 0.10, 0.19, 0.99), GOLD, 26))
	card.position = Vector2(760, 220)
	card.size = Vector2(400, 470)
	overlay.add_child(card)
	var r := _lbl(card, str(p["rating"]), 92, GOLD, 900)
	r.position = Vector2(30, 20)
	r.size = Vector2(120, 100)
	var nm := _lbl(card, String(p["name"]), 40, Color(0.96, 0.97, 1.0), 800)
	nm.position = Vector2(30, 130)
	nm.size = Vector2(340, 50)
	var ps := _lbl(card, String(p["role"]) + " • " + Geo.L("#" + str(p["num"])), 28, Color(0.70, 0.80, 0.98), 600)
	ps.position = Vector2(30, 184)
	ps.size = Vector2(340, 40)
	var stats := [["سرعة", p["pace"]], ["تسديد", p["shoot"]], ["تمرير", p["pass"]], ["دفاع", p["def"]], ["مهارة", p["skill"]]]
	for i in range(stats.size()):
		var lbl := _lbl(card, String(stats[i][0]), 24, Color(0.80, 0.86, 0.95), 600)
		lbl.position = Vector2(30, 250 + i * 36)
		lbl.size = Vector2(140, 30)
		var val := _lbl(card, Geo.L(str(stats[i][1])), 24, GOLD, 800)
		val.position = Vector2(200, 250 + i * 36)
		val.size = Vector2(60, 30)
		val.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
		var bar := ColorRect.new()
		bar.color = Color(0.20, 0.28, 0.42)
		bar.position = Vector2(270, 258 + i * 36)
		bar.size = Vector2(90, 10)
		card.add_child(bar)
		var fill := ColorRect.new()
		fill.color = GOLD
		fill.position = Vector2(270, 258 + i * 36)
		fill.size = Vector2(90.0 * float(stats[i][1]) / 99.0, 10)
		card.add_child(fill)
	var close := Button.new()
	close.text = "تمام"
	close.add_theme_font_override("font", Geo.font(800.0))
	close.add_theme_font_size_override("font_size", 28)
	close.add_theme_color_override("font_color", Color(0.06, 0.07, 0.12))
	close.add_theme_stylebox_override("normal", _style(GOLD, Color(1, 1, 1, 0.5), 16))
	close.position = Vector2(30, 400)
	close.size = Vector2(340, 56)
	close.pressed.connect(func() -> void:
		Sfx.inst.play("click", -12.0)
		overlay.queue_free()
		overlay = null)
	card.add_child(close)

func _open_pack(price: int, pack_name: String) -> void:
	Sfx.inst.play("click", -8.0)
	if coins < price:
		msg("مش كفاية عملات")
		return
	coins -= price
	coins_lbl.text = str(coins)
	var squad := Data.squad("zv")
	var p: Dictionary = squad[randi() % squad.size()]
	var r: int = clampi(int(p["rating"]) + randi() % 6 - 2, 62, 94)
	_reveal(p, r, pack_name)

func msg(text: String) -> void:
	var l := _lbl(self, text, 44, GOLD, 800)
	l.position = Vector2(760, 700)
	l.size = Vector2(400, 60)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var tw := create_tween()
	tw.tween_interval(1.4)
	tw.tween_property(l, "modulate:a", 0.0, 0.5)
	tw.tween_callback(func() -> void: l.queue_free())

class Rays extends Control:
	var t := 0.0
	func _process(dt: float) -> void:
		t += dt
		queue_redraw()
	func _draw() -> void:
		var c := size * 0.5
		for i in range(16):
			var a: float = t * 0.5 + TAU * float(i) / 16.0
			var a2: float = a + 0.14
			var p1 := c + Vector2(cos(a), sin(a)) * 60.0
			var p2 := c + Vector2(cos(a2), sin(a2)) * 60.0
			var p3 := c + Vector2(cos(a2), sin(a2)) * 520.0
			var p4 := c + Vector2(cos(a), sin(a)) * 520.0
			draw_colored_polygon(PackedVector2Array([p1, p2, p3, p4]), Color(1.0, 0.85, 0.45, 0.10))

func _reveal(p: Dictionary, rating: int, pack_name: String) -> void:
	if overlay != null:
		overlay.queue_free()
	overlay = Control.new()
	overlay.set_anchors_preset(PRESET_FULL_RECT)
	overlay.mouse_filter = MOUSE_FILTER_STOP
	add_child(overlay)
	var dim := ColorRect.new()
	dim.color = Color(0.01, 0.02, 0.05, 0.92)
	dim.set_anchors_preset(PRESET_FULL_RECT)
	overlay.add_child(dim)
	var rays := Rays.new()
	rays.position = Vector2(560, 40)
	rays.size = Vector2(800, 800)
	rays.mouse_filter = MOUSE_FILTER_IGNORE
	overlay.add_child(rays)
	var card := Panel.new()
	card.add_theme_stylebox_override("panel", _style(Color(0.09, 0.13, 0.24, 0.99), GOLD, 30))
	card.size = Vector2(440, 580)
	card.position = Vector2(740, 140)
	card.pivot_offset = Vector2(220, 290)
	card.scale = Vector2(0.3, 0.3)
	overlay.add_child(card)
	var tt := _lbl(overlay, pack_name, 34, Color(0.85, 0.90, 1.0), 700)
	tt.position = Vector2(560, 60)
	tt.size = Vector2(800, 50)
	tt.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var glow := Panel.new()
	glow.add_theme_stylebox_override("panel", _style(GOLD, Color(1, 0.95, 0.7, 0.9), 28))
	glow.position = Vector2(120, 40)
	glow.size = Vector2(200, 200)
	card.add_child(glow)
	var rr := _lbl(glow, str(rating), 110, Color(0.08, 0.07, 0.03), 900)
	rr.position = Vector2(0, 30)
	rr.size = Vector2(200, 140)
	rr.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var nm := _lbl(card, String(p["name"]), 46, Color(0.97, 0.98, 1.0), 900)
	nm.position = Vector2(20, 270)
	nm.size = Vector2(400, 60)
	nm.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var ps := _lbl(card, String(p["role"]) + " • ZV United", 28, Color(0.72, 0.82, 1.0), 600)
	ps.position = Vector2(20, 336)
	ps.size = Vector2(400, 40)
	ps.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var ok := Button.new()
	ok.text = "ضيفه للتشكيلة"
	ok.add_theme_font_override("font", Geo.font(800.0))
	ok.add_theme_font_size_override("font_size", 32)
	ok.add_theme_color_override("font_color", Color(0.06, 0.07, 0.12))
	ok.add_theme_stylebox_override("normal", _style(GOLD, Color(1, 1, 1, 0.6), 18))
	ok.position = Vector2(40, 470)
	ok.size = Vector2(360, 76)
	ok.pressed.connect(func() -> void:
		Sfx.inst.play("click", -10.0)
		overlay.queue_free()
		overlay = null)
	card.add_child(ok)
	var tw := create_tween()
	tw.set_ease(Tween.EASE_OUT).set_trans(Tween.TRANS_BACK)
	tw.tween_property(card, "scale", Vector2(1, 1), 0.55)
	Sfx.inst.play("horn", -6.0)
	Sfx.inst.play("cheer", -10.0)

func show_fulltime(score_h: int, score_a: int, home: String, away: String, earned: int) -> void:
	if ft_layer != null:
		ft_layer.queue_free()
	ft_layer = Control.new()
	ft_layer.set_anchors_preset(PRESET_FULL_RECT)
	ft_layer.mouse_filter = MOUSE_FILTER_STOP
	add_child(ft_layer)
	var dim := ColorRect.new()
	dim.color = Color(0.01, 0.02, 0.05, 0.90)
	dim.set_anchors_preset(PRESET_FULL_RECT)
	ft_layer.add_child(dim)
	var card := Panel.new()
	card.add_theme_stylebox_override("panel", _style(Color(0.07, 0.10, 0.19, 0.99), GOLD, 28))
	card.position = Vector2(560, 150)
	card.size = Vector2(800, 560)
	ft_layer.add_child(card)
	var h := _lbl(card, "نهاية المباراة", 56, GOLD, 900)
	h.position = Vector2(0, 30)
	h.size = Vector2(800, 70)
	h.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var sc := _lbl(card, Geo.L("%d - %d" % [score_h, score_a]), 130, Color(0.97, 0.98, 1.0), 900)
	sc.position = Vector2(0, 110)
	sc.size = Vector2(800, 160)
	sc.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var nm := _lbl(card, home + "  ضد  " + away, 30, Color(0.75, 0.84, 1.0), 700)
	nm.position = Vector2(0, 268)
	nm.size = Vector2(800, 40)
	nm.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var rew := _lbl(card, "مكافأة " + Geo.L(str(earned)) + " عملة", 40, GOLD, 800)
	rew.position = Vector2(0, 330)
	rew.size = Vector2(800, 60)
	rew.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var again := _big_btn(card, "مباراة تانية", Vector2(60, 430), Vector2(320, 90))
	again.add_theme_font_size_override("font_size", 34)
	again.pressed.connect(func() -> void:
		ft_layer.queue_free()
		ft_layer = null
		start_match.emit())
	var home_b := Button.new()
	home_b.text = "الرئيسية"
	home_b.add_theme_font_override("font", Geo.font(800.0))
	home_b.add_theme_font_size_override("font_size", 34)
	home_b.add_theme_color_override("font_color", Color(0.9, 0.94, 1.0))
	home_b.add_theme_stylebox_override("normal", _style(Color(0.12, 0.17, 0.28, 0.95), Color(0.36, 0.66, 0.96, 0.5), 18))
	home_b.position = Vector2(420, 430)
	home_b.size = Vector2(320, 90)
	home_b.pressed.connect(func() -> void:
		ft_layer.queue_free()
		ft_layer = null
		_show("home"))
	card.add_child(home_b)
	coins += earned
	coins_lbl.text = str(coins)
