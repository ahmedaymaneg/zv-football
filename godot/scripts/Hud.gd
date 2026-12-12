class_name Hud
extends Control

var m: Match
var score_lbl: Label
var clock_lbl: Label
var home_lbl: Label
var away_lbl: Label
var msg_lbl: Label
var radar: Control
var stick: Control
var btn_pass: Control
var btn_shoot: Control
var btn_tackle: Control
var poss_bar: Control
var pause_btn: Button

class Radar extends Control:
	var hud: Hud
	func _draw() -> void:
		var w := size.x
		var h := size.y
		var pad := 10.0
		draw_rect(Rect2(Vector2.ZERO, size), Color(0.02, 0.05, 0.10, 0.72))
		draw_rect(Rect2(Vector2.ZERO, size), Color(0.35, 0.55, 0.85, 0.35), false, 2.0)
		var fw := w - pad * 2.0
		var fh := h - pad * 2.0
		var pitch := Rect2(Vector2(pad, pad), Vector2(fw, fh))
		draw_rect(pitch, Color(0.06, 0.28, 0.12, 0.85))
		draw_rect(pitch, Color(0.75, 0.85, 0.75, 0.55), false, 1.5)
		draw_line(Vector2(pad + fw * 0.5, pad), Vector2(pad + fw * 0.5, pad + fh), Color(0.75, 0.85, 0.75, 0.45), 1.0)
		draw_arc(Vector2(pad + fw * 0.5, pad + fh * 0.5), fh * 0.16, 0, TAU, 24, Color(0.75, 0.85, 0.75, 0.45), 1.0)
		if hud == null or hud.m == null:
			return
		for p in hud.m.radar_points():
			var px: float = pad + (float(p["x"]) + 52.5) / 105.0 * fw
			var pz: float = pad + (float(p["z"]) + 34.0) / 68.0 * fh
			var c: Color = Color(0.35, 0.75, 1.0) if int(p["side"]) == 0 else Color(1.0, 0.42, 0.42)
			draw_circle(Vector2(px, pz), 2.6, c)
		var b: Vector3 = hud.m.ball.position
		var bx: float = pad + (b.x + 52.5) / 105.0 * fw
		var bz: float = pad + (b.z + 34.0) / 68.0 * fh
		draw_circle(Vector2(bx, bz), 3.4, Color(1, 1, 1))

class Stick extends Control:
	var hud: Hud
	var origin := Vector2.ZERO
	var knob := Vector2.ZERO
	var touching := false
	func _draw() -> void:
		var c := size * 0.5
		draw_circle(c, 96.0, Color(0.05, 0.08, 0.16, 0.45))
		draw_arc(c, 96.0, 0, TAU, 48, Color(0.65, 0.80, 1.0, 0.55), 3.0)
		draw_circle(c, 62.0, Color(0.10, 0.16, 0.28, 0.35))
		draw_circle(c + knob, 44.0, Color(0.85, 0.90, 1.0, 0.55))
		draw_circle(c + knob, 40.0, Color(0.98, 0.80, 0.30, 0.85))
	func push(p: Vector2) -> void:
		var c := size * 0.5
		var d: Vector2 = p - c
		if d.length() > 90.0:
			d = d.normalized() * 90.0
		knob = d
		queue_redraw()
		if hud != null and hud.m != null:
			hud.m.set_move(Vector2(d.x / 90.0, d.y / 90.0))
	func release() -> void:
		knob = Vector2.ZERO
		queue_redraw()
		if hud != null and hud.m != null:
			hud.m.set_move(Vector2.ZERO)

class RoundBtn extends Control:
	var label := ""
	var sub := ""
	var col := Color(0.98, 0.78, 0.25)
	var cb: Callable
	var pressed_at := -1.0
	func _draw() -> void:
		var c := size * 0.5
		var r: float = minf(size.x, size.y) * 0.5 - 4.0
		var k: float = 1.0
		if pressed_at >= 0.0:
			k = 0.94
		draw_circle(c + Vector2(0, 4), r, Color(0, 0, 0, 0.35))
		draw_circle(c, r * k, Color(col.r, col.g, col.b, 0.92))
		draw_arc(c, r * k, 0, TAU, 40, Color(1, 1, 1, 0.55), 2.5)
		var f := Geo.font(800.0)
		var fs := int(r * 0.62)
		var tw := f.get_string_size(label, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x
		draw_string(f, c + Vector2(-tw * 0.5, fs * 0.34), label, HORIZONTAL_ALIGNMENT_LEFT, -1, fs, Color(0.06, 0.08, 0.14))
		if sub != "":
			var fs2 := int(r * 0.34)
			var tw2 := f.get_string_size(sub, HORIZONTAL_ALIGNMENT_LEFT, -1, fs2).x
			draw_string(f, c + Vector2(-tw2 * 0.5, fs * 0.34 + fs2 * 1.2), sub, HORIZONTAL_ALIGNMENT_LEFT, -1, fs2, Color(0.15, 0.16, 0.22))

func setup(match_ref: Match) -> void:
	m = match_ref
	set_anchors_preset(PRESET_FULL_RECT)
	mouse_filter = MOUSE_FILTER_IGNORE
	_build()

func _panel_style(col: Color, border: Color, radius: int = 18) -> StyleBoxFlat:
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
	sb.shadow_color = Color(0, 0, 0, 0.35)
	sb.shadow_size = 10
	return sb

func _build() -> void:
	var top := Panel.new()
	top.add_theme_stylebox_override("panel", _panel_style(Color(0.03, 0.05, 0.10, 0.82), Color(0.45, 0.62, 0.90, 0.55)))
	top.size = Vector2(470, 108)
	top.position = Vector2(725, 14)
	top.mouse_filter = MOUSE_FILTER_IGNORE
	add_child(top)
	home_lbl = _label(top, "", 34, Color(0.96, 0.97, 1.0), 800)
	home_lbl.position = Vector2(250, 12)
	home_lbl.size = Vector2(200, 44)
	home_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	away_lbl = _label(top, "", 34, Color(0.96, 0.97, 1.0), 800)
	away_lbl.position = Vector2(20, 12)
	away_lbl.size = Vector2(200, 44)
	away_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
	score_lbl = _label(top, "0 - 0", 44, Color(0.98, 0.82, 0.30), 900)
	score_lbl.position = Vector2(135, 8)
	score_lbl.size = Vector2(200, 52)
	score_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	clock_lbl = _label(top, "00:00", 26, Color(0.80, 0.86, 0.95), 700)
	clock_lbl.position = Vector2(135, 62)
	clock_lbl.size = Vector2(200, 34)
	clock_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	msg_lbl = _label(self, "", 96, Color(0.99, 0.83, 0.32), 900)
	msg_lbl.size = Vector2(900, 140)
	msg_lbl.position = Vector2(510, 230)
	msg_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	msg_lbl.add_theme_constant_override("outline_size", 14)
	msg_lbl.add_theme_color_override("font_outline_color", Color(0.02, 0.03, 0.08, 0.9))
	radar = Radar.new()
	radar.hud = self
	radar.size = Vector2(272, 178)
	radar.position = Vector2(26, 650)
	radar.mouse_filter = MOUSE_FILTER_IGNORE
	add_child(radar)
	stick = Stick.new()
	stick.hud = self
	stick.size = Vector2(214, 214)
	stick.position = Vector2(352, 618)
	stick.mouse_filter = MOUSE_FILTER_IGNORE
	add_child(stick)
	btn_shoot = _btn("تسديد", Color(0.98, 0.62, 0.20), Vector2(1660, 606), 172)
	btn_pass = _btn("تمرير", Color(0.35, 0.78, 0.95), Vector2(1462, 668), 148)
	btn_tackle = _btn("عرقلة", Color(0.92, 0.35, 0.42), Vector2(1668, 420), 136)
	pause_btn = Button.new()
	pause_btn.text = "II"
	pause_btn.add_theme_font_override("font", Geo.font(800.0))
	pause_btn.add_theme_font_size_override("font_size", 30)
	pause_btn.add_theme_stylebox_override("normal", _panel_style(Color(0.05, 0.08, 0.16, 0.75), Color(0.45, 0.62, 0.90, 0.5), 16))
	pause_btn.add_theme_stylebox_override("hover", _panel_style(Color(0.10, 0.16, 0.28, 0.9), Color(0.55, 0.72, 1.0, 0.7), 16))
	pause_btn.add_theme_stylebox_override("pressed", _panel_style(Color(0.08, 0.12, 0.22, 0.9), Color(0.55, 0.72, 1.0, 0.7), 16))
	pause_btn.add_theme_color_override("font_color", Color(0.9, 0.94, 1.0))
	pause_btn.set_anchors_preset(PRESET_TOP_LEFT)
	pause_btn.position = Vector2(28, 26)
	pause_btn.size = Vector2(64, 56)
	pause_btn.pressed.connect(func() -> void: if m != null: m.running = not m.running)
	add_child(pause_btn)
	_refresh_names()

func _label(parent: Node, text: String, fs: int, col: Color, weight: float) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", Geo.font(weight))
	l.add_theme_font_size_override("font_size", fs)
	l.add_theme_color_override("font_color", col)
	l.mouse_filter = MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l

func _btn(text: String, col: Color, pos: Vector2, sz: float) -> RoundBtn:
	var b := RoundBtn.new()
	b.label = text
	b.col = col
	b.size = Vector2(sz, sz)
	b.position = pos
	b.mouse_filter = MOUSE_FILTER_IGNORE
	add_child(b)
	return b

func _refresh_names() -> void:
	if m == null:
		return
	home_lbl.text = String(m.home_club["short"])
	away_lbl.text = String(m.away_club["short"])
	clock_lbl.text = Geo.L(m.clock_text())

func _process(dt: float) -> void:
	if m == null:
		return
	score_lbl.text = Geo.L("%d - %d" % [m.score_home, m.score_away])
	clock_lbl.text = Geo.L(m.clock_text())
	msg_lbl.text = m.msg
	msg_lbl.modulate.a = clampf(m.msg_t, 0.0, 1.0)
	radar.queue_redraw()

func _input(event: InputEvent) -> void:
	if m == null:
		return
	var touch_pos := Vector2.ZERO
	var is_press := false
	var is_drag := false
	var is_release := false
	if event is InputEventScreenTouch:
		var e := event as InputEventScreenTouch
		touch_pos = e.position
		is_press = e.pressed
		is_release = not e.pressed
	elif event is InputEventScreenDrag:
		touch_pos = (event as InputEventScreenDrag).position
		is_drag = true
	elif event is InputEventMouseButton:
		var mb := event as InputEventMouseButton
		touch_pos = mb.position
		is_press = mb.pressed and mb.button_index == MOUSE_BUTTON_LEFT
		is_release = not mb.pressed and mb.button_index == MOUSE_BUTTON_LEFT
	elif event is InputEventMouseMotion:
		touch_pos = (event as InputEventMouseMotion).position
		is_drag = true
	if is_press:
		if _in(btn_shoot, touch_pos):
			m.press_shoot()
			Sfx.inst.play("click", -12.0)
			return
		if _in(btn_pass, touch_pos):
			m.press_pass()
			Sfx.inst.play("click", -12.0)
			return
		if _in(btn_tackle, touch_pos):
			m.press_tackle()
			Sfx.inst.play("click", -12.0)
			return
		if _in(stick, touch_pos):
			(stick as Stick).touching = true
			(stick as Stick).push(touch_pos - stick.global_position)
			return
	elif is_drag:
		if (stick as Stick).touching:
			(stick as Stick).push(touch_pos - stick.global_position)
	elif is_release:
		if (stick as Stick).touching:
			(stick as Stick).touching = false
			(stick as Stick).release()

func _in(c: Control, p: Vector2) -> bool:
	return Rect2(c.global_position, c.size).has_point(p)
