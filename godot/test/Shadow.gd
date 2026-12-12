extends Node

func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	var mode := 1
	if args.size() > 0:
		mode = int(args[0])
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color(0.1, 0.12, 0.2)
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.3, 0.35, 0.5)
	e.ambient_light_energy = 0.5
	env.environment = e
	add_child(env)
	var plane := MeshInstance3D.new()
	var pm := PlaneMesh.new()
	pm.size = Vector2(40, 40)
	plane.mesh = pm
	plane.material_override = Geo.mat(Color(0.5, 0.5, 0.5), 0.9)
	add_child(plane)
	var box := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = Vector3(1.5, 1.5, 1.5)
	box.mesh = bm
	box.position = Vector3(0, 2.0, 0)
	box.material_override = Geo.mat(Color(0.9, 0.3, 0.3), 0.7)
	add_child(box)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-38, 142, 0)
	sun.light_energy = 2.5
	sun.shadow_enabled = true
	match mode:
		1:
			sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
			sun.directional_shadow_max_distance = 60.0
		2:
			sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
			sun.directional_shadow_max_distance = 60.0
		3:
			sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
			sun.shadow_bias = 0.0
			sun.shadow_normal_bias = 0.0
			sun.shadow_blur = 0.0
	add_child(sun)
	var cam := Camera3D.new()
	cam.position = Vector3(0, 6, 12)
	cam.look_at(Vector3(0, 1.2, 0), Vector3.UP)
	cam.fov = 45
	add_child(cam)
	cam.current = true
	await get_tree().create_timer(0.5).timeout
	await RenderingServer.frame_post_draw
	var img := get_viewport().get_texture().get_image()
	img.save_png("/tmp/shots/shadow" + str(mode) + ".png")
	print("SHOT shadow", mode)
	get_tree().quit()
