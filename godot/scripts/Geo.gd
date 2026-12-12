class_name Geo
extends RefCounted

# Mesh, material and font helpers. Everything in the game is built from these.

static var _mats: Dictionary = {}
static var _fonts: Dictionary = {}
static var _meshes: Dictionary = {}

static func mat(c: Color, rough: float = 0.7, metal: float = 0.0, emis: Color = Color(0, 0, 0), emis_e: float = 0.0, unshaded: bool = false) -> StandardMaterial3D:
	var key: String = "%s|%.2f|%.2f|%s|%.2f|%s" % [c.to_html(true), rough, metal, emis.to_html(true), emis_e, str(unshaded)]
	var m: StandardMaterial3D = _mats.get(key)
	if m != null:
		return m
	m = StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	m.metallic = metal
	m.specular_mode = BaseMaterial3D.SPECULAR_SCHLICK_GGX
	if emis_e > 0.0:
		m.emission_enabled = true
		m.emission = emis
		m.emission_energy_multiplier = emis_e
	if unshaded:
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_mats[key] = m
	return m

static func mi(parent: Node, mesh: Mesh, material: Material, pos: Vector3 = Vector3.ZERO, rot_deg: Vector3 = Vector3.ZERO, scl: Vector3 = Vector3.ONE) -> MeshInstance3D:
	var n := MeshInstance3D.new()
	n.mesh = mesh
	n.material_override = material
	n.position = pos
	n.rotation_degrees = rot_deg
	n.scale = scl
	parent.add_child(n)
	return n

static func cyl(parent: Node, top_r: float, bot_r: float, h: float, color: Color, pos: Vector3 = Vector3.ZERO, rot_deg: Vector3 = Vector3.ZERO, segs: int = 12, rough: float = 0.7) -> MeshInstance3D:
	var key := "cyl|%.3f|%.3f|%.3f|%d" % [top_r, bot_r, h, segs]
	var m: CylinderMesh = _meshes.get(key)
	if m == null:
		m = CylinderMesh.new()
		m.top_radius = top_r
		m.bottom_radius = bot_r
		m.height = h
		m.radial_segments = segs
		m.rings = 1
		_meshes[key] = m
	return mi(parent, m, mat(color, rough), pos, rot_deg)

static func sph(parent: Node, r: float, color: Color, pos: Vector3 = Vector3.ZERO, scl: Vector3 = Vector3.ONE, rough: float = 0.7) -> MeshInstance3D:
	var key := "sph|%.3f" % r
	var m: SphereMesh = _meshes.get(key)
	if m == null:
		m = SphereMesh.new()
		m.radius = r
		m.height = r * 2.0
		m.radial_segments = 18
		m.rings = 10
		_meshes[key] = m
	return mi(parent, m, mat(color, rough), pos, Vector3.ZERO, scl)

static func bx(parent: Node, size: Vector3, color: Color, pos: Vector3 = Vector3.ZERO, rot_deg: Vector3 = Vector3.ZERO, rough: float = 0.7) -> MeshInstance3D:
	var key := "box|%.3f|%.3f|%.3f" % [size.x, size.y, size.z]
	var m: BoxMesh = _meshes.get(key)
	if m == null:
		m = BoxMesh.new()
		m.size = size
		_meshes[key] = m
	return mi(parent, m, mat(color, rough), pos, rot_deg)

# Lofted mesh from horizontal rings. Each ring is Vector4(y, radius_x, radius_z, squareness)
# squareness 1.0 = ellipse, lower = boxier.
static func loft_mesh(rings: Array, seg: int = 18, caps: bool = false) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var rows: Array = []
	for r in rings:
		var rv: Vector4 = r
		var e: float = rv.w if rv.w > 0.0 else 1.0
		var row := PackedVector3Array()
		for i in range(seg):
			var a: float = TAU * float(i) / float(seg)
			var cx: float = cos(a)
			var cz: float = sin(a)
			var x: float = signf(cx) * pow(absf(cx), e) * rv.y
			var z: float = signf(cz) * pow(absf(cz), e) * rv.z
			row.append(Vector3(x, rv.x, z))
		rows.append(row)
	for k in range(rows.size() - 1):
		var a2: PackedVector3Array = rows[k]
		var b2: PackedVector3Array = rows[k + 1]
		for i in range(seg):
			var j: int = (i + 1) % seg
			var u0: float = float(i) / float(seg)
			var u1: float = float(i + 1) / float(seg)
			var v0: float = float(k) / float(rows.size() - 1)
			var v1: float = float(k + 1) / float(rows.size() - 1)
			st.set_uv(Vector2(u0, v0))
			st.add_vertex(a2[i])
			st.set_uv(Vector2(u0, v1))
			st.add_vertex(b2[i])
			st.set_uv(Vector2(u1, v1))
			st.add_vertex(b2[j])
			st.set_uv(Vector2(u0, v0))
			st.add_vertex(a2[i])
			st.set_uv(Vector2(u1, v1))
			st.add_vertex(b2[j])
			st.set_uv(Vector2(u1, v0))
			st.add_vertex(a2[j])
	if caps:
		var first: PackedVector3Array = rows[0]
		var last: PackedVector3Array = rows[rows.size() - 1]
		var c0 := Vector3(0, first[0].y, 0)
		for i in range(seg):
			var j: int = (i + 1) % seg
			st.add_vertex(c0)
			st.add_vertex(first[j])
			st.add_vertex(first[i])
		var c1 := Vector3(0, last[0].y, 0)
		for i in range(seg):
			var j: int = (i + 1) % seg
			st.add_vertex(c1)
			st.add_vertex(last[i])
			st.add_vertex(last[j])
	st.generate_normals()
	return st.commit()

static func loft(parent: Node, rings: Array, seg: int, color: Color, pos: Vector3 = Vector3.ZERO, rough: float = 0.7) -> MeshInstance3D:
	var key := "loft|%d|%s" % [seg, str(rings)]
	var m: ArrayMesh = _meshes.get(key)
	if m == null:
		m = loft_mesh(rings, seg)
		_meshes[key] = m
	return mi(parent, m, mat(color, rough), pos)

static func blob_tex() -> ImageTexture:
	if _meshes.has("blob"):
		return _meshes["blob"]
	var s2 := 64
	var img := Image.create(s2, s2, false, Image.FORMAT_RGBA8)
	for y in range(s2):
		for x in range(s2):
			var u := (float(x) / float(s2) - 0.5) * 2.0
			var v := (float(y) / float(s2) - 0.5) * 2.0
			var d := sqrt(u * u + v * v)
			var a := clampf(1.0 - d, 0.0, 1.0)
			a = pow(a, 1.6) * 0.72
			img.set_pixel(x, y, Color(0.02, 0.03, 0.05, a))
	var tex := ImageTexture.create_from_image(img)
	_meshes["blob"] = tex
	return tex

static func quad(parent: Node, size: Vector2, material: Material, pos: Vector3 = Vector3.ZERO, rot_deg: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var q := QuadMesh.new()
	q.size = size
	return mi(parent, q, material, pos, rot_deg)

# ---------- fonts ----------
static func font(weight: float = 500.0, family: String = "noto") -> Font:
	var key := "%s|%.0f" % [family, weight]
	if _fonts.has(key):
		return _fonts[key]
	var path := "res://fonts/NotoSansArabic-VF.ttf" if family == "noto" else "res://fonts/Cairo-VF.ttf"
	var f := FontFile.new()
	var err: int = f.load_dynamic_font(path)
	if err != OK:
		var fb: Font = ThemeDB.fallback_font
		_fonts[key] = fb
		return fb
	f.antialiasing = TextServer.FONT_ANTIALIASING_GRAY
	f.subpixel_positioning = TextServer.SUBPIXEL_POSITIONING_AUTO
	f.hinting = TextServer.HINTING_LIGHT
	f.allow_system_fallback = true
	var fv := FontVariation.new()
	fv.base_font = f
	fv.variation_opentype = {"wght": weight}
	_fonts[key] = fv
	return fv

static func l3d(parent: Node, text: String, px: int, color: Color, pos: Vector3, rot_deg: Vector3 = Vector3.ZERO, weight: float = 700.0, family: String = "noto", outlined: bool = false) -> Label3D:
	var l := Label3D.new()
	l.text = text
	l.font = font(weight, family)
	l.font_size = px
	l.pixel_size = 0.0016
	l.modulate = color
	l.outline_size = 0
	l.double_sided = false
	l.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	l.alpha_cut = Label3D.ALPHA_CUT_DISCARD
	l.position = pos
	l.rotation_degrees = rot_deg
	if outlined:
		l.outline_size = max(2, int(px * 0.08))
		l.outline_modulate = Color(0, 0, 0, 0.85)
	parent.add_child(l)
	return l

# Left-to-right isolation for numbers inside Arabic text (4-3-3, 2-1, 90:00).
static func L(s: String) -> String:
	return "\u2066" + s + "\u2069"

static func ease_out(x: float) -> float:
	return 1.0 - pow(1.0 - clampf(x, 0.0, 1.0), 3.0)

static func rnd_dir() -> Vector3:
	var a := randf() * TAU
	return Vector3(cos(a), 0, sin(a))
