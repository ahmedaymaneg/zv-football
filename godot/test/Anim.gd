extends Node

var outdir := "/tmp/shots"

func wait(s: float) -> void:
	await get_tree().create_timer(s).timeout

func shot(nm: String) -> void:
	await RenderingServer.frame_post_draw
	var img := get_viewport().get_texture().get_image()
	img.save_png(outdir + "/" + nm + ".png")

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
	for i in range(30):
		m.sim_step(1.0 / 60.0)
	var rig: Rig = m.ps[9]["rig"]
	var pp: Vector3 = m.ps[9]["pos"]
	m.cam_mode = "none"
	m.cam.position = pp + Vector3(3.1, 1.2, 1.4)
	m.cam.look_at(pp + Vector3(0, 1.0, 0), Vector3.UP)
	m.cam.fov = 38.0
	# run cycle: eight phases
	rig.set_state("run")
	for i in range(8):
		rig.phase = TAU * float(i) / 8.0
		rig.speed = 6.0
		rig.lean = 0.18
		rig._apply()
		await wait(0.12)
		await shot("run" + str(i))
	# kick: eight phases of the 0.65s cycle
	for i in range(8):
		rig.set_state("kick")
		rig.st_t = 0.65 * float(i) / 8.0
		rig._apply()
		await wait(0.12)
		await shot("kick" + str(i))
	# dive
	for i in range(6):
		rig.set_state("dive", 1.0)
		rig.st_t = 0.75 * float(i) / 6.0
		rig._apply()
		await wait(0.12)
		await shot("dive" + str(i))
	print("ANIM DONE")
	get_tree().quit()
