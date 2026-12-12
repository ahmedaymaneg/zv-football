class_name Sfx
extends Node

# Every sound is synthesised at load time. No audio files.

static var inst: Sfx
var streams := {}
var pool: Array = []
var music: AudioStreamPlayer
var crowd_player: AudioStreamPlayer
var plays := {}

func _ready() -> void:
	inst = self
	_build()
	for i in range(10):
		var p := AudioStreamPlayer.new()
		add_child(p)
		pool.append(p)
	music = AudioStreamPlayer.new()
	add_child(music)
	crowd_player = AudioStreamPlayer.new()
	add_child(crowd_player)
	crowd_player.stream = streams["crowd"]
	crowd_player.volume_db = -20.0
	crowd_player.play()

static func _wav(samples: PackedFloat32Array, rate: int, loop: bool) -> AudioStreamWAV:
	var data := PackedByteArray()
	data.resize(samples.size() * 2)
	for i in range(samples.size()):
		data.encode_s16(i * 2, int(clampf(samples[i], -1.0, 1.0) * 32000.0))
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = rate
	w.stereo = false
	w.data = data
	if loop:
		w.loop_mode = AudioStreamWAV.LOOP_FORWARD
		w.loop_begin = 0
		w.loop_end = samples.size()
	return w

func _build() -> void:
	var rate := 22050
	var n := rate * 4
	var buf := PackedFloat32Array()
	buf.resize(n)
	var lp := 0.0
	var lp2 := 0.0
	for i in range(n):
		var w := randf() * 2.0 - 1.0
		lp += (w - lp) * 0.08
		lp2 += (lp - lp2) * 0.20
		var mod: float = 0.72 + 0.28 * sin(float(i) / float(rate) * 2.1)
		buf[i] = lp2 * 2.4 * mod
	streams["crowd"] = _wav(buf, rate, true)
	var n2 := int(rate * 3.2)
	var b2 := PackedFloat32Array()
	b2.resize(n2)
	var l3 := 0.0
	for i in range(n2):
		var t := float(i) / float(rate)
		var env: float = clampf(t / 0.35, 0.0, 1.0) * clampf((3.2 - t) / 2.4, 0.0, 1.0)
		var w2 := randf() * 2.0 - 1.0
		l3 += (w2 - l3) * 0.25
		b2[i] = l3 * env * 1.6
	streams["cheer"] = _wav(b2, rate, false)
	var n3 := int(rate * 0.16)
	var b3 := PackedFloat32Array()
	b3.resize(n3)
	for i in range(n3):
		var t := float(i) / float(rate)
		var env: float = exp(-t * 38.0)
		var thump: float = sin(TAU * 78.0 * t) * exp(-t * 22.0)
		b3[i] = (randf() * 2.0 - 1.0) * env * 0.5 + thump * 0.8
	streams["kick"] = _wav(b3, rate, false)
	var n4 := int(rate * 0.5)
	var b4 := PackedFloat32Array()
	b4.resize(n4)
	for i in range(n4):
		var t := float(i) / float(rate)
		var env: float = clampf(t / 0.02, 0.0, 1.0) * clampf((0.5 - t) / 0.18, 0.0, 1.0)
		var vib: float = 1.0 + 0.02 * sin(TAU * 22.0 * t)
		b4[i] = (sin(TAU * 2650.0 * t * vib) * 0.5 + sin(TAU * 3150.0 * t * vib) * 0.3) * env * 0.6
	streams["whistle"] = _wav(b4, rate, false)
	var n5 := int(rate * 1.8)
	var b5 := PackedFloat32Array()
	b5.resize(n5)
	for i in range(n5):
		var t := float(i) / float(rate)
		var env: float = clampf(t / 0.08, 0.0, 1.0) * clampf((1.8 - t) / 0.5, 0.0, 1.0)
		var s := 0.0
		for f in [110.0, 165.0, 220.0, 277.0]:
			s += sin(TAU * float(f) * t) / 4.0
			s += signf(sin(TAU * float(f) * t)) * 0.10
		b5[i] = s * env * 0.55
	streams["horn"] = _wav(b5, rate, false)
	var n6 := int(rate * 0.06)
	var b6 := PackedFloat32Array()
	b6.resize(n6)
	for i in range(n6):
		var t := float(i) / float(rate)
		b6[i] = sin(TAU * 1180.0 * t) * exp(-t * 60.0) * 0.35
	streams["click"] = _wav(b6, rate, false)
	var bpm := 96.0
	var beat: float = 60.0 / bpm
	var bars := 8
	var total := int(rate * beat * 4.0 * bars)
	var bm := PackedFloat32Array()
	bm.resize(total)
	var chords := [[220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7], [164.8, 207.7, 246.9]]
	for i in range(total):
		var t := float(i) / float(rate)
		var bar := int(t / (beat * 4.0)) % bars
		var chord: Array = chords[int(bar / 2) % chords.size()]
		var s := 0.0
		for f in chord:
			s += sin(TAU * float(f) * t) * 0.12
			s += sin(TAU * float(f) * 2.0 * t) * 0.03
		var bt: float = fmod(t, beat)
		s += sin(TAU * 52.0 * t) * exp(-bt * 26.0) * 0.35
		var snare_phase: float = fmod(t + beat, beat * 2.0)
		if snare_phase < 0.09:
			s += (randf() * 2.0 - 1.0) * exp(-snare_phase * 40.0) * 0.12
		var swell: float = 0.75 + 0.25 * sin(t * 0.7)
		bm[i] = s * 0.6 * swell
	streams["music"] = _wav(bm, rate, true)

func play(name: String, vol_db: float = -8.0, pitch: float = 1.0) -> void:
	if not streams.has(name):
		return
	plays[name] = int(plays.get(name, 0)) + 1
	for p in pool:
		var pl: AudioStreamPlayer = p
		if not pl.playing:
			pl.stream = streams[name]
			pl.volume_db = vol_db
			pl.pitch_scale = pitch
			pl.play()
			return
	var p2: AudioStreamPlayer = pool[0]
	p2.stream = streams[name]
	p2.volume_db = vol_db
	p2.pitch_scale = pitch
	p2.play()

func music_on() -> void:
	if music == null:
		return
	music.stream = streams["music"]
	music.volume_db = -16.0
	if not music.playing:
		music.play()

func music_off() -> void:
	if music != null:
		music.stop()

func crowd_level(db: float) -> void:
	if crowd_player != null:
		crowd_player.volume_db = db
