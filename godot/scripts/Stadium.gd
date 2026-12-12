class_name Stadium
extends Node3D

const HL := 52.5
const HW := 34.0

var sun: DirectionalLight3D
var env_node: WorldEnvironment
var net_mat: ShaderMaterial
var crowd_mat: ShaderMaterial
var now := 0.0

func build() -> void:
	_make_env()
	_make_ground()
	_make_pitch()
	_make_goals()
	_make_stands()
	_make_floodlights()
	_make_boards()
	_make_details()

func _make_env() -> void:
	env_node = WorldEnvironment.new()
	var e := Environment.new()
	var sky := Sky.new()
	var skm := ProceduralSkyMaterial.new()
	skm.sky_top_color = Color(0.035, 0.055, 0.13)
	skm.sky_horizon_color = Color(0.24, 0.20, 0.26)
	skm.sky_curve = 0.12
	skm.ground_bottom_color = Color(0.02, 0.02, 0.04)
	skm.ground_horizon_color = Color(0.16, 0.14, 0.18)
	skm.sun_angle_max = 24.0
	skm.sun_curve = 0.08
	sky.sky_material = skm
	e.background_mode = Environment.BG_SKY
	e.sky = sky
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.42, 0.50, 0.66)
	e.ambient_light_energy = 0.85
	e.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	e.tonemap_exposure = 1.15
	e.tonemap_white = 1.6
	e.glow_enabled = true
	e.glow_intensity = 0.35
	e.glow_bloom = 0.05
	e.fog_enabled = true
	e.fog_light_color = Color(0.14, 0.14, 0.22)
	e.fog_density = 0.0022
	e.fog_sky_affect = 0.3
	e.adjustment_enabled = true
	e.adjustment_contrast = 1.05
	e.adjustment_saturation = 1.08
	e.adjustment_brightness = 1.02
	env_node.environment = e
	add_child(env_node)

	sun = DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-38, 142, 0)
	sun.light_energy = 2.6
	sun.light_color = Color(1.0, 0.96, 0.88)
	sun.shadow_enabled = true
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
	sun.directional_shadow_max_distance = 55.0
	sun.shadow_bias = 0.03
	sun.shadow_normal_bias = 1.1
	sun.shadow_blur = 1.1
	sun.shadow_opacity = 1.0
	add_child(sun)

func _quad_mesh(w: float, d: float) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	st.set_normal(Vector3.UP)
	var a := Vector3(-w * 0.5, 0, -d * 0.5)
	var b := Vector3(w * 0.5, 0, d * 0.5)
	var c := Vector3(w * 0.5, 0, -d * 0.5)
	var d2 := Vector3(-w * 0.5, 0, d * 0.5)
	st.set_uv(Vector2(0, 0))
	st.add_vertex(a)
	st.set_uv(Vector2(1, 1))
	st.add_vertex(b)
	st.set_uv(Vector2(1, 0))
	st.add_vertex(c)
	st.set_uv(Vector2(0, 0))
	st.add_vertex(a)
	st.set_uv(Vector2(0, 1))
	st.add_vertex(d2)
	st.set_uv(Vector2(1, 1))
	st.add_vertex(b)
	return st.commit()

func _make_ground() -> void:
	var m := Geo.mi(self, _quad_mesh(420.0, 420.0), Geo.mat(Color(0.15, 0.22, 0.14), 0.95), Vector3(0, -0.06, 0))
	m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF

const PITCH_SHADER := """
shader_type spatial;
render_mode cull_disabled, diffuse_burley, specular_schlick_ggx;
uniform vec3 grass_a : source_color = vec3(0.175, 0.400, 0.175);
uniform vec3 grass_b : source_color = vec3(0.215, 0.470, 0.205);
uniform vec3 line_col : source_color = vec3(0.88, 0.91, 0.88);
uniform vec3 dirt : source_color = vec3(0.42, 0.38, 0.26);
uniform float hl = 52.5;
uniform float hw = 34.0;
varying vec3 lp;
float band(float v, float w) { return 1.0 - smoothstep(w * 0.5, w * 0.5 + 0.06, abs(v)); }
void vertex() { lp = VERTEX; }
void fragment() {
	vec2 p = lp.xz;
	float s = step(0.5, fract(p.x / 10.5));
	vec3 col = mix(grass_a, grass_b, s);
	col *= 0.975 + 0.025 * step(0.5, fract(p.y / 7.0));
	float wear = smoothstep(44.0, 52.5, abs(p.x)) * 0.30 + smoothstep(27.0, 34.0, abs(p.y)) * 0.10;
	col = mix(col, dirt, clamp(wear, 0.0, 0.40));
	float n = fract(sin(dot(floor(p * 6.0), vec2(12.9898, 78.233))) * 43758.5453);
	col *= 0.95 + 0.10 * n;
	vec2 ax = abs(p);
	float l = 0.0;
	l = max(l, band(ax.y - hw, 0.13) * step(ax.x, hl));
	l = max(l, band(ax.x - hl, 0.13) * step(ax.y, hw));
	l = max(l, band(p.x, 0.13) * step(ax.y, hw));
	float dc = length(p);
	l = max(l, band(dc - 9.15, 0.13));
	l = max(l, 1.0 - smoothstep(0.12, 0.19, dc));
	l = max(l, band(ax.x - (hl - 16.5), 0.13) * step(ax.y, 20.16) * step(hl - 16.5, ax.x));
	l = max(l, band(ax.y - 20.16, 0.13) * step(hl - 16.5, ax.x) * step(ax.x, hl));
	l = max(l, band(ax.x - (hl - 5.5), 0.13) * step(ax.y, 9.16) * step(hl - 5.5, ax.x));
	l = max(l, band(ax.y - 9.16, 0.13) * step(hl - 5.5, ax.x) * step(ax.x, hl));
	l = max(l, 1.0 - smoothstep(0.12, 0.18, length(vec2(ax.x - (hl - 11.0), ax.y))));
	float arc = abs(length(vec2(ax.x - (hl - 11.0), ax.y)) - 9.15);
	l = max(l, band(arc, 0.13) * (1.0 - step(hl - 16.5, ax.x)));
	float cc = length(vec2(ax.x - hl, ax.y - hw));
	l = max(l, band(abs(cc - 1.0), 0.11) * step(cc, 1.15));
	col = mix(col, line_col, clamp(l, 0.0, 1.0));
	ALBEDO = col;
	ROUGHNESS = 0.93;
	SPECULAR = 0.10;
}
"""

func _make_pitch() -> void:
	var sh := Shader.new()
	sh.code = PITCH_SHADER
	var m := ShaderMaterial.new()
	m.shader = sh
	var node := Geo.mi(self, _quad_mesh(HL * 2.0 + 6.0, HW * 2.0 + 6.0), m, Vector3.ZERO)
	node.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF

const NET_SHADER := """
shader_type spatial;
render_mode cull_disabled, depth_draw_opaque, diffuse_burley;
uniform vec4 net_color : source_color = vec4(0.90, 0.93, 0.96, 1.0);
uniform float cell = 0.13;
uniform vec3 impact = vec3(9999.0);
uniform float impact_t = -99.0;
uniform float now = 0.0;
uniform float rip = 0.30;
void vertex() {
	float age = now - impact_t;
	if (age > 0.0 && age < 2.2) {
		float d = distance(VERTEX, impact);
		float amp = exp(-age * 2.0) * exp(-d * 0.5);
		VERTEX.z += sin(d * 6.0 - age * 15.0) * amp * rip;
	}
}
void fragment() {
	vec2 uv = UV / cell;
	vec2 f = abs(fract(uv) - 0.5);
	float a = 1.0 - smoothstep(0.40, 0.495, max(f.x, f.y));
	ALBEDO = net_color.rgb;
	ROUGHNESS = 0.9;
	ALPHA = a;
	ALPHA_SCISSOR_THRESHOLD = 0.4;
}
"""

func _net_piece(size: Vector2, pos: Vector3, rot: Vector3, nm: String = "") -> MeshInstance3D:
	var pm := PlaneMesh.new()
	pm.size = size
	pm.subdivide_width = 14
	pm.subdivide_depth = 14
	pm.orientation = PlaneMesh.FACE_Z
	var n := Geo.mi(self, pm, net_mat, pos, rot)
	n.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	if nm != "":
		n.name = nm
	return n

func _make_goals() -> void:
	var sh := Shader.new()
	sh.code = NET_SHADER
	net_mat = ShaderMaterial.new()
	net_mat.shader = sh
	var post := Color(0.95, 0.96, 0.98)
	for side in [-1.0, 1.0]:
		var gx: float = HL * side
		var dir: float = side
		Geo.cyl(self, 0.065, 0.065, 2.44, post, Vector3(gx, 1.22, -3.66), Vector3.ZERO, 10)
		Geo.cyl(self, 0.065, 0.065, 2.44, post, Vector3(gx, 1.22, 3.66), Vector3.ZERO, 10)
		Geo.cyl(self, 0.065, 0.065, 7.42, post, Vector3(gx, 2.44, 0), Vector3(90, 0, 0), 10)
		_net_piece(Vector2(7.32, 2.0), Vector3(gx + 1.9 * dir, 1.0, 0), Vector3(0, 90, 0), "net_back_" + str(int(side)))
		_net_piece(Vector2(1.9, 2.0), Vector3(gx + 0.95 * dir, 1.0, -3.66), Vector3.ZERO)
		_net_piece(Vector2(1.9, 2.0), Vector3(gx + 0.95 * dir, 1.0, 3.66), Vector3.ZERO)
		_net_piece(Vector2(7.32, 1.95), Vector3(gx + 0.95 * dir, 2.0, 0), Vector3(90, 0, 0))

func _make_stands() -> void:
	var step_h := 0.60
	var step_d := 1.55
	var rows := 15
	var col_a := Color(0.16, 0.18, 0.25)
	var col_b := Color(0.21, 0.23, 0.31)
	var crowd_xf: Array = []
	var crowd_col: Array = []
	var palette := [Color(0.24, 0.26, 0.32), Color(0.32, 0.34, 0.40), Color(0.15, 0.17, 0.22),
		Color(0.44, 0.14, 0.16), Color(0.17, 0.22, 0.36), Color(0.46, 0.47, 0.50),
		Color(0.30, 0.26, 0.20), Color(0.52, 0.46, 0.20)]
	var rng := RandomNumberGenerator.new()
	rng.seed = 20261212
	for side in [-1.0, 1.0]:
		for i in range(rows):
			var z: float = side * (HW + 5.4 + i * step_d)
			var y: float = 0.75 + i * step_h
			Geo.bx(self, Vector3(120.0, step_h, step_d + 0.05), col_a if i % 2 == 0 else col_b, Vector3(0, y, z))
			var x := -58.0
			while x < 58.0:
				if rng.randf() < 0.94 and fmod(absf(x), 13.0) > 1.3:
					crowd_xf.append(Vector3(x + rng.randf_range(-0.2, 0.2), y + step_h * 0.5 + 0.31, z - side * rng.randf_range(0.1, 0.5)))
					var pc: Color = palette[rng.randi_range(0, palette.size() - 1)]
					if rng.randf() < 0.30:
						pc = palette[0] if side > 0 else palette[2]
					crowd_col.append(pc)
				x += 0.50
		var ztop: float = side * (HW + 5.4 + rows * step_d)
		Geo.bx(self, Vector3(120.0, 9.0, 0.7), Color(0.17, 0.19, 0.26), Vector3(0, 0.75 + rows * step_h + 4.5, ztop + side * 0.4))
		Geo.bx(self, Vector3(124.0, 0.5, 20.0), Color(0.14, 0.16, 0.22), Vector3(0, 0.75 + rows * step_h + 9.2, side * (HW + 5.4 + rows * step_d * 0.5)))
		for cxp in [-40.0, 0.0, 40.0]:
			Geo.cyl(self, 0.28, 0.34, 9.0, Color(0.24, 0.26, 0.32), Vector3(cxp, 0.75 + rows * step_h + 4.5, ztop), Vector3.ZERO, 8)
	for side2 in [-1.0, 1.0]:
		for i in range(rows):
			var x2: float = side2 * (HL + 7.0 + i * step_d)
			var y2: float = 0.75 + i * step_h
			Geo.bx(self, Vector3(step_d + 0.05, step_h, 82.0), col_a if i % 2 == 0 else col_b, Vector3(x2, y2, 0))
			var z2 := -39.0
			while z2 < 39.0:
				if rng.randf() < 0.94 and fmod(absf(z2), 13.0) > 1.3:
					crowd_xf.append(Vector3(x2 - side2 * rng.randf_range(0.1, 0.5), y2 + step_h * 0.5 + 0.31, z2 + rng.randf_range(-0.2, 0.2)))
					crowd_col.append(palette[rng.randi_range(0, palette.size() - 1)])
				z2 += 0.50
		var xtop: float = side2 * (HL + 7.0 + rows * step_d)
		Geo.bx(self, Vector3(0.7, 9.0, 82.0), Color(0.17, 0.19, 0.26), Vector3(xtop + side2 * 0.4, 0.75 + rows * step_h + 4.5, 0))
		Geo.bx(self, Vector3(20.0, 0.5, 86.0), Color(0.14, 0.16, 0.22), Vector3(side2 * (HL + 7.0 + rows * step_d * 0.5), 0.75 + rows * step_h + 9.2, 0))
	var sh := Shader.new()
	sh.code = """
shader_type spatial;
render_mode cull_back, diffuse_burley;
void vertex() {
	float ph = MODEL_MATRIX[3].x * 0.9 + MODEL_MATRIX[3].z * 0.6;
	VERTEX.y += sin(TIME * 2.2 + ph) * 0.05;
}
void fragment() {
	ALBEDO = COLOR.rgb;
	ROUGHNESS = 0.9;
}
"""
	crowd_mat = ShaderMaterial.new()
	crowd_mat.shader = sh
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.use_colors = true
	mm.mesh = _crowd_body()
	mm.instance_count = crowd_xf.size()
	var mm2 := MultiMesh.new()
	mm2.transform_format = MultiMesh.TRANSFORM_3D
	mm2.mesh = _crowd_head()
	mm2.instance_count = crowd_xf.size()
	for i in range(crowd_xf.size()):
		var t := Transform3D(Basis(Vector3.UP, rng.randf_range(-0.5, 0.5)), crowd_xf[i])
		mm.set_instance_transform(i, t)
		mm.set_instance_color(i, crowd_col[i])
		mm2.set_instance_transform(i, t)
	var mmi := MultiMeshInstance3D.new()
	mmi.multimesh = mm
	mmi.material_override = crowd_mat
	mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mmi)
	var mmi2 := MultiMeshInstance3D.new()
	mmi2.multimesh = mm2
	mmi2.material_override = Geo.mat(Color(0.34, 0.25, 0.19), 0.92)
	mmi2.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mmi2)

func _crowd_body() -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var box := BoxMesh.new()
	box.size = Vector3(0.34, 0.46, 0.26)
	st.append_from(box, 0, Transform3D(Basis(), Vector3.ZERO))
	return st.commit()

func _crowd_head() -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var head := SphereMesh.new()
	head.radius = 0.098
	head.height = 0.22
	head.radial_segments = 8
	head.rings = 5
	st.append_from(head, 0, Transform3D(Basis(), Vector3(0, 0.34, 0)))
	return st.commit()

func _make_floodlights() -> void:
	var metal := Color(0.30, 0.32, 0.36)
	for sx in [-1.0, 1.0]:
		for sz in [-1.0, 1.0]:
			var base := Vector3(sx * 66.0, 0, sz * 46.0)
			Geo.cyl(self, 0.42, 0.62, 30.0, metal, base + Vector3(0, 15.0, 0), Vector3.ZERO, 10)
			Geo.bx(self, Vector3(11.0, 4.2, 1.1), Color(0.10, 0.11, 0.13), base + Vector3(0, 31.0, 0), Vector3(-18 * sz, 0, 12 * sx))
			for r in range(2):
				for c in range(5):
					var off := Vector3((c - 2) * 2.0, (r - 0.5) * 1.7, -0.62)
					var lamp := Geo.bx(self, Vector3(1.7, 1.4, 0.16), Color(1.0, 0.98, 0.90), base + Vector3(0, 31.0, 0) + off, Vector3(-18 * sz, 0, 12 * sx))
					lamp.material_override = Geo.mat(Color(1, 0.98, 0.9), 0.4, 0.0, Color(1.0, 0.96, 0.85), 6.0, true)
					lamp.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			var sp := SpotLight3D.new()
			sp.position = base + Vector3(0, 31.0, 0)
			sp.light_energy = 0.85
			sp.light_color = Color(1.0, 0.97, 0.92)
			sp.spot_range = 92.0
			sp.spot_angle = 34.0
			sp.spot_attenuation = 1.4
			sp.shadow_enabled = false
			add_child(sp)
			sp.look_at(Vector3(0, 0, 0), Vector3.UP)

func _make_boards() -> void:
	var texts := ["ZV FOOTBALL", "ZV UNITED", "احمد ايمن", "كورة مصر", "ZV SPORTS", "مصر", "ZV FOOTBALL", "اللعبة"]
	var idx := 0
	for side in [-1.0, 1.0]:
		var z: float = side * (HW + 2.6)
		var x := -46.0
		while x < 46.0:
			var rot := Vector3(0, 180, 0) if side > 0 else Vector3.ZERO
			var board := Geo.bx(self, Vector3(7.4, 1.1, 0.16), Color(0.08, 0.11, 0.20), Vector3(x, 0.5, z), rot)
			board.material_override = Geo.mat(Color(0.10, 0.14, 0.26), 0.5, 0.0, Color(0.10, 0.25, 0.55), 0.55)
			Geo.l3d(self, texts[idx % texts.size()], 240, Color(0.95, 0.97, 1.0), Vector3(x, 0.5, z - side * 0.12), Vector3(0, 0 if side > 0 else 180, 0), 800.0, "noto")
			idx += 1
			x += 7.6
	for side2 in [-1.0, 1.0]:
		var x2: float = side2 * (HL + 4.0)
		var z2 := -30.0
		while z2 < 30.0:
			var board2 := Geo.bx(self, Vector3(0.16, 1.1, 7.4), Color(0.08, 0.11, 0.20), Vector3(x2, 0.5, z2))
			board2.material_override = Geo.mat(Color(0.10, 0.14, 0.26), 0.5, 0.0, Color(0.35, 0.12, 0.45), 0.55)
			Geo.l3d(self, texts[idx % texts.size()], 240, Color(0.95, 0.97, 1.0), Vector3(x2 - side2 * 0.12, 0.5, z2), Vector3(0, -90 * side2, 0), 800.0, "noto")
			idx += 1
			z2 += 7.6

func _make_details() -> void:
	for sx in [-1.0, 1.0]:
		for sz in [-1.0, 1.0]:
			Geo.cyl(self, 0.03, 0.03, 1.5, Color(0.95, 0.95, 0.95), Vector3(sx * HL, 0.75, sz * HW), Vector3.ZERO, 6)
			Geo.bx(self, Vector3(0.5, 0.35, 0.02), Color(0.95, 0.75, 0.15), Vector3(sx * HL - 0.25 * sx, 1.35, sz * HW))
	for i in range(2):
		var bpos := Vector3(-14.0 + i * 28.0, 0.0, -HW - 4.2)
		Geo.bx(self, Vector3(9.0, 0.35, 2.2), Color(0.10, 0.12, 0.18), bpos + Vector3(0, 0.18, 0))
		Geo.bx(self, Vector3(9.4, 0.18, 2.6), Color(0.14, 0.16, 0.22), bpos + Vector3(0, 2.5, 0))
		for cx in [-4.0, 0.0, 4.0]:
			Geo.cyl(self, 0.06, 0.06, 2.4, Color(0.20, 0.22, 0.26), bpos + Vector3(cx, 1.3, 1.1), Vector3.ZERO, 6)
	var zsign: float = -(HW + 5.4 + 15.0 * 1.55 + 1.2)
	Geo.l3d(self, "ZV FOOTBALL", 240, Color(0.98, 0.82, 0.30), Vector3(0, 15.2, zsign), Vector3.ZERO, 900.0, "cairo")
	Geo.l3d(self, "استاد النصر", 150, Color(0.92, 0.95, 1.0), Vector3(0, 12.4, zsign), Vector3.ZERO, 700.0, "noto")

func tick(dt: float) -> void:
	now += dt
	if net_mat != null:
		net_mat.set_shader_parameter("now", now)

func net_impact(world_pos: Vector3) -> void:
	if net_mat == null:
		return
	var back: MeshInstance3D = get_node_or_null("net_back_1")
	var local := world_pos
	if back != null:
		local = back.global_transform.affine_inverse() * world_pos
	net_mat.set_shader_parameter("impact", local)
	net_mat.set_shader_parameter("impact_t", now)
