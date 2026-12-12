class_name Ball
extends Node3D

var vel := Vector3.ZERO
var spin := Vector3.ZERO
var flight := false
var target := Vector3.ZERO
var power := 0.0
var curve := 0.0
var mesh: MeshInstance3D
var trail: Array = []
var _trail_mesh: MeshInstance3D

const R := 0.11

func _ready() -> void:
	var tex := _ball_texture()
	var m := StandardMaterial3D.new()
	m.albedo_texture = tex
	m.roughness = 0.42
	m.specular_mode = BaseMaterial3D.SPECULAR_SCHLICK_GGX
	mesh = Geo.sph(self, R, Color.WHITE, Vector3.ZERO, Vector3.ONE, 0.4)
	mesh.material_override = m

static func _ball_texture() -> ImageTexture:
	var key := "ball_tex"
	if Geo._meshes.has(key):
		return Geo._meshes[key]
	var s := 96
	var img := Image.create(s, s, false, Image.FORMAT_RGB8)
	img.fill(Color(0.96, 0.97, 0.98))
	var spots := [Vector2(0.5, 0.5), Vector2(0.5, 0.0), Vector2(0.5, 1.0), Vector2(0.0, 0.5), Vector2(1.0, 0.5), Vector2(0.18, 0.22), Vector2(0.82, 0.22), Vector2(0.18, 0.78), Vector2(0.82, 0.78)]
	for sp in spots:
		var c: Vector2 = sp
		var r := 9.0
		for y in range(s):
			for x in range(s):
				var d := Vector2(float(x) / s, float(y) / s) - c
				if d.length() < float(r) / float(s):
					img.set_pixel(x, y, Color(0.07, 0.08, 0.10))
	var tex := ImageTexture.create_from_image(img)
	Geo._meshes[key] = tex
	return tex

func reset(pos: Vector3) -> void:
	position = pos
	vel = Vector3.ZERO
	flight = false
	curve = 0.0
	power = 0.0

func kick(dir: Vector3, speed: float, loft: float, curve_amount: float = 0.0) -> void:
	vel = dir.normalized() * speed
	vel.y = loft
	curve = curve_amount
	flight = true
	power = speed

func step(dt: float) -> void:
	if flight:
		vel.y -= 18.0 * dt
		if absf(curve) > 0.01:
			var side := Vector3(-vel.z, 0, vel.x).normalized()
			vel += side * curve * dt
			curve *= 1.0 - 1.6 * dt
		position += vel * dt
		if position.y < R:
			position.y = R
			vel.y = -vel.y * 0.62
			vel.x *= 0.86
			vel.z *= 0.86
			if absf(vel.y) < 1.2:
				vel.y = 0.0
		var flat := Vector3(vel.x, 0, vel.z)
		if flat.length() > 0.3:
			mesh.rotate(Vector3(flat.z, 0, -flat.x).normalized(), flat.length() * dt / R)
	else:
		position.y = R
		vel = vel.lerp(Vector3.ZERO, minf(1.0, dt * 6.0))
		if vel.length() > 0.4:
			var flat2 := Vector3(vel.x, 0, vel.z)
			mesh.rotate(Vector3(flat2.z, 0, -flat2.x).normalized(), flat2.length() * dt / R)
			position += Vector3(vel.x, 0, vel.z) * dt
