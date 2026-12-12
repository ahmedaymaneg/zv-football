using UnityEngine;
using UnityEngine.Rendering;

namespace ZV
{
    /// <summary>The ball: one generated sphere, panels painted by vertex colour, plus a blob shadow.</summary>
    public class Ball
    {
        public const float Radius = 0.112f;
        public Transform tr;
        public Transform shadow;
        public Vector3 vel;
        public Vector3 spinAxis = Vector3.up;
        public float spinRate;

        static readonly Vector3[] Pents = BuildPentagonDirs();

        static Vector3[] BuildPentagonDirs()
        {
            float t = (1f + Mathf.Sqrt(5f)) * 0.5f;
            Vector3[] v = new Vector3[]
            {
                new Vector3(-1f, t, 0f), new Vector3(1f, t, 0f), new Vector3(-1f, -t, 0f), new Vector3(1f, -t, 0f),
                new Vector3(0f, -1f, t), new Vector3(0f, 1f, t), new Vector3(0f, -1f, -t), new Vector3(0f, 1f, -t),
                new Vector3(t, 0f, -1f), new Vector3(t, 0f, 1f), new Vector3(-t, 0f, -1f), new Vector3(-t, 0f, 1f)
            };
            for (int i = 0; i < v.Length; i++) v[i].Normalize();
            return v;
        }

        public static Ball Create(Transform parent)
        {
            Ball b = new Ball();
            MeshBuilder mb = new MeshBuilder();
            int seg = 26, rings = 16;
            for (int r = 0; r < rings; r++)
            {
                float v0 = (float)r / rings;
                float v1 = (float)(r + 1) / rings;
                float phi0 = v0 * Mathf.PI;
                float phi1 = v1 * Mathf.PI;
                for (int s = 0; s < seg; s++)
                {
                    float u0 = (float)s / seg;
                    float u1 = (float)(s + 1) / seg;
                    float th0 = u0 * Mathf.PI * 2f;
                    float th1 = u1 * Mathf.PI * 2f;
                    Vector3 n00 = Dir(phi0, th0);
                    Vector3 n01 = Dir(phi0, th1);
                    Vector3 n10 = Dir(phi1, th0);
                    Vector3 n11 = Dir(phi1, th1);
                    Color c00 = Panel(n00);
                    Color c01 = Panel(n01);
                    Color c10 = Panel(n10);
                    Color c11 = Panel(n11);
                    mb.AddQuad(n00 * Radius, n10 * Radius, n11 * Radius, n01 * Radius, c00);
                }
            }
            GameObject go = World.Object("ball", mb.Build("ball"), Mats.Toon, parent);
            b.tr = go.transform;

            MeshBuilder sm = new MeshBuilder();
            sm.AddDisc(Vector3.zero, Vector3.up, Radius * 1.5f, 14, new Color(0f, 0f, 0f, 0.35f));
            GameObject sh = World.Object("ball_shadow", sm.Build("ball_shadow"), Mats.Transparent, parent);
            b.shadow = sh.transform;
            return b;
        }

        static Vector3 Dir(float phi, float th)
        {
            return new Vector3(Mathf.Sin(phi) * Mathf.Cos(th), Mathf.Cos(phi), Mathf.Sin(phi) * Mathf.Sin(th));
        }

        static Color Panel(Vector3 n)
        {
            float best = -1f;
            for (int i = 0; i < Pents.Length; i++)
            {
                float d = Vector3.Dot(n, Pents[i]);
                if (d > best) best = d;
            }
            return best > 0.935f ? Palette.BallDark : Palette.BallWhite;
        }

        public void Step(float dt)
        {
            if (tr == null) return;
            Vector3 p = tr.position + vel * dt;
            if (p.y < Radius)
            {
                p.y = Radius;
                if (vel.y < 0f)
                {
                    vel.y = -vel.y * 0.55f;
                    if (vel.y < 0.4f) vel.y = 0f;
                }
                vel.x *= 0.985f;
                vel.z *= 0.985f;
            }
            vel.y -= 9.81f * dt;
            vel *= (1f - 0.06f * dt);
            tr.position = p;
            if (spinRate > 0.001f && vel.sqrMagnitude > 0.5f)
            {
                tr.Rotate(spinAxis, spinRate * dt, Space.World);
            }
            if (shadow != null)
            {
                shadow.position = new Vector3(p.x, 0.03f, p.z);
                float h = Mathf.Max(0f, p.y - Radius);
                float s = Mathf.Clamp(1.35f - h * 0.06f, 0.55f, 1.35f);
                shadow.localScale = new Vector3(s, 1f, s);
            }
        }

        public void Place(Vector3 p)
        {
            vel = Vector3.zero;
            spinRate = 0f;
            if (tr != null) tr.position = new Vector3(p.x, Mathf.Max(p.y, Radius), p.z);
        }
    }
}
