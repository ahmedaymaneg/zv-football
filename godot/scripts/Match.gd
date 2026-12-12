class_name Match
extends Node3D

signal goal_scored(side: int)
signal match_over()

const HL := 52.5
const HW := 34.0

var stadium: Stadium
var ball: Ball
var cam: Camera3D
var ps: Array = []
var home_club: Dictionary
var away_club: Dictionary
var home_squad: Array
var away_squad: Array
var home_formation := "4-3-3"
var away_formation := "4-4-2"

var score_home := 0
var score_away := 0
var clock := 0.0
var half := 1
var state := "intro"
var state_t := 0.0
var time_scale := 26.0
var manual := false
var running := true

var owner_i := -1
var active_i := -1
var last_touch_side := 0
var goal_side := 0
var scorer_name := ""
var move_input := Vector2.ZERO
var cam_mode := "broadcast"
var cam_pos := Vector3(0, 14, 60)
var cam_look := Vector3.ZERO
var shot_side := -1
var shot_t := 0.0
var shot_pred_z := 0.0
var shot_by := ""
var msg := ""
var msg_t := 0.0
var hud: Node = null
var stats := {"shots_h": 0, "shots_a": 0, "poss_h": 0.0, "poss_a": 0.0}

func setup(home_id: String, away_id: String, formation: String, aw_form: String = "4-4-2") -> void:
	home_club = Data.club(home_id)
	away_club = Data.club(away_id)
	home_squad = Data.squad(home_id)
	away_squad = Data.squad(away_id)
	home_formation = formation
	away_formation = aw_form
	stadium = Stadium.new()
	add_child(stadium)
	stadium.build()
	ball = Ball.new()
	add_child(ball)
	ball.reset(Vector3.ZERO)
	cam = Camera3D.new()
	cam.fov = 34.0
	cam.near = 0.2
	cam.far = 700.0
	add_child(cam)
	cam.current = true
	_spawn_team(0, home_club, home_squad, formation)
	_spawn_team(1, away_club, away_squad, aw_form)
	_kickoff(0)
	state = "intro"
	state_t = 0.0

func _spawn_team(side: int, c: Dictionary, squad: Array, form: String) -> void:
	for i in range(11):
		var rig := Rig.new()
		add_child(rig)
		rig.setup(c, squad[i], i == 0)
		var p := {
			"rig": rig, "side": side, "idx": i, "role": String(squad[i]["role"]),
			"num": squad[i]["num"], "name": String(squad[i]["name"]),
			"pos": Vector3.ZERO, "vel": Vector3.ZERO, "target": Vector3.ZERO,
			"base": Vector3.ZERO, "chaser": false, "stamina": 1.0,
			"rating": squad[i]["rating"], "pace": squad[i]["pace"],
			"shoot": squad[i]["shoot"], "pass": squad[i]["pass"], "def": squad[i]["def"],
		}
		p["base"] = _form_pos(p, form)
		p["pos"] = p["base"]
		p["target"] = p["base"]
		rig.position = p["pos"]
		rig.face_dir(Vector3(0, 0, -1) if side == 0 else Vector3(0, 0, 1))
		ps.append(p)

func _form_pos(p: Dictionary, form: String) -> Vector3:
	var f: Dictionary = Data.FORMATIONS.get(form, Data.FORMATIONS["4-3-3"])
	var v: Vector3 = (f["pos"] as Array)[int(p["idx"])]
	if int(p["side"]) == 0:
		return Vector3(-HL + v.x * 2.0 * HL, 0.0, v.z * HW * 0.90)
	return Vector3(HL - v.x * 2.0 * HL, 0.0, -v.z * HW * 0.90)

func _kickoff(side: int) -> void:
	for p in ps:
		p["pos"] = p["base"]
		p["vel"] = Vector3.ZERO
		p["target"] = p["base"]
		p["rig"].position = p["pos"]
		p["rig"].set_state("idle")
	ball.reset(Vector3(0, 0.11, 0))
	owner_i = -1
	shot_side = -1
	# a striker from the kicking side stands over the ball
	var best := -1
	var bd := 1e9
	for i in range(ps.size()):
		var p2: Dictionary = ps[i]
		if int(p2["side"]) == side and int(p2["idx"]) >= 8:
			var d: float = (p2["pos"] - Vector3(0, 0, 0)).length()
			if d < bd:
				bd = d
				best = i
	if best >= 0:
		ps[best]["pos"] = Vector3(-0.9 * (1 if side == 0 else -1), 0, 0.4)
		ps[best]["rig"].position = ps[best]["pos"]
		owner_i = best
	state = "kickoff"
	state_t = 0.0

func set_move(v: Vector2) -> void:
	move_input = v

func press_pass() -> void:
	if owner_i >= 0 and int(ps[owner_i]["side"]) == 0:
		_ai_pass(ps[owner_i], true)
	elif active_i >= 0:
		_ai_tackle(ps[active_i])

func press_shoot() -> void:
	if owner_i >= 0 and int(ps[owner_i]["side"]) == 0:
		_shoot(ps[owner_i])
	elif active_i >= 0:
		_ai_tackle(ps[active_i])

func press_tackle() -> void:
	if active_i >= 0:
		_ai_tackle(ps[active_i])

func _process(dt: float) -> void:
	if manual:
		return
	sim_step(minf(dt, 0.05))

func sim_step(dt: float) -> void:
	if not running:
		return
	state_t += dt
	stadium.tick(dt)
	match state:
		"intro":
			if state_t > 2.6:
				state = "play"
				state_t = 0.0
		"kickoff":
			if state_t > 1.1:
				state = "play"
				state_t = 0.0
		"goal":
			if state_t > 4.2:
				_kickoff(1 - goal_side)
		"halftime":
			if state_t > 2.4:
				half = 2
				_kickoff(1)
				state = "play"
		"fulltime":
			pass
		"restart":
			if state_t > 0.7:
				state = "play"
				state_t = 0.0
		"play":
			clock += dt * time_scale
			if half == 1 and clock >= 2700.0:
				state = "halftime"
				state_t = 0.0
				clock = 2700.0
			elif half == 2 and clock >= 5400.0:
				clock = 5400.0
				state = "fulltime"
				state_t = 0.0
				emit_signal("match_over")
	if msg_t > 0.0:
		msg_t -= dt
		if msg_t <= 0.0:
			msg = ""
	if state != "fulltime":
		_update_players(dt)
		ball.step(dt)
		_check_ball(dt)
	_update_camera(dt)

func _update_players(dt: float) -> void:
	var bp := ball.position
	# pick chaser per side: nearest field player to the ball
	var chase := [-1, -1]
	var bd := [1e9, 1e9]
	for i in range(ps.size()):
		var p: Dictionary = ps[i]
		if int(p["idx"]) == 0:
			continue
		var d: float = (Vector3(p["pos"].x, 0, p["pos"].z) - Vector3(bp.x, 0, bp.z)).length()
		var s: int = int(p["side"])
		if d < bd[s]:
			bd[s] = d
			chase[s] = i
	for i in range(ps.size()):
		var p2: Dictionary = ps[i]
		var side: int = int(p2["side"])
		var rig: Rig = p2["rig"]
		var pos: Vector3 = p2["pos"]
		var tgt: Vector3 = p2["target"]
		var spd := 4.6
		if int(p2["idx"]) == 0:
			tgt = _keeper_target(p2)
			spd = 5.2
			if rig.st != "dive":
				rig.set_state("idle" if (tgt - pos).length() < 0.4 else "run")
		elif i == owner_i:
			tgt = _owner_target(p2)
			spd = 6.1
			rig.set_state("run")
		elif i == chase[side]:
			tgt = Vector3(bp.x, 0, bp.z)
			if ball.flight:
				tgt = _intercept_point(p2)
			spd = 7.0 if int(p2["side"]) == 0 else 6.7
			if rig.st != "tackle":
				rig.set_state("sprint")
		elif i == active_i and side == 0:
			tgt = pos + Vector3(move_input.x, 0, move_input.y) * 12.0
			spd = 7.2
			if rig.st != "kick" and rig.st != "tackle":
				rig.set_state("run")
		else:
			tgt = _shape_target(p2)
			spd = 4.2
			if rig.st != "kick" and rig.st != "tackle" and rig.st != "dive":
				rig.set_state("idle" if (tgt - pos).length() < 0.8 else "run")
		var to: Vector3 = tgt - pos
		to.y = 0.0
		var dist := to.length()
		var desired := Vector3.ZERO
		if dist > 0.12:
			desired = to / dist * minf(spd, dist * 5.5)
		p2["vel"] = (p2["vel"] as Vector3).lerp(desired, minf(1.0, dt * 7.0))
		var vel: Vector3 = p2["vel"]
		pos += vel * dt
		pos.x = clampf(pos.x, -HL - 6.0, HL + 6.0)
		pos.z = clampf(pos.z, -HW - 4.0, HW + 4.0)
		p2["pos"] = pos
		rig.position = pos
		if vel.length() > 0.6:
			rig.face_dir(vel)
		rig.tick(dt, vel.length())
	# active player selection when we do not have the ball
	if owner_i < 0 or int(ps[owner_i]["side"]) != 0:
		var best := -1
		var bd2 := 1e9
		for i in range(ps.size()):
			var p3: Dictionary = ps[i]
			if int(p3["side"]) != 0 or int(p3["idx"]) == 0:
				continue
			var d2: float = (p3["pos"] - bp).length()
			if d2 < bd2:
				bd2 = d2
				best = i
		active_i = best
	elif owner_i >= 0:
		active_i = owner_i
	# decisions
	if state == "play" and owner_i >= 0:
		var op: Dictionary = ps[owner_i]
		if int(op["side"]) == 1 or true:
			_ai_decide(op, dt)
	# tackles
	if owner_i >= 0 and state == "play":
		var ow: Dictionary = ps[owner_i]
		var ow_pos: Vector3 = ow["pos"]
		for i in range(ps.size()):
			var d3: Dictionary = ps[i]
			if int(d3["side"]) == int(ow["side"]) or int(d3["idx"]) == 0:
				continue
			if (d3["pos"] as Vector3).distance_to(ow_pos) < 1.25:
				if randf() < dt * (1.1 + float(d3["def"]) * 0.012):
					_ai_tackle(d3)
					break

func _shape_target(p: Dictionary) -> Vector3:
	var b := p["base"] as Vector3
	var bp := ball.position
	var side: int = int(p["side"])
	var depth := clampf(1.0 - (b.x * float(1 if side == 0 else -1) + HL) / (2.0 * HL), 0.0, 1.0)
	var push := (bp.x - b.x) * lerpf(0.30, 0.62, depth)
	var tx: float = b.x + push
	var tz: float = b.z + (bp.z - b.z) * 0.42
	if int(p["idx"]) <= 4:
		var own_goal_x := -HL + 6.0 if side == 0 else HL - 6.0
		var lim := (bp.x * 0.35 + own_goal_x * 0.65)
		if side == 0:
			tx = minf(tx, maxf(lim, -HL + 14.0))
		else:
			tx = maxf(tx, minf(lim, HL - 14.0))
	tx = clampf(tx, -HL + 3.0, HL - 3.0)
	tz = clampf(tz, -HW + 2.0, HW - 2.0)
	return Vector3(tx, 0, tz)

func _keeper_target(p: Dictionary) -> Vector3:
	var side: int = int(p["side"])
	var goal_x: float = -HL + 1.2 if side == 0 else HL - 1.2
	var bp := ball.position
	var t: float = clampf((goal_x - bp.x) / maxf(1.0, absf(goal_x - bp.x) + 1.0), 0.0, 1.0)
	var z: float = clampf(bp.z * 0.32, -3.2, 3.2)
	var x: float = goal_x + (0.0 if side == 0 else 0.0)
	if absf(bp.x - goal_x) < 18.0:
		x = goal_x + (1.4 if side == 0 else -1.4) * (1.0 - clampf(absf(bp.z) / 12.0, 0.0, 1.0))
	return Vector3(x, 0, z)

func _owner_target(p: Dictionary) -> Vector3:
	var side: int = int(p["side"])
	var goal := Vector3(HL if side == 0 else -HL, 0, 0)
	var pos: Vector3 = p["pos"]
	var dir := (goal - pos)
	dir.y = 0.0
	dir = dir.normalized()
	var avoid := Vector3.ZERO
	for q in ps:
		if int(q["side"]) == side:
			continue
		var d: float = (q["pos"] as Vector3).distance_to(pos)
		if d < 4.5:
			avoid += (pos - (q["pos"] as Vector3)).normalized() * (4.5 - d) * 0.35
	var t := pos + (dir + avoid).normalized() * 5.0
	t.z = clampf(t.z, -HW + 1.5, HW - 1.5)
	return t

func _intercept_point(p: Dictionary) -> Vector3:
	var pos: Vector3 = p["pos"]
	var bv: Vector3 = ball.vel
	var flat := Vector3(bv.x, 0, bv.z)
	var t := 0.0
	if flat.length() > 1.0:
		var to: Vector3 = (ball.position - pos)
		to.y = 0
		t = clampf(to.length() / flat.length(), 0.0, 1.2)
	return Vector3(ball.position.x + bv.x * t, 0, ball.position.z + bv.z * t)

func _ai_decide(p: Dictionary, dt: float) -> void:
	var side: int = int(p["side"])
	var goal := Vector3(HL if side == 0 else -HL, 0, 0)
	var pos: Vector3 = p["pos"]
	var dist := pos.distance_to(goal)
	var pressure := 0.0
	for q in ps:
		if int(q["side"]) == side:
			continue
		var d: float = (q["pos"] as Vector3).distance_to(pos)
		if d < 6.0:
			pressure += (6.0 - d) / 6.0
	if int(p["side"]) == 0 and p == ps[owner_i]:
		if move_input.length() > 0.25:
			return
	if dist < 24.0 and randf() < dt * (0.9 + (1.0 - dist / 24.0)):
		if randf() < 0.55 + float(p["shoot"]) * 0.004 - pressure * 0.25:
			_shoot(p)
			return
	if pressure > 1.0 or randf() < dt * 0.55:
		_ai_pass(p, false)

func _ai_pass(p: Dictionary, forced: bool) -> void:
	var side: int = int(p["side"])
	var pos: Vector3 = p["pos"]
	var best := -1
	var best_score := -1e9
	for i in range(ps.size()):
		var q: Dictionary = ps[i]
		if int(q["side"]) != side or q == p or int(q["idx"]) == 0:
			continue
		var qp: Vector3 = q["pos"]
		var forward: float = (qp.x - pos.x) * (1.0 if side == 0 else -1.0)
		var d: float = pos.distance_to(qp)
		if d < 4.0 or d > 34.0:
			continue
		var openness := 12.0
		for r in ps:
			if int(r["side"]) == side:
				continue
			openness = minf(openness, (r["pos"] as Vector3).distance_to(qp))
		var sc: float = forward * 1.2 + openness * 1.6 - d * 0.25
		if sc > best_score:
			best_score = sc
			best = i
	if best < 0:
		var dir2 := Vector3(1.0 if side == 0 else -1.0, 0, randf_range(-0.4, 0.4)).normalized()
		ball.kick(dir2, 14.0, 1.2)
		if Sfx.inst != null:
			Sfx.inst.play("kick", -14.0)
		owner_i = -1
		last_touch_side = side
		return
	var tgt: Vector3 = ps[best]["pos"]
	var d3: float = pos.distance_to(tgt)
	var dir := (tgt - pos)
	dir.y = 0.0
	dir = dir.normalized()
	var err := (1.0 - float(p["pass"]) / 130.0) * 0.16
	dir = (dir + Vector3(randf_range(-err, err), 0, randf_range(-err, err))).normalized()
	var spd: float = clampf(9.0 + d3 * 0.55, 9.0, 26.0)
	var loft: float = clampf(d3 * 0.06, 0.4, 3.0)
	ball.kick(dir, spd, loft, randf_range(-0.5, 0.5))
	if Sfx.inst != null:
		Sfx.inst.play("kick", -14.0, randf_range(0.9, 1.1))
	owner_i = -1
	last_touch_side = side
	ps[best]["rig"].set_state("run")
	ps[best]["target"] = tgt

func _shoot(p: Dictionary) -> void:
	var side: int = int(p["side"])
	var pos: Vector3 = p["pos"]
	var goal_x: float = HL if side == 0 else -HL
	var dist: float = absf(goal_x - pos.x)
	var pressure := 0.0
	for q in ps:
		if int(q["side"]) == side:
			continue
		if (q["pos"] as Vector3).distance_to(pos) < 5.0:
			pressure += 0.35
	var quality: float = clampf(1.0 - dist / 40.0, 0.1, 1.0) * (1.0 - clampf(pressure, 0.0, 0.8))
	var acc: float = quality * (0.35 + float(p["shoot"]) / 140.0)
	var aim_z: float = randf_range(-3.2, 3.2) * (1.0 - acc) * 1.6
	var aim_y: float = randf_range(0.2, 2.1)
	var target := Vector3(goal_x, aim_y, aim_z)
	var dir := (target - pos)
	var flat := Vector3(dir.x, 0, dir.z).normalized()
	var loft: float = clampf(dir.y * 0.5 + randf_range(0.1, 1.2), 0.2, 2.6)
	ball.kick(flat, clampf(20.0 + float(p["shoot"]) * 0.10, 18.0, 33.0), loft, randf_range(-1.2, 1.2) * (1.0 - acc))
	if Sfx.inst != null:
		Sfx.inst.play("kick", -8.0, randf_range(0.85, 1.0))
	owner_i = -1
	last_touch_side = side
	shot_side = side
	shot_t = 0.0
	shot_pred_z = aim_z
	shot_by = String(p["name"])
	if side == 0:
		stats["shots_h"] += 1
	else:
		stats["shots_a"] += 1
	p["rig"].set_state("kick")
	# keeper reacts
	for q in ps:
		if int(q["side"]) != side and int(q["idx"]) == 0:
			var kp: Vector3 = q["pos"]
			var dz: float = aim_z - kp.z
			q["rig"].set_state("dive", 1.0 if dz > 0 else -1.0)
			q["pos"] = Vector3(kp.x, 0, kp.z + clampf(dz * 0.55, -1.6, 1.6))

func _ai_tackle(p: Dictionary) -> void:
	if owner_i < 0:
		return
	var ow: Dictionary = ps[owner_i]
	if int(ow["side"]) == int(p["side"]):
		return
	var d: float = (p["pos"] as Vector3).distance_to(ow["pos"])
	if d > 2.6:
		return
	p["rig"].set_state("tackle")
	var chance: float = clampf(0.32 + float(p["def"]) * 0.006 - float(ow["rating"]) * 0.002, 0.12, 0.78)
	if randf() < chance:
		owner_i = -1
		last_touch_side = int(p["side"])
		var dir := Vector3(randf_range(-0.6, 0.6), 0, randf_range(-0.6, 0.6))
		ball.kick(dir, 5.0, 0.6)
		ow["rig"].set_state("fall")
		msg = "عرقلة!"
		msg_t = 1.2
	else:
		ow["rig"].set_state("run")

func _check_ball(dt: float) -> void:
	var bp := ball.position
	shot_t += dt
	# possession
	if owner_i < 0 and not ball.flight:
		var best := -1
		var bd := 1e9
		for i in range(ps.size()):
			var p: Dictionary = ps[i]
			var d: float = (p["pos"] as Vector3).distance_to(Vector3(bp.x, 0, bp.z))
			if d < 1.1 and d < bd:
				bd = d
				best = i
		if best >= 0:
			owner_i = best
			last_touch_side = int(ps[best]["side"])
			ball.flight = false
			ball.vel = Vector3.ZERO
	if owner_i >= 0:
		var ow: Dictionary = ps[owner_i]
		var dir := Vector3(sin(ow["rig"].rotation.y), 0, cos(ow["rig"].rotation.y))
		var want: Vector3 = (ow["pos"] as Vector3) + dir * 0.42
		want.y = 0.11
		ball.position = ball.position.lerp(want, minf(1.0, dt * 12.0))
		ball.vel = ow["vel"]
	# goal / out
	var in_goal_z: bool = absf(bp.z) < 3.68
	if bp.x > HL and in_goal_z and bp.y < 2.45:
		_score(0)
	elif bp.x < -HL and in_goal_z and bp.y < 2.45:
		_score(1)
	elif absf(bp.z) > HW:
		_out_restart(Vector3(clampf(bp.x, -HL + 2.0, HL - 2.0), 0.11, signf(bp.z) * (HW - 0.4)))
	elif bp.x > HL or bp.x < -HL:
		var gx: float = (HL - 5.0) if bp.x > HL else (-HL + 5.0)
		_out_restart(Vector3(gx, 0.11, randf_range(-6, 6)))
	if shot_side >= 0:
		var keeper_side := 1 - shot_side
		for q in ps:
			if int(q["side"]) == keeper_side and int(q["idx"]) == 0:
				var kpos: Vector3 = q["pos"]
				var reach: float = 2.0
				if absf(bp.x) > HL - 6.0 and absf(bp.z - kpos.z) < reach and bp.y < 2.2 and shot_t > 0.12:
					if randf() < 0.62:
						ball.vel = Vector3(-ball.vel.x * 0.35, 1.5, ball.vel.z * 0.4 + randf_range(-2, 2))
						ball.flight = true
						shot_side = -1
						msg = "تصدي!"
						msg_t = 1.4
						q["rig"].set_state("dive", 1.0 if bp.z > kpos.z else -1.0)

func _out_restart(at: Vector3) -> void:
	ball.reset(at)
	ball.flight = false
	var give: int = 1 - last_touch_side
	var best := -1
	var bd := 1e9
	for i in range(ps.size()):
		var p: Dictionary = ps[i]
		if int(p["side"]) != give or int(p["idx"]) == 0:
			continue
		var d: float = (p["pos"] as Vector3).distance_to(at)
		if d < bd:
			bd = d
			best = i
	if best >= 0:
		ps[best]["pos"] = at + Vector3(0, 0, 0.6)
		ps[best]["rig"].position = ps[best]["pos"]
		owner_i = best
		last_touch_side = give
	state = "restart"
	state_t = 0.0
	shot_side = -1

func _score(side: int) -> void:
	goal_side = side
	scorer_name = shot_by
	if side == 0:
		score_home += 1
	else:
		score_away += 1
	state = "goal"
	state_t = 0.0
	shot_side = -1
	stadium.net_impact(ball.position)
	ball.flight = false
	ball.vel = Vector3.ZERO
	owner_i = -1
	emit_signal("goal_scored", side)
	# scorer celebrates
	var best := -1
	var bd := 1e9
	for i in range(ps.size()):
		var p: Dictionary = ps[i]
		if int(p["side"]) == side and int(p["idx"]) > 0:
			var d: float = (p["pos"] as Vector3).distance_to(ball.position)
			if d < bd:
				bd = d
				best = i
	if best >= 0:
		ps[best]["rig"].set_state("celebrate")
		scorer_name = String(ps[best]["name"])
		cam_mode = "goal"
		msg = "هدف!"
		msg_t = 3.6

func _update_camera(dt: float) -> void:
	var bp := ball.position
	if state == "intro":
		var t: float = clampf(state_t / 2.6, 0.0, 1.0)
		var ang: float = lerpf(-0.9, 0.35, t)
		var rad: float = lerpf(46.0, 34.0, t)
		var pos := Vector3(sin(ang) * rad, lerpf(4.0, 12.0, t), cos(ang) * rad)
		cam.position = pos
		cam.look_at(Vector3(0, 1.2, 0), Vector3.UP)
		cam.fov = lerpf(40.0, 34.0, t)
		cam_pos = pos
		return
	if cam_mode == "goal":
		var best := -1
		var bd := 1e9
		for i in range(ps.size()):
			var p: Dictionary = ps[i]
			if int(p["side"]) == goal_side and (p["rig"] as Rig).st == "celebrate":
				best = i
				break
		var focus := Vector3(0, 1.0, 0)
		if best >= 0:
			focus = (ps[best]["pos"] as Vector3) + Vector3(0, 1.0, 0)
		var a: float = state_t * 0.55 + 2.2
		var want := focus + Vector3(sin(a) * 8.5, 2.6, cos(a) * 8.5)
		cam_pos = cam_pos.lerp(want, minf(1.0, dt * 3.0))
		cam_look = cam_look.lerp(focus, minf(1.0, dt * 6.0))
		cam.position = cam_pos
		cam.look_at(cam_look, Vector3.UP)
		cam.fov = lerpf(cam.fov, 42.0, minf(1.0, dt * 4.0))
		if state != "goal":
			cam_mode = "broadcast"
		return
	var lead := Vector3(ball.vel.x * 0.22, 0, ball.vel.z * 0.22)
	var focus2 := Vector3(bp.x, 4.2, bp.z) + lead
	var wide: float = clampf(absf(bp.x) / HL, 0.0, 1.0)
	var want2 := Vector3(clampf(bp.x * 0.88, -30.0, 30.0), 13.0 + wide * 2.5, HW + 15.0)
	var look2 := focus2
	cam_pos = cam_pos.lerp(want2, minf(1.0, dt * 2.2))
	cam_look = cam_look.lerp(look2, minf(1.0, dt * 3.4))
	cam.position = cam_pos
	cam.look_at(cam_look, Vector3.UP)
	cam.fov = lerpf(cam.fov, 30.0 + wide * 5.0, minf(1.0, dt * 2.0))

func clock_text() -> String:
	var m := int(clock / 60.0)
	var s := int(clock) % 60
	return "%02d:%02d" % [m, s]

func radar_points() -> Array:
	var out: Array = []
	for p in ps:
		out.append({"x": (p["pos"] as Vector3).x, "z": (p["pos"] as Vector3).z, "side": int(p["side"])})
	return out
