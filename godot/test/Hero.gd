extends Node

var outdir := "/tmp/shots"

func wait(s: float) -> void:
	await get_tree().create_timer(s).timeout

func shot(nm: String) -> void:
	await RenderingServer.frame_post_draw
	var img := get_viewport().get_texture().get_image()
	img.save_png(outdir + "/" + nm + ".png")
	print("SHOT ", nm)

func look(m: Match, pos: Vector3, at: Vector3, fov: float) -> void:
	m.cam.position = pos
	m.cam.look_at(at, Vector3.UP)
	m.cam.fov = fov

func _ready() -> void:
	DirAccess.make_dir_recursive_absolute(outdir)
	var main: Node = load("res://scenes/Main.tscn").instantiate()
	add_child(main)
	await wait(0.5)
	main.ui.visible = false
	main._go_match()
	await wait(0.4)
	var m: Match = main.game
	m.manual = true
	m.state = "play"
	for i in range(90):
		m.sim_step(1.0 / 60.0)
	var p: Dictionary = m.ps[9]
	var pp: Vector3 = p["pos"]
	# front three-quarter close-up
	m.cam_mode = "none"
	look(m, pp + Vector3(2.0, 1.35, 2.4), pp + Vector3(0, 1.05, 0), 34.0)
	await wait(0.4)
	await shot("hero_front")
	# back close-up: number and name
	look(m, pp + Vector3(-1.9, 1.5, -2.5), pp + Vector3(0, 1.15, 0), 34.0)
	await wait(0.4)
	await shot("hero_back")
	# broadcast action
	look(m, Vector3(pp.x * 0.9, 13.0, 49.0), Vector3(pp.x, 4.2, 0), 31.0)
	await wait(0.4)
	await shot("hero_broadcast")
	# stadium wide from the main stand
	look(m, Vector3(-6, 26, 62), Vector3(0, 2, -6), 44.0)
	await wait(0.4)
	await shot("hero_wide")
	print("DONE")
	get_tree().quit()
