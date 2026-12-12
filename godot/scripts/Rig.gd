class_name Rig
extends Node3D

# A footballer built from primitives and lofted meshes, posed by code.
# Model faces +Z. Root sits at the feet.

var club: Dictionary
var player: Dictionary
var keeper := false

var body: Node3D
var hips: Node3D
var chest: Node3D
var head: Node3D
var sh_l: Node3D
var sh_r: Node3D
var el_l: Node3D
var el_r: Node3D
var th_l: Node3D
var th_r: Node3D
var kn_l: Node3D
var kn_r: Node3D
var ft_l: Node3D
var ft_r: Node3D
var num_label: Label3D
var name_label: Label3D

var st := "idle"
var st_t := 0.0
var phase := 0.0
var speed := 0.0
var heading := 0.0
var lean := 0.0
var dive_dir := 1.0
var celebrate_kind := 0

const HIP_Y := 0.90

func setup(c: Dictionary, p: Dictionary, is_keeper: bool = false) -> void:
	club = c
	player = p
	keeper = is_keeper
	var shirt: Color = c["shirt"]
	var shirt2: Color = c["shirt2"]
	var shorts_c: Color = c["shorts"]
	var socks_c: Color = c["socks"]
	var trim: Color = c["trim"]
	if keeper:
		shirt = Color(0.10, 0.62, 0.35)
		shirt2 = Color(0.10, 0.62, 0.35)
		shorts_c = Color(0.07, 0.42, 0.25)
		socks_c = Color(0.07, 0.42, 0.25)
		trim = Color(0.92, 0.96, 0.94)
	var skin_pool := [Color(0.86, 0.68, 0.52), Color(0.74, 0.55, 0.40), Color(0.58, 0.41, 0.29), Color(0.44, 0.30, 0.21)]
	var hair_pool := [Color(0.07, 0.05, 0.05), Color(0.13, 0.09, 0.06), Color(0.30, 0.19, 0.10), Color(0.55, 0.42, 0.22)]
	var hh: int = absi(hash(String(p.get("name", "X")) + String(c["id"])))
	var skin: Color = skin_pool[hh % skin_pool.size()]
	var hair_c: Color = hair_pool[(hh / 7) % hair_pool.size()]
	var boot_c: Color = Color(0.06, 0.06, 0.08) if (hh / 13) % 3 != 0 else Color(0.92, 0.93, 0.95)
	var kit_mat := StandardMaterial3D.new()
	kit_mat.albedo_texture = Data.kit_texture(c) if not keeper else null
	kit_mat.albedo_color = shirt
	kit_mat.roughness = 0.78
	kit_mat.specular_mode = BaseMaterial3D.SPECULAR_SCHLICK_GGX

	# soft contact shadow so the player reads as standing on the pitch
	var blob_mat := StandardMaterial3D.new()
	blob_mat.albedo_texture = Geo.blob_tex()
	blob_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	blob_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	blob_mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	blob_mat.depth_draw_mode = BaseMaterial3D.DEPTH_DRAW_DISABLED
	var bq := QuadMesh.new()
	bq.size = Vector2(1.25, 0.85)
	var blob := Geo.mi(self, bq, blob_mat, Vector3(0, 0.022, 0.02), Vector3(-90, 0, 0))
	blob.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	body = Node3D.new()
	add_child(body)
	hips = Node3D.new()
	hips.position = Vector3(0, HIP_Y, 0)
	body.add_child(hips)

	# shorts
	Geo.loft(hips, [Vector4(-0.26, 0.150, 0.108, 0.85), Vector4(-0.18, 0.172, 0.120, 0.85),
		Vector4(-0.06, 0.190, 0.134, 0.85), Vector4(0.04, 0.188, 0.132, 0.85), Vector4(0.10, 0.170, 0.118, 0.9)], 18, shorts_c)
	# torso
	chest = Node3D.new()
	chest.position = Vector3(0, 0.06, 0)
	hips.add_child(chest)
	var torso := Geo.loft(chest, [Vector4(0.00, 0.160, 0.108, 0.85), Vector4(0.10, 0.168, 0.112, 0.85),
		Vector4(0.22, 0.196, 0.126, 0.85), Vector4(0.33, 0.204, 0.118, 0.85),
		Vector4(0.40, 0.178, 0.102, 0.85), Vector4(0.44, 0.098, 0.078, 0.9)], 18, shirt)
	torso.material_override = kit_mat
	# collar
	Geo.cyl(chest, 0.062, 0.070, 0.03, trim, Vector3(0, 0.445, 0), Vector3.ZERO, 16)
	# neck + head
	Geo.cyl(chest, 0.048, 0.055, 0.10, skin, Vector3(0, 0.485, 0), Vector3.ZERO, 12)
	head = Node3D.new()
	head.position = Vector3(0, 0.545, 0)
	chest.add_child(head)
	Geo.sph(head, 0.104, skin, Vector3(0, 0.108, 0.004), Vector3(1.0, 1.10, 1.03))
	Geo.sph(head, 0.090, skin, Vector3(0, 0.062, 0.014), Vector3(0.94, 0.80, 1.0))
	Geo.sph(head, 0.025, skin, Vector3(-0.100, 0.108, 0.004), Vector3(0.55, 1.0, 0.85))
	Geo.sph(head, 0.025, skin, Vector3(0.100, 0.108, 0.004), Vector3(0.55, 1.0, 0.85))
	Geo.sph(head, 0.013, Color(0.96, 0.97, 0.99), Vector3(-0.035, 0.126, 0.096), Vector3(1.0, 0.9, 0.6))
	Geo.sph(head, 0.013, Color(0.96, 0.97, 0.99), Vector3(0.035, 0.126, 0.096), Vector3(1.0, 0.9, 0.6))
	Geo.sph(head, 0.009, Color(0.06, 0.05, 0.05), Vector3(-0.035, 0.126, 0.104), Vector3(1.0, 1.0, 0.5))
	Geo.sph(head, 0.009, Color(0.06, 0.05, 0.05), Vector3(0.035, 0.126, 0.104), Vector3(1.0, 1.0, 0.5))
	Geo.bx(head, Vector3(0.036, 0.009, 0.010), hair_c, Vector3(-0.036, 0.150, 0.098))
	Geo.bx(head, Vector3(0.036, 0.009, 0.010), hair_c, Vector3(0.036, 0.150, 0.098))
	Geo.cyl(head, 0.007, 0.019, 0.032, skin, Vector3(0, 0.090, 0.102), Vector3(78, 0, 0), 8)
	Geo.bx(head, Vector3(0.030, 0.008, 0.008), Color(0.55, 0.28, 0.26), Vector3(0, 0.046, 0.100))
	Geo.sph(head, 0.104, hair_c, Vector3(0, 0.150, -0.014), Vector3(1.03, 0.66, 1.02))
	Geo.sph(head, 0.092, hair_c, Vector3(0, 0.156, 0.038), Vector3(1.0, 0.42, 0.86))
	Geo.sph(head, 0.080, hair_c, Vector3(0, 0.098, -0.064), Vector3(1.02, 0.82, 0.58))
	# shoulders and arms
	sh_l = Node3D.new()
	sh_l.position = Vector3(-0.198, 0.375, 0)
	chest.add_child(sh_l)
	sh_r = Node3D.new()
	sh_r.position = Vector3(0.198, 0.375, 0)
	chest.add_child(sh_r)
	for side in [sh_l, sh_r]:
		Geo.sph(side, 0.070, shirt if not keeper else shirt, Vector3.ZERO)
		Geo.cyl(side, 0.068, 0.052, 0.15, shirt if not keeper else shirt, Vector3(0, -0.075, 0), Vector3.ZERO, 12)
		Geo.cyl(side, 0.048, 0.042, 0.16, skin, Vector3(0, -0.20, 0), Vector3.ZERO, 12)
	el_l = Node3D.new()
	el_l.position = Vector3(0, -0.28, 0)
	sh_l.add_child(el_l)
	el_r = Node3D.new()
	el_r.position = Vector3(0, -0.28, 0)
	sh_r.add_child(el_r)
	for side in [el_l, el_r]:
		Geo.cyl(side, 0.042, 0.034, 0.24, skin, Vector3(0, -0.12, 0), Vector3.ZERO, 12)
		Geo.sph(side, 0.048, Color(0.90, 0.92, 0.95) if keeper else skin, Vector3(0, -0.255, 0.005), Vector3(0.9, 1.05, 0.8))
	# legs
	th_l = Node3D.new()
	th_l.position = Vector3(-0.095, -0.02, 0)
	hips.add_child(th_l)
	th_r = Node3D.new()
	th_r.position = Vector3(0.095, -0.02, 0)
	hips.add_child(th_r)
	for side in [th_l, th_r]:
		Geo.cyl(side, 0.088, 0.066, 0.42, skin, Vector3(0, -0.21, 0), Vector3.ZERO, 14)
	kn_l = Node3D.new()
	kn_l.position = Vector3(0, -0.42, 0)
	th_l.add_child(kn_l)
	kn_r = Node3D.new()
	kn_r.position = Vector3(0, -0.42, 0)
	th_r.add_child(kn_r)
	for side in [kn_l, kn_r]:
		Geo.cyl(side, 0.062, 0.044, 0.40, socks_c, Vector3(0, -0.20, 0), Vector3.ZERO, 14)
		Geo.cyl(side, 0.064, 0.062, 0.045, trim, Vector3(0, -0.025, 0), Vector3.ZERO, 14)
	ft_l = Node3D.new()
	ft_l.position = Vector3(0, -0.40, 0)
	kn_l.add_child(ft_l)
	ft_r = Node3D.new()
	ft_r.position = Vector3(0, -0.40, 0)
	kn_r.add_child(ft_r)
	for side in [ft_l, ft_r]:
		Geo.bx(side, Vector3(0.10, 0.062, 0.24), boot_c, Vector3(0, -0.038, 0.045))
		Geo.bx(side, Vector3(0.104, 0.018, 0.25), Color(0.10, 0.10, 0.12), Vector3(0, -0.066, 0.045))
		Geo.sph(side, 0.05, boot_c, Vector3(0, -0.03, 0.15), Vector3(0.95, 0.6, 1.0))
	# shirt number and name on the back
	num_label = Geo.l3d(chest, str(p.get("num", 9)), 96, trim, Vector3(0, 0.235, -0.128), Vector3(0, 180, 0), 800.0, "noto")
	num_label.pixel_size = 0.00105
	name_label = Geo.l3d(chest, String(p.get("name", "PLAYER")), 34, trim, Vector3(0, 0.365, -0.112), Vector3(0, 180, 0), 700.0, "noto")
	name_label.pixel_size = 0.0009

func set_state(s: String, d: float = 0.0) -> void:
	if st != s:
		st = s
		st_t = 0.0
		if s == "dive":
			dive_dir = d
		elif s == "celebrate":
			celebrate_kind = absi(hash(str(st_t) + str(player.get("num", 1)))) % 3

func face_dir(d: Vector3) -> void:
	if d.length_squared() > 0.0001:
		heading = atan2(d.x, d.z)
		rotation.y = heading

func tick(dt: float, move_speed: float) -> void:
	st_t += dt
	if st == "dive" and st_t > 0.95:
		set_state("idle")
	elif st == "kick" and st_t > 0.62:
		set_state("idle")
	elif st == "tackle" and st_t > 1.3:
		set_state("idle")
	elif st == "header" and st_t > 0.95:
		set_state("idle")
	elif st == "fall" and st_t > 1.4:
		set_state("idle")
	elif st == "throw" and st_t > 0.95:
		set_state("idle")
	speed = move_speed
	var target_lean := 0.0
	if st == "run" or st == "sprint":
		target_lean = clampf(move_speed * 0.045, 0.0, 0.20)
		phase += dt * (3.0 + move_speed * 0.9) * 1.7
	lean = lerpf(lean, target_lean, minf(1.0, dt * 8.0))
	_apply()

func _rot(n: Node3D, x: float, y: float, z: float) -> void:
	n.rotation = Vector3(deg_to_rad(x), deg_to_rad(y), deg_to_rad(z))

func _apply() -> void:
	var bob := 0.0
	var hip_twist := 0.0
	var arm_sw := 0.0
	var arm_bend := -12.0
	var thigh_l := 0.0
	var thigh_r := 0.0
	var knee_l := 6.0
	var knee_r := 6.0
	var foot_l := 0.0
	var foot_r := 0.0
	var head_x := 0.0
	var head_y := 0.0
	var chest_x := lean * 40.0
	var chest_y := 0.0
	var body_y := 0.0
	var body_roll := 0.0
	var body_pitch := 0.0
	var sh_l_x := 0.0
	var sh_r_x := 0.0
	var sh_l_z := 8.0
	var sh_r_z := -8.0

	match st:
		"idle":
			var br := sin(st_t * 2.2)
			chest_x += br * 1.5
			bob = br * 0.008
			sh_l_x = br * 4.0
			sh_r_x = -br * 4.0
			thigh_l = 2.0
			thigh_r = -2.0
			knee_l = 8.0
			knee_r = 8.0
			head_y = sin(st_t * 0.7) * 8.0
		"run", "sprint":
			var amp: float = 1.0 if st == "run" else 1.3
			var sw := sin(phase)
			var cw := cos(phase)
			thigh_r = -40.0 * amp * sw
			thigh_l = 40.0 * amp * sw
			knee_r = 14.0 + 76.0 * amp * maxf(0.0, -cw)
			knee_l = 14.0 + 76.0 * amp * maxf(0.0, cw)
			foot_r = -15.0 * sw
			foot_l = 15.0 * sw
			arm_sw = 52.0 * amp
			sh_r_x = arm_sw * sw
			sh_l_x = -arm_sw * sw
			sh_l_z = 13.0
			sh_r_z = -13.0
			arm_bend = -86.0
			hip_twist = -9.0 * sw
			chest_y = 10.0 * sw
			head_y = -7.0 * sw
			bob = absf(cos(phase)) * 0.05 * amp
			head_x = -5.0
		"kick":
			var t := st_t
			if t < 0.12:
				var k: float = t / 0.12
				thigh_r = lerpf(0.0, 44.0, k)
				knee_r = lerpf(10.0, 94.0, k)
				chest_x -= 9.0 * k
				chest_y -= 13.0 * k
				sh_l_x = -36.0 * k
				sh_r_x = 22.0 * k
			elif t < 0.22:
				var k2: float = (t - 0.12) / 0.10
				thigh_r = lerpf(44.0, -66.0, k2)
				knee_r = lerpf(94.0, 4.0, k2)
				chest_x += 17.0 * k2
				chest_y += 15.0 * k2
				sh_l_x = lerpf(-36.0, 18.0, k2)
				sh_r_x = lerpf(22.0, -14.0, k2)
			else:
				var k3: float = clampf((t - 0.22) / 0.40, 0.0, 1.0)
				thigh_r = lerpf(-66.0, 0.0, k3)
				knee_r = lerpf(4.0, 10.0, k3)
				chest_x = lerpf(17.0, 0.0, k3)
				chest_y = lerpf(15.0, 0.0, k3)
				sh_l_x = lerpf(18.0, 0.0, k3)
				sh_r_x = lerpf(-14.0, 0.0, k3)
			thigh_l = -9.0
			knee_l = 17.0
			bob = -0.035 * sin(minf(1.0, t / 0.22) * PI)
		"pass":
			var t4 := st_t
			var k4: float = clampf(t4 / 0.35, 0.0, 1.0)
			thigh_r = sin(k4 * PI) * 26.0
			knee_r = 26.0 + sin(k4 * PI) * 20.0
			chest_x += sin(k4 * PI) * 6.0
			thigh_l = -4.0
			knee_l = 12.0
			sh_l_x = -20.0 * sin(k4 * PI)
		"header":
			var t5 := st_t
			if t5 < 0.18:
				var k5: float = t5 / 0.18
				bob = -0.10 * k5
				knee_l = 20.0 + 30.0 * k5
				knee_r = 20.0 + 30.0 * k5
				chest_x -= 12.0 * k5
			elif t5 < 0.55:
				var k6: float = (t5 - 0.18) / 0.37
				body_y = sin(k6 * PI) * 0.52
				chest_x -= 16.0 * sin(k6 * PI)
				head_x = -20.0 * sin(k6 * PI) + 24.0 * sin(k6 * PI * 1.6)
				knee_l = 34.0 - 20.0 * sin(k6 * PI)
				knee_r = 34.0 - 20.0 * sin(k6 * PI)
				sh_l_z = 8.0 + 40.0 * sin(k6 * PI)
				sh_r_z = -8.0 - 40.0 * sin(k6 * PI)
			else:
				var k7: float = clampf((t5 - 0.55) / 0.35, 0.0, 1.0)
				body_y = lerpf(0.0, 0.0, k7)
				knee_l = lerpf(14.0, 8.0, k7)
				knee_r = lerpf(14.0, 8.0, k7)
		"tackle":
			var t6 := st_t
			if t6 < 0.9:
				var k8: float = clampf(t6 / 0.18, 0.0, 1.0)
				body_y = -0.62 * k8
				body_pitch = -72.0 * k8
				thigh_r = lerpf(0.0, -18.0, k8)
				thigh_l = lerpf(0.0, 30.0, k8)
				knee_r = lerpf(6.0, 4.0, k8)
				knee_l = lerpf(6.0, 62.0, k8)
				sh_l_x = -70.0 * k8
				sh_r_x = 40.0 * k8
			else:
				var k9: float = clampf((t6 - 0.9) / 0.35, 0.0, 1.0)
				body_y = -0.62 * (1.0 - k9)
				body_pitch = -72.0 * (1.0 - k9)
				thigh_l = lerpf(30.0, 0.0, k9)
				knee_l = lerpf(62.0, 8.0, k9)
		"dive":
			var t7 := st_t
			var k10: float = clampf(t7 / 0.26, 0.0, 1.0)
			var k11: float = clampf((t7 - 0.26) / 0.50, 0.0, 1.0)
			body_roll = -74.0 * k10 * dive_dir
			body_y = 0.14 * sin(k10 * PI * 0.8) - 0.22 * k11
			body_pitch = -12.0 * k10
			sh_l_z = 8.0 + 86.0 * k10
			sh_r_z = -8.0 - 86.0 * k10
			sh_l_x = -48.0 * k10
			sh_r_x = -44.0 * k10
			arm_bend = -18.0
			thigh_l = -24.0 * k10
			thigh_r = -4.0 * k10
			knee_l = 10.0 + 34.0 * k10
			knee_r = 10.0 + 48.0 * k10
		"celebrate":
			var t8 := st_t
			var bounce: float = absf(sin(t8 * 5.0))
			body_y = bounce * 0.16
			sh_l_x = -150.0 - bounce * 20.0
			sh_r_x = -150.0 - bounce * 20.0
			sh_l_z = 22.0
			sh_r_z = -22.0
			arm_bend = -20.0
			head_x = -12.0
			thigh_l = -8.0
			thigh_r = 8.0
			knee_l = 10.0 + bounce * 22.0
			knee_r = 10.0 + bounce * 22.0
			chest_x = -6.0
			if celebrate_kind == 1:
				rotation.y = heading + sin(t8 * 3.0) * 0.6
			elif celebrate_kind == 2:
				sh_l_x = -40.0
				sh_r_x = -170.0
				head_y = 14.0
		"throw":
			var t9 := st_t
			var k12: float = clampf(t9 / 0.5, 0.0, 1.0)
			sh_l_x = lerpf(-160.0, -30.0, k12)
			sh_r_x = lerpf(-160.0, -30.0, k12)
			sh_l_z = 16.0
			sh_r_z = -16.0
			chest_x = -10.0 + 26.0 * k12
			knee_l = 10.0
			knee_r = 10.0
		"fall":
			body_pitch = -70.0
			body_y = -0.55
			sh_l_z = 40.0
			sh_r_z = -40.0
			knee_l = 30.0
			knee_r = 20.0

	hips.position = Vector3(0, HIP_Y + bob, 0)
	body.position = Vector3(0, body_y, 0)
	body.rotation = Vector3(deg_to_rad(body_pitch), 0, deg_to_rad(body_roll))
	_rot(chest, chest_x, chest_y + hip_twist, 0)
	_rot(head, head_x, head_y, 0)
	_rot(th_l, thigh_l, 0, 0)
	_rot(th_r, thigh_r, 0, 0)
	_rot(kn_l, knee_l, 0, 0)
	_rot(kn_r, knee_r, 0, 0)
	_rot(ft_l, foot_l, 0, 0)
	_rot(ft_r, foot_r, 0, 0)
	_rot(sh_l, sh_l_x, 0, sh_l_z)
	_rot(sh_r, sh_r_x, 0, sh_r_z)
	_rot(el_l, arm_bend, 0, 0)
	_rot(el_r, arm_bend, 0, 0)
