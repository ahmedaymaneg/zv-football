extends Node

var world: Node3D
var ui: UI
var hud: Hud
var hud_layer: CanvasLayer
var sfx: Sfx
var game: Match
var opponent := "liv"
var formation := "4-3-3"

func _ready() -> void:
	randomize()
	sfx = Sfx.new()
	add_child(sfx)
	world = Node3D.new()
	add_child(world)
	var cl := CanvasLayer.new()
	cl.layer = 1
	add_child(cl)
	hud_layer = CanvasLayer.new()
	hud_layer.layer = 2
	add_child(hud_layer)
	ui = UI.new()
	cl.add_child(ui)
	ui.setup()
	ui.start_match.connect(_go_match)
	ui.formation = formation
	sfx.music_on()

func _go_match() -> void:
	if game != null:
		game.queue_free()
		game = null
	if hud != null:
		hud.queue_free()
		hud = null
	ui.visible = false
	game = Match.new()
	world.add_child(game)
	game.setup("zv", opponent, formation, "4-4-2")
	hud = Hud.new()
	hud_layer.add_child(hud)
	hud.setup(game)
	game.goal_scored.connect(_on_goal)
	game.match_over.connect(_on_fulltime)
	sfx.play("whistle", -9.0)
	sfx.music_off()
	sfx.crowd_level(-16.0)

func _on_goal(_side: int) -> void:
	sfx.play("horn", -5.0)
	sfx.play("cheer", -6.0)
	sfx.crowd_level(-10.0)

func _on_fulltime() -> void:
	sfx.play("whistle", -7.0)
	await get_tree().create_timer(2.6).timeout
	if hud != null:
		hud.visible = false
	ui.visible = true
	var earned: int = 400 + (game.score_home - game.score_away) * 250
	if earned < 100:
		earned = 100
	ui.set_last_result(game.score_home, game.score_away, String(game.away_club["name"]), game.score_home > game.score_away)
	ui.show_fulltime(game.score_home, game.score_away, String(game.home_club["name"]), String(game.away_club["name"]), earned)
	sfx.music_on()
	sfx.crowd_level(-20.0)

func _to_home() -> void:
	if game != null:
		game.queue_free()
		game = null
	if hud != null:
		hud.queue_free()
		hud = null
	ui.visible = true
	ui._show("home")
	sfx.music_on()

func _input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and not event.echo:
		var k := (event as InputEventKey).keycode
		if k == KEY_ESCAPE:
			_to_home()
