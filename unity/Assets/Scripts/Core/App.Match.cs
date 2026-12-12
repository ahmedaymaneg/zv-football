using UnityEngine;

namespace ZV
{
    public partial class App
    {
        Vector3 camVel;
        bool joyActive;
        Vector2 joyOrigin;
        Vector2 joyDir;
        float hudPulse;

        public void StartMatch()
        {
            BuildHomeWorld();
            if (StadiumRoot != null) StadiumRoot.SetActive(true);

            for (int i = RigRoot.childCount - 1; i >= 0; i--) Destroy(RigRoot.GetChild(i).gameObject);

            Ball ball = Ball.Create(RigRoot);
            Match = new MatchSim();
            // two real clubs, kits drawn to match: deep blue and garnet against white
            int a = Random.Range(0, Data.Clubs.Length);
            int b = Random.Range(0, Data.Clubs.Length);
            if (b == a) b = (a + 3) % Data.Clubs.Length;
            TeamA = Data.Clubs[a];
            TeamB = Data.Clubs[b];
            Match.Setup(ball, RigRoot, new int[] { 1, 0 }, new int[] { 2, 3 }, 0);
            Match.ball.Place(new Vector3(0f, Ball.Radius, 0f));
            Match.phase = MatchPhase.Intro;
            Match.introT = 0f;
            Match.banner = "";
            Match.bannerT = 0f;
            LastReward = 0;
            ResultT = 0f;
            camVel = Vector3.zero;
            joyActive = false;
            joyDir = Vector2.zero;
            if (crowdSource != null) crowdSource.Stop();
            crowdSource = Sfx.Crowd(0.55f);
        }

        void DrawMatch()
        {
            if (Match == null) { Go(Page.Home); return; }

            Match.joyX = joyDir.x;
            Match.joyZ = joyDir.y;
            Match.Update(Time.deltaTime, time);

            FollowCamera();
            DrawHud();

            if (Match.phase == MatchPhase.FullTime)
            {
                ResultT += Time.deltaTime;
                if (ResultT > 1.2f)
                {
                    LastReward = Match.score0 > Match.score1 ? 320 : (Match.score0 == Match.score1 ? 120 : 60);
                    Coins += LastReward;
                    Save.played++;
                    if (Match.score0 > Match.score1) Save.wins++;
                    Go(Page.Result);
                    return;
                }
            }
        }

        void FollowCamera()
        {
            if (Match.phase == MatchPhase.Intro)
            {
                float k = Mathf.SmoothStep(0f, 1f, Mathf.Clamp01(Match.introT / 3.6f));
                float ang = Mathf.Lerp(1.18f, 0f, k);
                float rad = Mathf.Lerp(52f, 40f, k);
                float hgt = Mathf.Lerp(27f, 17f, k);
                Vector3 ip = new Vector3(Mathf.Sin(ang) * rad, hgt, -Mathf.Cos(ang) * rad);
                WorldCam.transform.position = ip;
                Vector3 ilook = new Vector3(0f, Mathf.Lerp(6f, 2.2f, k), 0f);
                WorldCam.transform.rotation = Quaternion.LookRotation(ilook - ip);
                return;
            }

            Vector3 b = Match.ball.tr.position;
            Vector3 desired = new Vector3(b.x * 0.72f, 17f, -40f + b.z * 0.06f);
            Vector3 pos = WorldCam.transform.position;
            pos = Vector3.Lerp(pos, desired, 1f - Mathf.Exp(-2.6f * Time.deltaTime));
            WorldCam.transform.position = pos;
            Vector3 look = new Vector3(b.x * 0.78f, 2.2f, b.z * 0.35f);
            Quaternion rot = Quaternion.LookRotation(look - pos);
            WorldCam.transform.rotation = Quaternion.Slerp(WorldCam.transform.rotation, rot, 1f - Mathf.Exp(-4f * Time.deltaTime));
        }

        void DrawHud()
        {
            if (Ui.Button(1, 30f, 26f, 96f, 56f, "رجوع", 22f, new Color(0.06f, 0.08f, 0.11f, 0.85f), Palette.TextMain, Palette.Line, false))
            {
                Go(Page.Home);
                return;
            }

            if (Match.phase == MatchPhase.Intro)
            {
                float k = Mathf.Clamp01(Match.introT / 3.6f);
                float a = Mathf.Min(1f, Mathf.Min(k * 6f, (1f - k) * 6f + 0.4f));
                float iw = 900f;
                float ix = UI.VW * 0.5f - iw * 0.5f;
                Ui.Chamfer(1, ix, 340f, iw, 190f, 18f, new Color(0.03f, 0.04f, 0.06f, 0.82f * a));
                Ui.TextAligned(1, TeamA, ix + 240f, 396f, 54f, new Color(1f, 1f, 1f, a), true, Align.Center);
                Ui.TextAligned(1, TeamB, ix + iw - 240f, 396f, 54f, new Color(1f, 1f, 1f, a), true, Align.Center);
                Ui.TextAligned(1, "VS", ix + iw * 0.5f, 404f, 46f, new Color(Palette.Accent2.r, Palette.Accent2.g, Palette.Accent2.b, a), true, Align.Center);
                Ui.TextAligned(1, "الدوري الودي", ix + iw * 0.5f, 468f, 26f, new Color(Palette.TextDim.r, Palette.TextDim.g, Palette.TextDim.b, a), false, Align.Center);
                return;
            }

            // scoreboard
            float w = 420f;
            float x = UI.VW * 0.5f - w * 0.5f;
            Ui.Chamfer(1, x, 24f, w, 88f, 14f, new Color(0.04f, 0.05f, 0.07f, 0.9f));
            Ui.TextAligned(1, Match.score0.ToString(), x + 96f, 40f, 52f, Palette.TextMain, true, Align.Center);
            Ui.TextAligned(1, "-", x + w * 0.5f, 44f, 40f, Palette.TextDim, true, Align.Center);
            Ui.TextAligned(1, Match.score1.ToString(), x + w - 96f, 40f, 52f, Palette.TextMain, true, Align.Center);

            int mins = Mathf.FloorToInt(Match.clock);
            int secs = Mathf.FloorToInt((Match.clock - mins) * 60f);
            string clock = mins.ToString("00") + ":" + secs.ToString("00");
            Ui.TextAligned(1, clock, UI.VW * 0.5f, 118f, 28f, Palette.Accent, true, Align.Center);

            Ui.TextAligned(1, TeamA, x - 20f, 40f, 28f, Palette.TextDim, true, Align.Right);
            Ui.TextAligned(1, TeamB, x + w + 20f, 40f, 28f, Palette.TextDim, true, Align.Left);

            if (Match.bannerT > 0f)
            {
                float a = Mathf.Clamp01(Match.bannerT);
                Ui.TextAligned(1, Match.banner, UI.VW * 0.5f, 210f, 66f, new Color(1f, 1f, 1f, a), true, Align.Center);
            }

            DrawJoystick();
            DrawActions();

            // radar
            float rw = 250f;
            float rh = 165f;
            float rx = UI.VW - rw - 36f;
            float ry = UI.VH - rh - 36f;
            Ui.Chamfer(1, rx, ry, rw, rh, 10f, new Color(0.05f, 0.10f, 0.07f, 0.78f));
            Ui.Border(1, rx, ry, rw, rh, 2f, new Color(1f, 1f, 1f, 0.18f));
            for (int i = 0; i < Match.players.Count; i++)
            {
                MatchPlayer mp = Match.players[i];
                float dx = rx + (mp.pos.x / MatchSim.HalfL * 0.5f + 0.5f) * rw;
                float dy = ry + (mp.pos.z / MatchSim.HalfW * 0.5f + 0.5f) * rh;
                Color c = mp.team == 0 ? Palette.Accent : Palette.Danger;
                Ui.Rect(1, dx - 3f, dy - 3f, 6f, 6f, c);
            }
            Vector3 bp = Match.ball.tr.position;
            Ui.Rect(1, rx + (bp.x / MatchSim.HalfL * 0.5f + 0.5f) * rw - 4f, ry + (bp.z / MatchSim.HalfW * 0.5f + 0.5f) * rh - 4f, 8f, 8f, Color.white);
        }

        void DrawJoystick()
        {
            float cx = 190f;
            float cy = UI.VH - 190f;
            float r = 110f;
            Ui.Chamfer(1, cx - r, cy - r, r * 2f, r * 2f, r, new Color(1f, 1f, 1f, 0.10f));
            Ui.Chamfer(1, cx - r + 4f, cy - r + 4f, r * 2f - 8f, r * 2f - 8f, r, new Color(0f, 0f, 0f, 0.12f));

            bool inside = Ui.Contains(cx - r, cy - r, r * 2f, r * 2f);
            if (Ui.PointerPressed && inside)
            {
                joyActive = true;
                joyOrigin = new Vector2(cx, cy);
            }
            if (!Ui.PointerDown) joyActive = false;
            if (joyActive)
            {
                Vector2 d = Ui.Pointer - joyOrigin;
                float m = d.magnitude;
                float max = r * 0.82f;
                if (m > max) d = d / m * max;
                joyDir = d / max;
                if (joyDir.magnitude < 0.12f) joyDir = Vector2.zero;
            }
            else
            {
                joyDir = Vector2.zero;
            }

            // keyboard fallback for testing on desktop
            float kx = 0f, kz = 0f;
            if (Input.GetKey(KeyCode.A) || Input.GetKey(KeyCode.LeftArrow)) kx -= 1f;
            if (Input.GetKey(KeyCode.D) || Input.GetKey(KeyCode.RightArrow)) kx += 1f;
            if (Input.GetKey(KeyCode.W) || Input.GetKey(KeyCode.UpArrow)) kz += 1f;
            if (Input.GetKey(KeyCode.S) || Input.GetKey(KeyCode.DownArrow)) kz -= 1f;
            if (kx != 0f || kz != 0f)
            {
                Vector2 k = new Vector2(kx, -kz);
                if (k.sqrMagnitude > 1f) k.Normalize();
                joyDir = k;
            }

            float kx2 = cx + joyDir.x * r * 0.62f;
            float ky2 = cy + joyDir.y * r * 0.62f;
            Ui.Chamfer(1, kx2 - 42f, ky2 - 42f, 84f, 84f, 42f, new Color(1f, 1f, 1f, 0.55f));
        }

        void DrawActions()
        {
            float bx = UI.VW - 230f;
            float by = UI.VH - 240f;
            if (Ui.Button(1, bx, by, 170f, 170f, "تمرير", 32f, new Color(0.16f, 0.42f, 0.85f, 0.9f), Color.white, Color.clear, true))
            {
                Match.wantPass = true;
            }
            if (Ui.Button(1, bx - 190f, by + 30f, 170f, 170f, "تسديد", 32f, new Color(0.85f, 0.25f, 0.28f, 0.9f), Color.white, Color.clear, true))
            {
                Match.wantShoot = true;
                Match.shootHold = 0.8f;
            }
            if (Input.GetKeyDown(KeyCode.Space)) Match.wantPass = true;
            if (Input.GetKeyDown(KeyCode.X) || Input.GetKeyDown(KeyCode.LeftShift))
            {
                Match.wantShoot = true;
                Match.shootHold = 0.8f;
            }
        }

        void DrawResult()
        {
            FollowCamera();
            Ui.Rect(0, 0f, 0f, UI.VW, UI.VH, new Color(0f, 0f, 0f, 0.72f));
            float w = 760f;
            float h = 420f;
            float x = UI.VW * 0.5f - w * 0.5f;
            float y = 190f;
            Ui.Chamfer(1, x, y, w, h, 22f, Palette.BgPanel);
            Ui.Rect(1, x, y, w, 6f, Palette.Accent);

            Ui.TextAligned(1, "نهاية المباراة", UI.VW * 0.5f, y + 26f, 38f, Palette.TextDim, true, Align.Center);
            Ui.TextAligned(1, TeamA + "  ضد  " + TeamB, UI.VW * 0.5f, y + 74f, 26f, Palette.TextDim, false, Align.Center);
            Ui.TextAligned(1, Match.score0 + " - " + Match.score1, UI.VW * 0.5f, y + 100f, 96f, Palette.TextMain, true, Align.Center);

            string verdict = Match.score0 > Match.score1 ? "فوز" : (Match.score0 == Match.score1 ? "تعادل" : "خسارة");
            Color vc = Match.score0 > Match.score1 ? Palette.Accent : (Match.score0 == Match.score1 ? Palette.TextDim : Palette.Danger);
            Ui.TextAligned(1, verdict, UI.VW * 0.5f, y + 216f, 40f, vc, true, Align.Center);
            Ui.TextAligned(1, "+" + LastReward + " كوينز", UI.VW * 0.5f, y + 276f, 34f, Palette.Accent2, true, Align.Center);

            if (Ui.Button(1, x + 60f, y + 330f, 300f, 74f, "مباراة جديدة", 30f, Palette.Accent, new Color(0.02f, 0.10f, 0.06f), Color.clear, true))
            {
                StartMatch();
                Cur = Page.Match;
            }
            if (Ui.Button(1, x + w - 360f, y + 330f, 300f, 74f, "الرئيسية", 30f, Palette.BgPanelLight, Palette.TextMain, Palette.Line, true))
            {
                Go(Page.Home);
            }
        }
    }
}
