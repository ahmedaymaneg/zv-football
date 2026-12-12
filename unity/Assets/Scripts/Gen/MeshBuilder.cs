using System.Collections.Generic;
using UnityEngine;

namespace ZV
{
    /// <summary>
    /// Accumulates procedural geometry so a whole prop becomes one mesh and one draw call.
    /// Every vertex carries a colour which the ZV/Toon and ZV/Transparent shaders multiply
    /// into the material tint. No imported models exist anywhere in this project.
    /// </summary>
    public class MeshBuilder
    {
        public readonly List<Vector3> verts = new List<Vector3>();
        public readonly List<Vector3> norms = new List<Vector3>();
        public readonly List<Vector2> uvs = new List<Vector2>();
        public readonly List<Color> cols = new List<Color>();
        public readonly List<int> tris = new List<int>();

        public int VertCount { get { return verts.Count; } }

        public void Clear()
        {
            verts.Clear(); norms.Clear(); uvs.Clear(); cols.Clear(); tris.Clear();
        }

        int Push(Vector3 v, Vector3 n, Vector2 uv, Color c)
        {
            verts.Add(v); norms.Add(n); uvs.Add(uv); cols.Add(c);
            return verts.Count - 1;
        }

        public void AddTri(Vector3 a, Vector3 b, Vector3 c, Color col)
        {
            Vector3 n = Vector3.Cross(b - a, c - a);
            if (n.sqrMagnitude < 1e-10f) n = Vector3.up; else n.Normalize();
            int i0 = Push(a, n, new Vector2(0f, 0f), col);
            int i1 = Push(b, n, new Vector2(1f, 0f), col);
            int i2 = Push(c, n, new Vector2(0.5f, 1f), col);
            tris.Add(i0); tris.Add(i1); tris.Add(i2);
        }

        public void AddQuad(Vector3 a, Vector3 b, Vector3 c, Vector3 d, Color col)
        {
            AddQuad(a, b, c, d, col, new Vector2(0f, 0f), new Vector2(1f, 0f), new Vector2(1f, 1f), new Vector2(0f, 1f));
        }

        public void AddQuad(Vector3 a, Vector3 b, Vector3 c, Vector3 d, Color col,
                            Vector2 ua, Vector2 ub, Vector2 uc, Vector2 ud)
        {
            Vector3 n = Vector3.Cross(b - a, c - a);
            if (n.sqrMagnitude < 1e-10f) n = Vector3.up; else n.Normalize();
            int i0 = Push(a, n, ua, col);
            int i1 = Push(b, n, ub, col);
            int i2 = Push(c, n, uc, col);
            int i3 = Push(d, n, ud, col);
            tris.Add(i0); tris.Add(i1); tris.Add(i2);
            tris.Add(i0); tris.Add(i2); tris.Add(i3);
        }

        public void AddBox(Vector3 center, Vector3 size, Color col)
        {
            AddBoxMatrix(Matrix4x4.TRS(center, Quaternion.identity, Vector3.one), size, col);
        }

        public void AddBoxMatrix(Matrix4x4 m, Vector3 size, Color col)
        {
            Vector3 h = size * 0.5f;
            Vector3 p000 = m.MultiplyPoint3x4(new Vector3(-h.x, -h.y, -h.z));
            Vector3 p100 = m.MultiplyPoint3x4(new Vector3(h.x, -h.y, -h.z));
            Vector3 p110 = m.MultiplyPoint3x4(new Vector3(h.x, h.y, -h.z));
            Vector3 p010 = m.MultiplyPoint3x4(new Vector3(-h.x, h.y, -h.z));
            Vector3 p001 = m.MultiplyPoint3x4(new Vector3(-h.x, -h.y, h.z));
            Vector3 p101 = m.MultiplyPoint3x4(new Vector3(h.x, -h.y, h.z));
            Vector3 p111 = m.MultiplyPoint3x4(new Vector3(h.x, h.y, h.z));
            Vector3 p011 = m.MultiplyPoint3x4(new Vector3(-h.x, h.y, h.z));
            AddQuad(p000, p010, p110, p100, col);
            AddQuad(p001, p101, p111, p011, col);
            AddQuad(p000, p001, p011, p010, col);
            AddQuad(p100, p110, p111, p101, col);
            AddQuad(p010, p011, p111, p110, col);
            AddQuad(p000, p100, p101, p001, col);
        }

        public void AddCylinder(Vector3 baseCenter, float radius, float height, int seg, Color col, bool caps)
        {
            seg = Mathf.Max(3, seg);
            Vector3 top = baseCenter + Vector3.up * height;
            for (int i = 0; i < seg; i++)
            {
                float a0 = (float)i / seg * Mathf.PI * 2f;
                float a1 = (float)(i + 1) / seg * Mathf.PI * 2f;
                Vector3 d0 = new Vector3(Mathf.Cos(a0), 0f, Mathf.Sin(a0));
                Vector3 d1 = new Vector3(Mathf.Cos(a1), 0f, Mathf.Sin(a1));
                int i0 = Push(baseCenter + d0 * radius, d0, new Vector2((float)i / seg, 0f), col);
                int i1 = Push(baseCenter + d1 * radius, d1, new Vector2((float)(i + 1) / seg, 0f), col);
                int i2 = Push(top + d1 * radius, d1, new Vector2((float)(i + 1) / seg, 1f), col);
                int i3 = Push(top + d0 * radius, d0, new Vector2((float)i / seg, 1f), col);
                tris.Add(i0); tris.Add(i2); tris.Add(i1);
                tris.Add(i0); tris.Add(i3); tris.Add(i2);
            }
            if (caps)
            {
                AddDisc(baseCenter, Vector3.down, radius, seg, col);
                AddDisc(top, Vector3.up, radius, seg, col);
            }
        }

        public void AddCylinderBetween(Vector3 p0, Vector3 p1, float r0, float r1, int seg, Color col)
        {
            Vector3 axis = p1 - p0;
            float len = axis.magnitude;
            if (len < 1e-5f) return;
            Vector3 dir = axis / len;
            Vector3 up = Mathf.Abs(Vector3.Dot(dir, Vector3.up)) > 0.95f ? Vector3.right : Vector3.up;
            Vector3 side = Vector3.Cross(dir, up).normalized;
            Vector3 fwd = Vector3.Cross(side, dir).normalized;
            seg = Mathf.Max(3, seg);
            for (int i = 0; i < seg; i++)
            {
                float a0 = (float)i / seg * Mathf.PI * 2f;
                float a1 = (float)(i + 1) / seg * Mathf.PI * 2f;
                Vector3 n0 = (side * Mathf.Cos(a0) + fwd * Mathf.Sin(a0));
                Vector3 n1 = (side * Mathf.Cos(a1) + fwd * Mathf.Sin(a1));
                int i0 = Push(p0 + n0 * r0, n0, new Vector2((float)i / seg, 0f), col);
                int i1 = Push(p0 + n1 * r0, n1, new Vector2((float)(i + 1) / seg, 0f), col);
                int i2 = Push(p1 + n1 * r1, n1, new Vector2((float)(i + 1) / seg, 1f), col);
                int i3 = Push(p1 + n0 * r1, n0, new Vector2((float)i / seg, 1f), col);
                tris.Add(i0); tris.Add(i2); tris.Add(i1);
                tris.Add(i0); tris.Add(i3); tris.Add(i2);
            }
            AddDisc(p0, -dir, r0, seg, col);
            AddDisc(p1, dir, r1, seg, col);
        }

        public void AddDisc(Vector3 center, Vector3 normal, float radius, int seg, Color col)
        {
            seg = Mathf.Max(3, seg);
            Vector3 n = normal.normalized;
            Vector3 up = Mathf.Abs(Vector3.Dot(n, Vector3.up)) > 0.95f ? Vector3.right : Vector3.up;
            Vector3 side = Vector3.Cross(n, up).normalized;
            Vector3 fwd = Vector3.Cross(side, n).normalized;
            int c = Push(center, n, new Vector2(0.5f, 0.5f), col);
            for (int i = 0; i < seg; i++)
            {
                float a0 = (float)i / seg * Mathf.PI * 2f;
                float a1 = (float)(i + 1) / seg * Mathf.PI * 2f;
                Vector3 p0 = center + (side * Mathf.Cos(a0) + fwd * Mathf.Sin(a0)) * radius;
                Vector3 p1 = center + (side * Mathf.Cos(a1) + fwd * Mathf.Sin(a1)) * radius;
                int i0 = Push(p0, n, new Vector2(0.5f + Mathf.Cos(a0) * 0.5f, 0.5f + Mathf.Sin(a0) * 0.5f), col);
                int i1 = Push(p1, n, new Vector2(0.5f + Mathf.Cos(a1) * 0.5f, 0.5f + Mathf.Sin(a1) * 0.5f), col);
                tris.Add(c); tris.Add(i0); tris.Add(i1);
            }
        }

        public void AddSphere(Vector3 center, float radius, int seg, int rings, Color col)
        {
            seg = Mathf.Max(4, seg);
            rings = Mathf.Max(2, rings);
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
                    Vector3 n00 = new Vector3(Mathf.Sin(phi0) * Mathf.Cos(th0), Mathf.Cos(phi0), Mathf.Sin(phi0) * Mathf.Sin(th0));
                    Vector3 n01 = new Vector3(Mathf.Sin(phi0) * Mathf.Cos(th1), Mathf.Cos(phi0), Mathf.Sin(phi0) * Mathf.Sin(th1));
                    Vector3 n10 = new Vector3(Mathf.Sin(phi1) * Mathf.Cos(th0), Mathf.Cos(phi1), Mathf.Sin(phi1) * Mathf.Sin(th0));
                    Vector3 n11 = new Vector3(Mathf.Sin(phi1) * Mathf.Cos(th1), Mathf.Cos(phi1), Mathf.Sin(phi1) * Mathf.Sin(th1));
                    int i00 = Push(center + n00 * radius, n00, new Vector2(u0, 1f - v0), col);
                    int i01 = Push(center + n01 * radius, n01, new Vector2(u1, 1f - v0), col);
                    int i10 = Push(center + n10 * radius, n10, new Vector2(u0, 1f - v1), col);
                    int i11 = Push(center + n11 * radius, n11, new Vector2(u1, 1f - v1), col);
                    tris.Add(i00); tris.Add(i10); tris.Add(i11);
                    tris.Add(i00); tris.Add(i11); tris.Add(i01);
                }
            }
        }

        public void AddCapsule(Vector3 p0, Vector3 p1, float radius, int seg, Color col)
        {
            AddCylinderBetween(p0, p1, radius, radius, seg, col);
            AddSphere(p0, radius, seg, Mathf.Max(3, seg / 2), col);
            AddSphere(p1, radius, seg, Mathf.Max(3, seg / 2), col);
        }

        public void AddTaperedBox(Matrix4x4 m, Vector3 bottomSize, Vector3 topSize, float height, Color col)
        {
            Vector3 bh = bottomSize * 0.5f;
            Vector3 th = topSize * 0.5f;
            Vector3 b0 = m.MultiplyPoint3x4(new Vector3(-bh.x, 0f, -bh.z));
            Vector3 b1 = m.MultiplyPoint3x4(new Vector3(bh.x, 0f, -bh.z));
            Vector3 b2 = m.MultiplyPoint3x4(new Vector3(bh.x, 0f, bh.z));
            Vector3 b3 = m.MultiplyPoint3x4(new Vector3(-bh.x, 0f, bh.z));
            Vector3 t0 = m.MultiplyPoint3x4(new Vector3(-th.x, height, -th.z));
            Vector3 t1 = m.MultiplyPoint3x4(new Vector3(th.x, height, -th.z));
            Vector3 t2 = m.MultiplyPoint3x4(new Vector3(th.x, height, th.z));
            Vector3 t3 = m.MultiplyPoint3x4(new Vector3(-th.x, height, th.z));
            AddQuad(b0, t0, t1, b1, col);
            AddQuad(b1, t1, t2, b2, col);
            AddQuad(b2, t2, t3, b3, col);
            AddQuad(b3, t3, t0, b0, col);
            AddQuad(t0, t3, t2, t1, col);
            AddQuad(b0, b1, b2, b3, col);
        }

        public void AddNetPanel(Vector3 origin, Vector3 right, Vector3 up, int cols, int rows, float thickness, Color col)
        {
            for (int i = 0; i <= cols; i++)
            {
                float t = (float)i / cols;
                Vector3 a = origin + right * (t - thickness * 0.5f);
                Vector3 b = origin + right * (t + thickness * 0.5f);
                AddQuad(a, b, b + up, a + up, col);
            }
            for (int j = 0; j <= rows; j++)
            {
                float t = (float)j / rows;
                Vector3 a = origin + up * (t - thickness * 0.5f);
                Vector3 b = origin + up * (t + thickness * 0.5f);
                AddQuad(a, a + right, b + right, b, col);
            }
        }

        public void AddMesh(Mesh m, Matrix4x4 tr, Color col)
        {
            if (m == null) return;
            int baseIndex = verts.Count;
            Vector3[] mv = m.vertices;
            Vector3[] mn = m.normals;
            Vector2[] mu = m.uv;
            Matrix4x4 nm = tr.inverse.transpose;
            for (int i = 0; i < mv.Length; i++)
            {
                Vector3 n = (mn != null && i < mn.Length) ? nm.MultiplyVector(mn[i]).normalized : Vector3.up;
                Vector2 uv = (mu != null && i < mu.Length) ? mu[i] : Vector2.zero;
                Push(tr.MultiplyPoint3x4(mv[i]), n, uv, col);
            }
            int[] mt = m.triangles;
            for (int i = 0; i < mt.Length; i++) tris.Add(baseIndex + mt[i]);
        }

        public Mesh Build(string name)
        {
            Mesh m = new Mesh();
            m.name = name;
            if (verts.Count > 65000) m.indexFormat = UnityEngine.Rendering.IndexFormat.UInt32;
            m.SetVertices(verts);
            m.SetNormals(norms);
            m.SetUVs(0, uvs);
            m.SetColors(cols);
            m.SetTriangles(tris, 0);
            m.RecalculateBounds();
            return m;
        }
    }
}
