extends Node

var outdir := "/tmp/shots"
var main: Node

func wait(s: float) -> void:
	await get_tree().create_timer(s).timeout

func shot(nm: String) -> void:
	await RenderingServer.frame_post_draw
	var img := get_viewport().get_texture().get_image()
	img.save_png(outdir + "/" + nm + ".png")
	print("SHOT ", nm, " ", img.get_width(), "x", img.get_height())

func _ready() -> void:
	DirAccess.make_dir_recursive_absolute(outdir)
	main = load("res://scenes/Main.tscn").instantiate()
	add_child(main)
	await wait(1.0)
	await shot("home")
	main.ui._show("store")
	await wait(0.4)
	await shot("store")
	main.ui._show("squad")
	await wait(0.4)
	await shot("squad")
	main.ui._show("tactics")
	await wait(0.4)
	await shot("tactics")
	main.ui._show("home")
	main._go_match()
	await wait(0.5)
	var m: Match = main.game
	m.manual = true
	m.state = "play"
	m.state_t = 0.0
	var found := 0
	var guard := 0
	while guard < 4000 and found < 3:
		guard += 1
		m.sim_step(1.0 / 60.0)
		if guard > 240 and m.state == "play":
			var bp: Vector3 = m.ball.position
			var near := 0
			for p in m.ps:
				if (p["pos"] as Vector3).distance_to(Vector3(bp.x, 0, bp.z)) < 12.0:
					near += 1
			if near >= 4 and absf(bp.x) < 22.0 and bp.y < 2.0:
				found += 1
				await wait(0.35)
				await shot("action" + str(found))
	print("SIM DONE guard=", guard, " score ", m.score_home, "-", m.score_away, " clock ", m.clock_text())
	m.clock = 5390.0
	m.half = 2
	var g2 := 0
	while m.state != "fulltime" and g2 < 600:
		g2 += 1
		m.sim_step(1.0 / 60.0)
	await wait(3.6)
	await shot("fulltime")
	get_tree().quit()
