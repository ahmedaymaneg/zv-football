extends Node

var outdir := "/tmp/shots"

func wait(s: float) -> void:
	await get_tree().create_timer(s).timeout

func shot(nm: String) -> void:
	await RenderingServer.frame_post_draw
	var img := get_viewport().get_texture().get_image()
	img.save_png(outdir + "/" + nm + ".png")
	print("SHOT ", nm)

func _ready() -> void:
	DirAccess.make_dir_recursive_absolute(outdir)
	var main: Node = load("res://scenes/Main.tscn").instantiate()
	add_child(main)
	await wait(0.6)
	main.ui.visible = false
	main._go_match()
	await wait(0.4)
	var m: Match = main.game
	m.manual = true
	m.state = "play"
	m.state_t = 0.0
	var found := 0
	var guard := 0
	while guard < 3000 and found < 2:
		guard += 1
		m.sim_step(1.0 / 60.0)
		if guard > 200 and m.state == "play":
			var bp: Vector3 = m.ball.position
			var near := 0
			for p in m.ps:
				if (p["pos"] as Vector3).distance_to(Vector3(bp.x, 0, bp.z)) < 11.0:
					near += 1
			if near >= 4 and absf(bp.x) < 20.0:
				found += 1
				await wait(0.4)
				await shot("m" + str(found))
	# a wide look at the stadium
	m.cam_mode = "broadcast"
	m.cam_pos = Vector3(0, 26, 74)
	m.cam_look = Vector3(0, 0, 0)
	m.cam.position = m.cam_pos
	m.cam.look_at(Vector3(0, 0, 0), Vector3.UP)
	await wait(0.4)
	await shot("wide")
	print("DONE score ", m.score_home, "-", m.score_away)
	get_tree().quit()
