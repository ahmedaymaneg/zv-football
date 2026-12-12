using UnityEngine;
using UnityEngine.Rendering;

namespace ZV
{
    /// <summary>
    /// Builds the stadium, pitch, markings, goals and crowd from generated geometry.
    /// Pitch runs along X (length) and Z (width), goals at x = +/- 52.5.
    /// </summary>
    public static class World
    {
        public const float Length = 105f;
        public const float Width = 68f;
        public const float HalfL = Length * 0.5f;
        public const float HalfW = Width * 0.5f;
        public const float GoalHalf = 3.66f;
        public const float GoalHeight = 2.44f;
        public const float PostRadius = 0.07f;
        public const float Margin = 7f;

        public static GameObject Object(string name, Mesh mesh, Material mat, Transform parent)
        {
            GameObject go = new GameObject(name);
            go.transform.SetParent(parent, false);
            MeshFilter mf = go.AddComponent<MeshFilter>();
            MeshRenderer mr = go.AddComponent<MeshRenderer>();
            mf.sharedMesh = mesh;
            mr.sharedMaterial = mat;
            mr.shadowCastingMode = ShadowCastingMode.Off;
            mr.receiveShadows = false;
            mr.lightProbeUsage = LightProbeUsage.Off;
            return go;
        }

        static void FlatQuad(MeshBuilder mb, float x0, float z0, float x1, float z1, float y, Color c)
        {
            mb.AddQuad(new Vector3(x0, y, z0), new Vector3(x0, y, z1), new Vector3(x1, y, z1), new Vector3(x1, y, z0), c);
        }

        static void LineRect(MeshBuilder mb, float cx, float cz, float sx, float sz, Color c)
        {
            FlatQuad(mb, cx - sx * 0.5f, cz - sz * 0.5f, cx + sx * 0.5f, cz + sz * 0.5f, 0.02f, c);
        }

        public static GameObject BuildPitch(Transform parent, Material mat)
        {
            MeshBuilder mb = new MeshBuilder();
            float outerL = HalfL + Margin;
            float outerW = HalfW + Margin;

            // surround
            FlatQuad(mb, -outerL, -outerW, outerL, outerW, 0f, Palette.GrassFar);

            // mown stripes
            int stripes = 14;
            float sw = Length / stripes;
            for (int i = 0; i < stripes; i++)
            {
                float x0 = -HalfL + i * sw;
                Color c = (i % 2 == 0) ? Palette.GrassA : Palette.GrassB;
                FlatQuad(mb, x0, -HalfW, x0 + sw, HalfW, 0.005f, c);
            }

            Color w = Palette.LineWhite;
            float t = 0.14f;
            // touchlines and goal lines
            LineRect(mb, 0f, -HalfW, Length, t, w);
            LineRect(mb, 0f, HalfW, Length, t, w);
            LineRect(mb, -HalfL, 0f, t, Width, w);
            LineRect(mb, HalfL, 0f, t, Width, w);
            // halfway line
            LineRect(mb, 0f, 0f, t, Width, w);
            // centre circle
            Circle(mb, 0f, 0f, 9.15f, t, w);
            Disc(mb, 0f, 0f, 0.22f, w);
            // penalty and goal areas
            for (int s = -1; s <= 1; s += 2)
            {
                float gl = s * HalfL;
                float paDepth = 16.5f;
                float paHalf = 20.16f;
                float gaDepth = 5.5f;
                float gaHalf = 9.16f;
                LineRect(mb, gl - s * paDepth * 0.5f, -paHalf, paDepth, t, w);
                LineRect(mb, gl - s * paDepth * 0.5f, paHalf, paDepth, t, w);
                LineRect(mb, gl - s * paDepth, 0f, t, paHalf * 2f, w);
                LineRect(mb, gl - s * gaDepth * 0.5f, -gaHalf, gaDepth, t, w);
                LineRect(mb, gl - s * gaDepth * 0.5f, gaHalf, gaDepth, t, w);
                LineRect(mb, gl - s * gaDepth, 0f, t, gaHalf * 2f, w);
                Disc(mb, gl - s * 11f, 0f, 0.22f, w);
                Arc(mb, gl - s * 11f, 0f, 9.15f, s > 0 ? 130f : -50f, s > 0 ? 230f : 50f, t, w);
                // corner arcs
                Arc(mb, gl, -HalfW, 1f, s > 0 ? 270f : 90f, s > 0 ? 360f : 180f, t, w);
                Arc(mb, gl, HalfW, 1f, s > 0 ? 180f : 0f, s > 0 ? 270f : 90f, t, w);
            }

            // technical areas
            LineRect(mb, 0f, -HalfW - 1.2f, 60f, t, Palette.WithAlpha(w, 0.5f));

            Mesh mesh = mb.Build("pitch");
            return Object("pitch", mesh, mat, parent);
        }

        static void Circle(MeshBuilder mb, float cx, float cz, float r, float t, Color c)
        {
            Arc(mb, cx, cz, r, 0f, 360f, t, c);
        }

        static void Disc(MeshBuilder mb, float cx, float cz, float r, Color c)
        {
            mb.AddDisc(new Vector3(cx, 0.02f, cz), Vector3.up, r, 12, c);
        }

        static void Arc(MeshBuilder mb, float cx, float cz, float r, float a0, float a1, float t, Color c)
        {
            int steps = Mathf.Max(8, Mathf.RoundToInt(Mathf.Abs(a1 - a0) / 6f));
            for (int i = 0; i < steps; i++)
            {
                float t0 = Mathf.Lerp(a0, a1, (float)i / steps) * Mathf.Deg2Rad;
                float t1 = Mathf.Lerp(a0, a1, (float)(i + 1) / steps) * Mathf.Deg2Rad;
                float rr = r;
                Vector3 p0 = new Vector3(cx + Mathf.Cos(t0) * rr, 0.02f, cz + Mathf.Sin(t0) * rr);
                Vector3 p1 = new Vector3(cx + Mathf.Cos(t1) * rr, 0.02f, cz + Mathf.Sin(t1) * rr);
                Vector3 dir0 = new Vector3(-Mathf.Sin(t0), 0f, Mathf.Cos(t0)) * (t * 0.5f);
                Vector3 dir1 = new Vector3(-Mathf.Sin(t1), 0f, Mathf.Cos(t1)) * (t * 0.5f);
                mb.AddQuad(p0 - dir0, p0 + dir0, p1 + dir1, p1 - dir1, c);
            }
        }

        public static GameObject BuildGoals(Transform parent, Material mat, Material netMat)
        {
            MeshBuilder frame = new MeshBuilder();
            MeshBuilder nets = new MeshBuilder();
            for (int s = -1; s <= 1; s += 2)
            {
                float gl = s * HalfL;
                float depth = 2.2f;
                float back = gl + s * depth;
                Vector3 postL = new Vector3(gl, 0f, -GoalHalf);
                Vector3 postR = new Vector3(gl, 0f, GoalHalf);
                frame.AddCylinderBetween(postL, postL + Vector3.up * GoalHeight, PostRadius, PostRadius, 8, Color.white);
                frame.AddCylinderBetween(postR, postR + Vector3.up * GoalHeight, PostRadius, PostRadius, 8, Color.white);
                frame.AddCylinderBetween(postL + Vector3.up * GoalHeight, postR + Vector3.up * GoalHeight, PostRadius, PostRadius, 8, Color.white);
                // back frame
                Vector3 bL = new Vector3(back, 0f, -GoalHalf);
                Vector3 bR = new Vector3(back, 0f, GoalHalf);
                frame.AddCylinderBetween(bL, bR, PostRadius * 0.8f, PostRadius * 0.8f, 6, Color.white);
                frame.AddCylinderBetween(postL + Vector3.up * GoalHeight, bL + Vector3.up * (GoalHeight * 0.55f), PostRadius * 0.7f, PostRadius * 0.7f, 6, Color.white);
                frame.AddCylinderBetween(postR + Vector3.up * GoalHeight, bR + Vector3.up * (GoalHeight * 0.55f), PostRadius * 0.7f, PostRadius * 0.7f, 6, Color.white);
                frame.AddCylinderBetween(bL, bL + Vector3.up * (GoalHeight * 0.55f), PostRadius * 0.7f, PostRadius * 0.7f, 6, Color.white);
                frame.AddCylinderBetween(bR, bR + Vector3.up * (GoalHeight * 0.55f), PostRadius * 0.7f, PostRadius * 0.7f, 6, Color.white);

                Color netCol = new Color(1f, 1f, 1f, 0.32f);
                Vector3 right = new Vector3(0f, 0f, GoalHalf * 2f);
                Vector3 up = Vector3.up * (GoalHeight * 0.62f);
                nets.AddNetPanel(new Vector3(back, 0f, -GoalHalf), right, up, 22, 8, 0.03f, netCol);
                Vector3 sideUp = Vector3.up * GoalHeight;
                nets.AddNetPanel(new Vector3(gl, 0f, -GoalHalf), new Vector3(s * depth, 0f, 0f), sideUp * 0.62f, 8, 8, 0.03f, netCol);
                nets.AddNetPanel(new Vector3(gl, 0f, GoalHalf), new Vector3(s * depth, 0f, 0f), sideUp * 0.62f, 8, 8, 0.03f, netCol);
                nets.AddNetPanel(new Vector3(gl, GoalHeight, -GoalHalf), new Vector3(s * depth, 0f, 0f), new Vector3(0f, 0f, GoalHalf * 2f), 8, 16, 0.03f, netCol);
            }
            GameObject a = Object("goal_frame", frame.Build("goal_frame"), mat, parent);
            GameObject b = Object("goal_nets", nets.Build("goal_nets"), netMat, parent);
            return b;
        }

        public static GameObject BuildStadium(Transform parent, Material mat, Material crowdMat, Material roofMat)
        {
            MeshBuilder stands = new MeshBuilder();
            MeshBuilder crowd = new MeshBuilder();

            // long sides
            for (int s = -1; s <= 1; s += 2)
            {
                float zBase = s * (HalfW + Margin + 1.5f);
                float len = Length + Margin * 2f;
                for (int tier = 0; tier < 9; tier++)
                {
                    float h = 0.9f + tier * 1.15f;
                    float depth = 1.35f;
                    float z = zBase + s * (tier * depth);
                    stands.AddBox(new Vector3(0f, h * 0.5f, z), new Vector3(len, h, depth), tier % 2 == 0 ? Palette.StandDark : Palette.StandMid);
                    CrowdRow(crowd, new Vector3(-len * 0.5f, h, z - s * 0.3f), new Vector3(len, 0f, 0f), s, 118);
                }
                // roof
                stands.AddBox(new Vector3(0f, 13.5f, zBase + s * 7.5f), new Vector3(len, 0.7f, 17f), Palette.Roof);
                stands.AddBox(new Vector3(0f, 11.2f, zBase + s * 15.6f), new Vector3(len, 5.2f, 0.6f), Palette.StandMid);
            }

            // ends
            for (int s = -1; s <= 1; s += 2)
            {
                float xBase = s * (HalfL + Margin + 1.5f);
                float len = Width + Margin * 2f;
                for (int tier = 0; tier < 7; tier++)
                {
                    float h = 0.9f + tier * 1.15f;
                    float depth = 1.35f;
                    float x = xBase + s * (tier * depth);
                    stands.AddBox(new Vector3(x, h * 0.5f, 0f), new Vector3(depth, h, len), tier % 2 == 0 ? Palette.StandDark : Palette.StandMid);
                    CrowdRow(crowd, new Vector3(x - s * 0.3f, h, -len * 0.5f), new Vector3(0f, 0f, len), s, 74);
                }
                stands.AddBox(new Vector3(xBase + s * 6.5f, 11.5f, 0f), new Vector3(15f, 0.7f, len), Palette.Roof);
            }

            // floodlight pylons
            for (int i = 0; i < 4; i++)
            {
                float x = (i % 2 == 0 ? -1f : 1f) * (HalfL + 16f);
                float z = (i < 2 ? -1f : 1f) * (HalfW + 18f);
                stands.AddCylinderBetween(new Vector3(x, 0f, z), new Vector3(x, 24f, z), 0.45f, 0.28f, 8, Palette.StandMid);
                Matrix4x4 m = Matrix4x4.TRS(new Vector3(x, 24f, z), Quaternion.LookRotation(new Vector3(-x, 0f, -z).normalized), Vector3.one);
                stands.AddBoxMatrix(m, new Vector3(6f, 3f, 0.5f), Palette.StandDark);
                for (int k = 0; k < 3; k++)
                {
                    Matrix4x4 lm = Matrix4x4.TRS(new Vector3(x, 24f + k * 0.9f - 0.9f, z), Quaternion.LookRotation(new Vector3(-x, 0f, -z).normalized), Vector3.one);
                    stands.AddBoxMatrix(lm, new Vector3(5.4f, 0.5f, 0.2f), Palette.Floodlight);
                }
            }

            GameObject s1 = Object("stands", stands.Build("stands"), mat, parent);
            GameObject s2 = Object("crowd", crowd.Build("crowd"), crowdMat, parent);
            return s2;
        }

        static void CrowdRow(MeshBuilder mb, Vector3 start, Vector3 span, float side, int count)
        {
            Vector3 step = span / count;
            for (int i = 0; i < count; i++)
            {
                float t = Random.Range(0.0f, 1.0f);
                Color c;
                if (t < 0.45f) c = Color.Lerp(new Color(0.85f, 0.85f, 0.9f, 1f), new Color(0.4f, 0.45f, 0.55f, 1f), Random.value);
                else if (t < 0.7f) c = Color.Lerp(Palette.TeamKit(Random.Range(0, 8)), Color.black, Random.Range(0f, 0.35f));
                else c = Color.Lerp(new Color(0.95f, 0.75f, 0.25f, 1f), new Color(0.75f, 0.25f, 0.3f, 1f), Random.value);

                Vector3 p = start + step * (i + 0.5f);
                float w = 0.42f;
                float h = 0.55f + Random.Range(-0.06f, 0.08f);
                Vector3 dir = span.normalized;
                Vector3 a = p - dir * w * 0.5f;
                Vector3 b = p + dir * w * 0.5f;
                mb.AddQuad(a, b, b + Vector3.up * h, a + Vector3.up * h, c);
                mb.AddSphere(p + Vector3.up * (h + 0.12f), 0.13f, 5, 3, c);
            }
        }

        /// <summary>A sky dome so the horizon is not empty black behind the stands.</summary>
        public static GameObject BuildSky(Transform parent, Material mat)
        {
            MeshBuilder mb = new MeshBuilder();
            int seg = 40;
            float r = 230f;
            float yTop = 120f;
            float yBot = -6f;
            Color cTop = new Color(0.015f, 0.022f, 0.045f, 1f);
            Color cMid = new Color(0.055f, 0.075f, 0.135f, 1f);
            Color cHor = new Color(0.11f, 0.14f, 0.20f, 1f);
            for (int i = 0; i < seg; i++)
            {
                float a0 = (float)i / seg * Mathf.PI * 2f;
                float a1 = (float)(i + 1) / seg * Mathf.PI * 2f;
                Vector3 p0 = new Vector3(Mathf.Cos(a0) * r, 0f, Mathf.Sin(a0) * r);
                Vector3 p1 = new Vector3(Mathf.Cos(a1) * r, 0f, Mathf.Sin(a1) * r);
                // two bands: horizon to mid, mid to top
                mb.AddQuad(p0 + Vector3.up * yBot, p1 + Vector3.up * yBot,
                           p1 + Vector3.up * 26f, p0 + Vector3.up * 26f, cHor);
                mb.AddQuad(p0 + Vector3.up * 26f, p1 + Vector3.up * 26f,
                           p1 + Vector3.up * 60f, p0 + Vector3.up * 60f, cMid);
                mb.AddQuad(p0 + Vector3.up * 60f, p1 + Vector3.up * 60f,
                           p1 + Vector3.up * yTop, p0 + Vector3.up * yTop, cTop);
            }
            return Object("sky", mb.Build("sky"), mat, parent);
        }

        /// <summary>Corner flags, because their absence is the first thing you notice on a pitch.</summary>
        public static GameObject BuildFlags(Transform parent, Material mat)
        {
            MeshBuilder mb = new MeshBuilder();
            for (int sx = -1; sx <= 1; sx += 2)
            {
                for (int sz = -1; sz <= 1; sz += 2)
                {
                    Vector3 basePos = new Vector3(sx * HalfL, 0f, sz * HalfW);
                    mb.AddCylinderBetween(basePos, basePos + Vector3.up * 1.6f, 0.035f, 0.03f, 6, Color.white);
                    Vector3 a = basePos + Vector3.up * 1.6f;
                    Vector3 b = a + new Vector3(-sx * 0.42f, 0f, 0f);
                    Vector3 c = a + new Vector3(-sx * 0.42f, -0.28f, 0f);
                    mb.AddTri(a, b, c, Palette.Accent2);
                }
            }
            return Object("flags", mb.Build("flags"), mat, parent);
        }

        /// <summary>Dugouts on the far touchline.</summary>
        public static GameObject BuildDugouts(Transform parent, Material mat)
        {
            MeshBuilder mb = new MeshBuilder();
            for (int i = -1; i <= 1; i += 2)
            {
                float x = i * 18f;
                float z = HalfW + 3.2f;
                mb.AddBox(new Vector3(x, 0.45f, z), new Vector3(11f, 0.9f, 2.4f), Palette.StandDark);
                mb.AddBox(new Vector3(x, 1.9f, z + 1.0f), new Vector3(11f, 0.14f, 2.6f), Palette.Roof);
                mb.AddBox(new Vector3(x - 5.4f, 1.1f, z), new Vector3(0.14f, 2.2f, 2.4f), Palette.StandMid);
                mb.AddBox(new Vector3(x + 5.4f, 1.1f, z), new Vector3(0.14f, 2.2f, 2.4f), Palette.StandMid);
            }
            return Object("dugouts", mb.Build("dugouts"), mat, parent);
        }

        public static GameObject BuildBoards(Transform parent, Material mat)
        {
            MeshBuilder mb = new MeshBuilder();
            float y = 0.55f;
            for (int s = -1; s <= 1; s += 2)
            {
                float z = s * (HalfW + 2.2f);
                for (int i = 0; i < 12; i++)
                {
                    float x = -HalfL - 6f + i * 9.6f;
                    Color c = i % 3 == 0 ? Palette.Accent : (i % 3 == 1 ? new Color(0.12f, 0.16f, 0.22f) : new Color(0.9f, 0.92f, 0.95f));
                    mb.AddBox(new Vector3(x + 4.6f, y, z), new Vector3(9.2f, 1.1f, 0.12f), c);
                }
            }
            return Object("boards", mb.Build("boards"), mat, parent);
        }
    }
}
