using System.Collections.Generic;
using UnityEngine;

namespace ZV
{
    public enum MatchPhase { Intro, Kickoff, Play, Goal, HalfTime, FullTime }

    /// <summary>
    /// The match: 11 v 11, generated players, a compact defensive block, pressing by the
    /// nearest defender, keepers with real reach and a shot quality model that keeps
    /// scorelines believable. The human controls the team-mate nearest the ball.
    /// </summary>
    public class MatchSim
    {
        public const float Length = 105f;
        public const float HalfL = Length * 0.5f;
        public const float HalfW = 34f;
        public const float GoalHalf = 3.66f;
        public const float GoalHeight = 2.44f;

        public List<MatchPlayer> players = new List<MatchPlayer>();
        public Ball ball;
        public int score0;
        public int score1;
        public float clock;
        public MatchPhase phase = MatchPhase.Kickoff;
        public float phaseT;
        public bool secondHalf;
        public int humanTeam = 0;
        public int controlled = -1;
        public float matchMinutes = 90f;
        public float realSeconds = 420f;
        public float clockSpeed;

        public float joyX;
        public float joyZ;
        public bool wantPass;
        public bool wantShoot;
        public float shootHold;

        public int lastTouch = -1;
        public bool humanActive;
        public float introT;
        public float humanIdle;
        public int kickoffTeam;
        public float kickCooldown;
        public string banner = "";
        public float bannerT;
        public int shots0;
        public int shots1;

        readonly float[] formationX = new float[] { -0.92f, -0.62f, -0.60f, -0.58f, -0.30f, -0.28f, -0.26f, 0.10f, 0.14f, 0.42f, 0.48f };
        readonly float[] formationZ = new float[] { 0f, -0.62f, 0f, 0.62f, -0.52f, 0f, 0.52f, -0.55f, 0.55f, -0.22f, 0.22f };
        readonly int[] roles = new int[] { 0, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3 };

        public void Setup(Ball b, Transform rigParent, int[] kitA, int[] kitB, int human)
        {
            ball = b;
            humanTeam = human;
            clockSpeed = matchMinutes / realSeconds;
            score0 = 0;
            score1 = 0;
            clock = 0f;
            players.Clear();
            for (int team = 0; team < 2; team++)
            {
                Color kit = team == 0 ? Palette.TeamKit(kitA[0]) : Palette.TeamKit(kitB[0]);
                Color trim = team == 0 ? Palette.TeamKit(kitA[1]) : Palette.TeamKit(kitB[1]);
                for (int i = 0; i < 11; i++)
                {
                    MatchPlayer mp = new MatchPlayer();
                    mp.team = team;
                    mp.slot = i;
                    mp.role = roles[i];
                    mp.rig = PlayerRig.Create(rigParent, kit, trim, team * 11 + i);
                    mp.rig.isKeeper = mp.role == 0;
                    if (mp.role == 0) mp.rig.kit = Palette.Lighten(trim, 0.2f);
                    mp.speed = mp.role == 0 ? 5.4f : (mp.role == 3 ? 6.9f : 6.3f);
                    mp.skill = 0.45f + Random.Range(0f, 0.4f) + (mp.role == 3 ? 0.15f : 0f);
                    float fx = formationX[i] * HalfL * 0.92f;
                    float fz = formationZ[i] * HalfW * 0.82f;
                    if (team == 1) { fx = -fx; fz = -fz; }
                    mp.home = new Vector3(fx, 0f, fz);
                    mp.Place(mp.home, team == 0 ? 90f : -90f);
                    players.Add(mp);
                }
            }
            Kickoff(Random.Range(0, 2));
            controlled = NearestToBall(humanTeam, -1);
        }

        public MatchPlayer P(int i) { return players[i]; }

        public int Index(MatchPlayer mp) { return players.IndexOf(mp); }

        int NearestToBall(int team, int ignore)
        {
            int best = -1;
            float bd = 1e9f;
            for (int i = 0; i < players.Count; i++)
            {
                MatchPlayer mp = players[i];
                if (mp.team != team || i == ignore) continue;
                float d = (mp.pos - ball.tr.position).sqrMagnitude;
                if (d < bd) { bd = d; best = i; }
            }
            return best;
        }

        public void Kickoff(int team)
        {
            ball.Place(new Vector3(0f, Ball.Radius, 0f));
            for (int i = 0; i < players.Count; i++)
            {
                MatchPlayer mp = players[i];
                float push = mp.team == team ? 0.04f : -0.06f;
                Vector3 home = mp.home;
                if (mp.team == team) home.x += push * HalfL;
                mp.Place(home, mp.team == 0 ? 90f : -90f);
                mp.action = 0;
                mp.actionT = -1f;
                mp.diveT = -1f;
                mp.celebrateT = -1f;
                mp.cool = 0f;
            }
            int dir = team == 0 ? 1 : -1;
            int striker = team * 11 + 9;
            if (striker < players.Count)
            {
                players[striker].Place(new Vector3(-dir * 1.1f, 0f, 0.5f), dir > 0 ? 90f : -90f);
            }
            phase = MatchPhase.Kickoff;
            phaseT = 0f;
            lastTouch = -1;
            kickoffTeam = team;
            Sfx.Whistle();
            controlled = NearestToBall(humanTeam, -1);
        }

        public void Update(float dt, float t)
        {
            if (phase == MatchPhase.FullTime) return;
            phaseT += dt;
            if (kickCooldown > 0f) kickCooldown -= dt;
            if (bannerT > 0f) bannerT -= dt;

            if (phase == MatchPhase.Intro)
            {
                introT += dt;
                if (introT > 3.6f) Kickoff(kickoffTeam);
                UpdateVisuals(dt, t);
                return;
            }

            if (phase == MatchPhase.Kickoff)
            {
                if (phaseT > 1.1f)
                {
                    phase = MatchPhase.Play;
                    int kick = kickoffTeam * 11 + 9;
                    if (kick >= 0 && kick < players.Count)
                    {
                        MatchPlayer kp = players[kick];
                        int dirSign = kp.team == 0 ? 1 : -1;
                        MatchPlayer mate = null;
                        float best = -1e9f;
                        for (int i = 0; i < players.Count; i++)
                        {
                            MatchPlayer o = players[i];
                            if (o.team != kp.team || o == kp || o.role == 0) continue;
                            float d = Vector3.Distance(o.pos, kp.pos);
                            if (d > 4f && d < 18f) { best = d; mate = o; break; }
                        }
                        if (mate != null) PassBall(kp, mate.pos, 11f, 0.95f);
                        else PassBall(kp, kp.pos + new Vector3(dirSign * 8f, 0f, 3f), 11f, 0.9f);
                    }
                }
                UpdateVisuals(dt, t);
                return;
            }

            if (phase == MatchPhase.Goal)
            {
                for (int i = 0; i < players.Count; i++)
                {
                    MatchPlayer mp = players[i];
                    if (mp.celebrateT >= 0f) mp.celebrateT += dt;
                }
                if (phaseT > 2.6f)
                {
                    for (int i = 0; i < players.Count; i++) players[i].celebrateT = -1f;
                    int conceded = lastTouch >= 0 ? (1 - players[lastTouch].team) : 0;
                    Kickoff(conceded);
                }
                UpdateVisuals(dt, t);
                return;
            }

            if (phase == MatchPhase.HalfTime)
            {
                if (phaseT > 2.5f)
                {
                    secondHalf = true;
                    Kickoff(1);
                }
                UpdateVisuals(dt, t);
                return;
            }

            // clock
            clock += dt * clockSpeed;
            if (!secondHalf && clock >= 45f)
            {
                phase = MatchPhase.HalfTime;
                phaseT = 0f;
                Sfx.Whistle();
                banner = "نهاية الشوط الأول";
                bannerT = 3f;
                UpdateVisuals(dt, t);
                return;
            }
            if (secondHalf && clock >= 90f)
            {
                clock = 90f;
                phase = MatchPhase.FullTime;
                phaseT = 0f;
                Sfx.Whistle();
                UpdateVisuals(dt, t);
                return;
            }

            ball.Step(dt);
            UpdateControl(dt);
            UpdateAI(dt);
            MovePlayers(dt);
            ResolveBall(dt);
            UpdateVisuals(dt, t);
        }

        void UpdateControl(float dt)
        {
            if (phase != MatchPhase.Play) return;
            controlled = NearestToBall(humanTeam, -1);
            if (controlled < 0) return;
            MatchPlayer mp = players[controlled];
            Vector3 dir = new Vector3(joyX, 0f, joyZ);
            humanActive = dir.sqrMagnitude > 0.04f;
            if (humanActive)
            {
                dir = dir.normalized;
                float sp = mp.speed * 1.06f;
                mp.vel = Vector3.Lerp(mp.vel, dir * sp, 1f - Mathf.Exp(-8f * dt));
                mp.yaw = Mathf.LerpAngle(mp.yaw, Mathf.Atan2(dir.x, dir.z) * Mathf.Rad2Deg, 1f - Mathf.Exp(-12f * dt));
            }
            float distToBall = Vector3.Distance(new Vector3(mp.pos.x, 0f, mp.pos.z), new Vector3(ball.tr.position.x, 0f, ball.tr.position.z));
            if (wantPass && distToBall < 2.2f && mp.cool <= 0f)
            {
                wantPass = false;
                TryPass(mp, false);
            }
            if (wantShoot && distToBall < 2.4f && mp.cool <= 0f)
            {
                wantShoot = false;
                TryShoot(mp, Mathf.Clamp01(shootHold));
            }

            // If the human is holding the ball and has not touched anything for a while,
            // let the AI play on rather than standing still.
            int holder = NearestToBallAny();
            if (holder == controlled && !humanActive && !wantPass && !wantShoot)
            {
                humanIdle += dt;
                if (humanIdle > 2.6f && mp.cool <= 0f && distToBall < 1.4f)
                {
                    humanIdle = 0f;
                    AIAction(mp, mp.team == 0 ? 1 : -1);
                }
            }
            else
            {
                humanIdle = 0f;
            }
        }

        void UpdateAI(float dt)
        {
            int holder = NearestToBallAny();
            bool humanHas = holder >= 0 && players[holder].team == humanTeam;
            for (int i = 0; i < players.Count; i++)
            {
                MatchPlayer mp = players[i];
                if (mp.cool > 0f) mp.cool -= dt;
                if (mp.team == humanTeam && i == controlled && (humanActive || holder == i)) continue;
                if (mp.role == 0) { KeeperLogic(mp, dt); continue; }

                int attackDir = mp.team == 0 ? 1 : -1;
                bool weHaveBall = holder >= 0 && players[holder].team == mp.team;
                Vector3 ballPos = ball.tr.position;
                float distBall = Vector3.Distance(new Vector3(mp.pos.x, 0f, mp.pos.z), new Vector3(ballPos.x, 0f, ballPos.z));

                if (weHaveBall)
                {
                    if (i == holder)
                    {
                        DribbleLogic(mp, attackDir, dt);
                    }
                    else
                    {
                        Vector3 tgt = mp.home;
                        tgt.x += attackDir * 9f;
                        tgt.z += (ballPos.z - tgt.z) * 0.25f;
                        if (mp.role == 3) tgt.x += attackDir * 6f;
                        mp.target = ClampToField(tgt);
                    }
                }
                else
                {
                    int presser = NearestToBall(mp.team, -1);
                    if (i == presser && distBall < 26f)
                    {
                        Vector3 tgt = new Vector3(ballPos.x, 0f, ballPos.z);
                        Vector3 lead = ball.vel * 0.25f;
                        mp.target = ClampToField(tgt + new Vector3(lead.x, 0f, lead.z));
                    }
                    else
                    {
                        Vector3 tgt = mp.home;
                        float shift = Mathf.Clamp((ballPos.x) * 0.35f, -12f, 12f);
                        tgt.x += shift;
                        tgt.z += (ballPos.z - tgt.z) * 0.45f;
                        mp.target = ClampToField(tgt);
                    }
                }

                Vector3 to = mp.target - mp.pos;
                to.y = 0f;
                float d = to.magnitude;
                if (d > 0.35f)
                {
                    Vector3 desired = to / d * mp.speed * Mathf.Clamp01(d / 4f + 0.35f);
                    mp.vel = Vector3.Lerp(mp.vel, desired, 1f - Mathf.Exp(-6f * dt));
                    mp.yaw = Mathf.LerpAngle(mp.yaw, Mathf.Atan2(to.x, to.z) * Mathf.Rad2Deg, 1f - Mathf.Exp(-9f * dt));
                }
                else
                {
                    mp.vel = Vector3.Lerp(mp.vel, Vector3.zero, 1f - Mathf.Exp(-9f * dt));
                }

                if (holder == i && mp.cool <= 0f && distBall < 1.2f)
                {
                    AIAction(mp, attackDir);
                }
            }
        }

        void AIAction(MatchPlayer mp, int attackDir)
        {
            float goalX = attackDir * HalfL;
            float distGoal = Mathf.Abs(goalX - mp.pos.x);
            float angle = Mathf.Abs(mp.pos.z) / Mathf.Max(1f, distGoal);
            float pressure = PressureOn(mp);
            bool shoot = distGoal < 20f && angle < 0.5f && pressure < 0.6f && Random.value < 0.34f;
            if (distGoal < 12f && angle < 0.38f) shoot = Random.value < 0.78f;
            if (shoot)
            {
                TryShoot(mp, Random.Range(0.55f, 1f));
                return;
            }
            if (pressure > 0.25f || Random.value < 0.35f)
            {
                TryPass(mp, true);
            }
        }

        float PressureOn(MatchPlayer mp)
        {
            float p = 0f;
            for (int i = 0; i < players.Count; i++)
            {
                MatchPlayer o = players[i];
                if (o.team == mp.team) continue;
                float d = Vector3.Distance(o.pos, mp.pos);
                if (d < 3.5f) p += (3.5f - d) / 3.5f;
            }
            return Mathf.Clamp01(p);
        }

        void DribbleLogic(MatchPlayer mp, int attackDir, float dt)
        {
            Vector3 goal = new Vector3(attackDir * HalfL, 0f, 0f);
            Vector3 dir = (goal - mp.pos);
            dir.y = 0f;
            dir.Normalize();
            // steer away from the nearest opponent
            MatchPlayer near = null;
            float nd = 1e9f;
            for (int i = 0; i < players.Count; i++)
            {
                if (players[i].team == mp.team) continue;
                float d = Vector3.Distance(players[i].pos, mp.pos);
                if (d < nd) { nd = d; near = players[i]; }
            }
            if (near != null && nd < 4.5f)
            {
                Vector3 away = (mp.pos - near.pos);
                away.y = 0f;
                dir = (dir + away.normalized * (1.6f - nd / 4.5f)).normalized;
            }
            mp.target = ClampToField(mp.pos + dir * 6f);
        }

        void KeeperLogic(MatchPlayer mp, float dt)
        {
            int ownDir = mp.team == 0 ? -1 : 1;
            float lineX = ownDir * (HalfL - 1.6f);
            Vector3 bp = ball.tr.position;
            float tz = Mathf.Clamp(bp.z * 0.55f, -GoalHalf - 0.8f, GoalHalf + 0.8f);
            float tx = lineX;
            float distBall = Mathf.Abs(bp.x - lineX);
            if (distBall < 15f && Mathf.Abs(bp.z) < 14f) tx = ownDir * (HalfL - 1.2f - Mathf.Clamp(6f - distBall * 0.25f, 0f, 4f));
            mp.target = new Vector3(tx, 0f, tz);
            Vector3 to = mp.target - mp.pos;
            to.y = 0f;
            float d = to.magnitude;
            if (d > 0.2f && mp.diveT < 0f)
            {
                mp.vel = Vector3.Lerp(mp.vel, to.normalized * Mathf.Min(mp.speed, d * 3f), 1f - Mathf.Exp(-8f * dt));
                mp.yaw = Mathf.LerpAngle(mp.yaw, Mathf.Atan2(to.x, to.z) * Mathf.Rad2Deg, 1f - Mathf.Exp(-10f * dt));
            }
            else
            {
                mp.vel = Vector3.Lerp(mp.vel, Vector3.zero, 1f - Mathf.Exp(-10f * dt));
            }
            if (mp.diveT < 0f)
            {
                mp.yaw = Mathf.LerpAngle(mp.yaw, ownDir > 0 ? -90f : 90f, 1f - Mathf.Exp(-6f * dt));
            }
        }

        Vector3 ClampToField(Vector3 p)
        {
            p.x = Mathf.Clamp(p.x, -HalfL + 1f, HalfL - 1f);
            p.z = Mathf.Clamp(p.z, -HalfW + 1f, HalfW - 1f);
            p.y = 0f;
            return p;
        }

        void MovePlayers(float dt)
        {
            for (int i = 0; i < players.Count; i++)
            {
                MatchPlayer mp = players[i];
                if (mp.team == humanTeam && i == controlled)
                {
                    // human velocity already set
                }
                Vector3 p = mp.pos + mp.vel * dt;
                p.x = Mathf.Clamp(p.x, -HalfL - 3f, HalfL + 3f);
                p.z = Mathf.Clamp(p.z, -HalfW - 3f, HalfW + 3f);
                p.y = 0f;
                mp.pos = p;
                mp.vel *= (1f - 1.5f * dt);
            }
            // simple separation
            for (int i = 0; i < players.Count; i++)
            {
                for (int j = i + 1; j < players.Count; j++)
                {
                    Vector3 d = players[j].pos - players[i].pos;
                    d.y = 0f;
                    float m = d.magnitude;
                    if (m > 0.001f && m < 0.85f)
                    {
                        Vector3 push = d / m * (0.85f - m) * 0.5f;
                        players[i].pos -= push;
                        players[j].pos += push;
                    }
                }
            }
        }

        int NearestToBallAny()
        {
            int best = -1;
            float bd = 1e9f;
            for (int i = 0; i < players.Count; i++)
            {
                if (players[i].cool > 0f) continue;
                float d = Vector3.Distance(new Vector3(players[i].pos.x, 0f, players[i].pos.z), new Vector3(ball.tr.position.x, 0f, ball.tr.position.z));
                if (d < bd) { bd = d; best = i; }
            }
            return bd < 1.6f ? best : -1;
        }

        void ResolveBall(float dt)
        {
            Vector3 bp = ball.tr.position;
            int near = NearestToBallAny();
            if (near >= 0 && kickCooldown <= 0f)
            {
                MatchPlayer mp = players[near];
                Vector3 dir = new Vector3(mp.team == 0 ? 1f : -1f, 0f, 0f);
                Vector3 ahead = mp.pos + dir * 0.45f;
                ball.Place(new Vector3(ahead.x, Ball.Radius, ahead.z));
                ball.vel *= 0.25f;
                lastTouch = near;
                if (mp.team == humanTeam) controlled = near;
            }

            // goal?
            if (Mathf.Abs(bp.x) > HalfL + 0.05f && Mathf.Abs(bp.z) < GoalHalf && bp.y < GoalHeight)
            {
                int scorerTeam = bp.x > 0f ? 0 : 1;
                if (lastTouch >= 0) scorerTeam = players[lastTouch].team;
                if (scorerTeam == 0) score0++; else score1++;
                phase = MatchPhase.Goal;
                phaseT = 0f;
                banner = scorerTeam == 0 ? "هدف!" : "هدف للخصم";
                bannerT = 3f;
                for (int i = 0; i < players.Count; i++)
                {
                    if (players[i].team == scorerTeam) players[i].celebrateT = 0f;
                }
                ball.vel = Vector3.zero;
                return;
            }

            // out of play: simple restarts
            if (Mathf.Abs(bp.x) > HalfL + 1f || Mathf.Abs(bp.z) > HalfW + 1f)
            {
                int team = lastTouch >= 0 ? players[lastTouch].team : 0;
                Vector3 restart;
                if (Mathf.Abs(bp.z) > HalfW + 1f)
                {
                    restart = new Vector3(Mathf.Clamp(bp.x, -HalfL + 4f, HalfL - 4f), 0f, Mathf.Sign(bp.z) * (HalfW - 0.5f));
                }
                else
                {
                    restart = new Vector3(Mathf.Sign(bp.x) * (HalfL - 6f), 0f, Mathf.Clamp(bp.z, -12f, 12f));
                }
                ball.Place(new Vector3(restart.x, Ball.Radius, restart.z));
                int taker = NearestToBall(team, -1);
                if (taker >= 0)
                {
                    players[taker].Place(restart + new Vector3(0f, 0f, 0.8f), 0f);
                    lastTouch = taker;
                }
                kickCooldown = 0.4f;
            }
        }

        void PassBall(MatchPlayer from, Vector3 to, float speed, float accuracy)
        {
            Vector3 d = to - from.pos;
            d.y = 0f;
            float dist = d.magnitude;
            if (dist < 0.5f) return;
            float err = (1f - accuracy) * Mathf.Clamp(dist * 0.09f, 0.3f, 6f);
            Vector3 target = to + new Vector3(Random.Range(-err, err), 0f, Random.Range(-err, err));
            Vector3 dir = (target - from.pos);
            dir.y = 0f;
            dir.Normalize();
            ball.Place(new Vector3(from.pos.x + dir.x * 0.6f, Ball.Radius, from.pos.z + dir.z * 0.6f));
            float v = Mathf.Clamp(speed, 7f, 26f);
            float lift = Mathf.Clamp(dist * 0.05f, 0f, 3.2f);
            ball.vel = dir * v + Vector3.up * lift;
            ball.spinAxis = Vector3.Cross(Vector3.up, dir).normalized;
            ball.spinRate = v * 12f;
            from.action = 1;
            from.actionT = 0f;
            from.cool = 0.45f;
            kickCooldown = 0.16f;
            lastTouch = Index(from);
            Sfx.Kick(Mathf.Clamp01(v / 26f));
        }

        void TryPass(MatchPlayer mp, bool forward)
        {
            int dirSign = mp.team == 0 ? 1 : -1;
            MatchPlayer best = null;
            float bestScore = -1e9f;
            for (int i = 0; i < players.Count; i++)
            {
                MatchPlayer o = players[i];
                if (o.team != mp.team || o == mp || o.role == 0) continue;
                Vector3 d = o.pos - mp.pos;
                float dist = d.magnitude;
                if (dist < 3f || dist > 34f) continue;
                float fwd = d.x * dirSign / Mathf.Max(1f, dist);
                float openness = 1f - Mathf.Clamp01(PressureOn(o));
                float score = fwd * (forward ? 2.4f : 0.9f) + openness * 1.4f - dist * 0.03f;
                if (o.role == 3) score += 0.5f;
                if (score > bestScore) { bestScore = score; best = o; }
            }
            if (best == null)
            {
                Vector3 fwdDir = new Vector3(dirSign, 0f, 0f);
                PassBall(mp, mp.pos + fwdDir * 18f, 16f, 0.6f);
                return;
            }
            float dist2 = Vector3.Distance(mp.pos, best.pos);
            float acc = Mathf.Clamp01(0.55f + mp.skill * 0.4f - dist2 * 0.006f);
            PassBall(mp, best.pos, 9f + dist2 * 0.55f, acc);
        }

        void TryShoot(MatchPlayer mp, float power)
        {
            int dirSign = mp.team == 0 ? 1 : -1;
            Vector3 goal = new Vector3(dirSign * HalfL, 0f, Mathf.Clamp(mp.pos.z * 0.3f, -GoalHalf + 0.6f, GoalHalf - 0.6f));
            float dist = Vector3.Distance(new Vector3(mp.pos.x, 0f, mp.pos.z), goal);
            float pressure = PressureOn(mp);
            float quality = Mathf.Clamp01(mp.skill + power * 0.35f - dist * 0.022f - pressure * 0.35f);
            float spread = Mathf.Lerp(4.2f, 0.7f, quality);
            Vector3 aim = goal + new Vector3(0f, Random.Range(0.3f, 1.5f), Random.Range(-spread, spread));
            Vector3 dir = (aim - new Vector3(mp.pos.x, Ball.Radius, mp.pos.z));
            dir.Normalize();
            float speed = Mathf.Lerp(17f, 30f, power) * Mathf.Lerp(0.85f, 1.05f, mp.skill);
            ball.Place(new Vector3(mp.pos.x + dir.x * 0.5f, 0.28f, mp.pos.z + dir.z * 0.5f));
            ball.vel = dir * speed + Vector3.up * Mathf.Lerp(0.5f, 3.2f, Mathf.Clamp01(dist / 25f));
            ball.spinAxis = Vector3.Cross(Vector3.up, dir).normalized;
            ball.spinRate = speed * 9f;
            mp.action = 1;
            mp.actionT = 0f;
            mp.cool = 0.55f;
            kickCooldown = 0.2f;
            lastTouch = Index(mp);
            if (mp.team == 0) shots0++; else shots1++;
            Sfx.Kick(0.8f + power * 0.2f);
            KeeperReact(1 - mp.team, ball.vel, mp.pos);
        }

        void KeeperReact(int team, Vector3 vel, Vector3 from)
        {
            int k = -1;
            for (int i = 0; i < players.Count; i++)
            {
                if (players[i].team == team && players[i].role == 0) { k = i; break; }
            }
            if (k < 0) return;
            MatchPlayer gk = players[k];
            float dirSign = team == 0 ? -1f : 1f;
            float lineX = dirSign * HalfL;
            float t = (lineX - from.x) / Mathf.Max(0.1f, vel.x);
            if (t < 0f || t > 1.4f) return;
            float zAt = from.z + vel.z * t;
            float yAt = Ball.Radius + vel.y * t - 0.5f * 9.81f * t * t;
            float reach = 2.55f;
            float dz = Mathf.Abs(zAt - gk.pos.z);
            float dy = Mathf.Abs(yAt - 1.0f);
            float save = Mathf.Clamp01(1.22f - dz / reach - dy / 2.8f - Mathf.Abs(vel.magnitude - 24f) * 0.010f);
            if (Random.value < save * 0.9f)
            {
                ball.vel = new Vector3(-vel.x * 0.35f, Random.Range(2f, 4.5f), Random.Range(-6f, 6f));
                gk.diveT = 0f;
                gk.action = 3;
                Sfx.Save();
            }
            else
            {
                gk.diveT = 0f;
                gk.action = 3;
                Vector3 p = gk.pos;
                p.z = Mathf.Lerp(p.z, zAt, 0.6f);
                gk.pos = p;
            }
        }

        void UpdateVisuals(float dt, float t)
        {
            for (int i = 0; i < players.Count; i++) players[i].Visual(t, dt);
        }

        public bool IsOver { get { return phase == MatchPhase.FullTime; } }
    }
}
