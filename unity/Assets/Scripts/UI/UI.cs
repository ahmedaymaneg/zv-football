using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace ZV
{
    public enum Align { Left, Center, Right }

    /// <summary>One layer of UI quads, in pixel space with y pointing up.</summary>
    public class UIBatch
    {
        public readonly List<Vector3> verts = new List<Vector3>();
        public readonly List<Vector2> uvs = new List<Vector2>();
        public readonly List<Color> cols = new List<Color>();
        public readonly List<int> tris = new List<int>();

        public void Clear()
        {
            verts.Clear(); uvs.Clear(); cols.Clear(); tris.Clear();
        }

        public void Quad(float x, float yTop, float w, float h, Color c,
                         float u0, float v0, float u1, float v1)
        {
            int i = verts.Count;
            verts.Add(new Vector3(x, yTop, 0f)); uvs.Add(new Vector2(u0, v1)); cols.Add(c);
            verts.Add(new Vector3(x + w, yTop, 0f)); uvs.Add(new Vector2(u1, v1)); cols.Add(c);
            verts.Add(new Vector3(x + w, yTop - h, 0f)); uvs.Add(new Vector2(u1, v0)); cols.Add(c);
            verts.Add(new Vector3(x, yTop - h, 0f)); uvs.Add(new Vector2(u0, v0)); cols.Add(c);
            tris.Add(i); tris.Add(i + 1); tris.Add(i + 2);
            tris.Add(i); tris.Add(i + 2); tris.Add(i + 3);
        }

        public void Tri(Vector3 a, Vector3 b, Vector3 c, Color col, float u, float v)
        {
            int i = verts.Count;
            verts.Add(a); uvs.Add(new Vector2(u, v)); cols.Add(col);
            verts.Add(b); uvs.Add(new Vector2(u, v)); cols.Add(col);
            verts.Add(c); uvs.Add(new Vector2(u, v)); cols.Add(col);
            tris.Add(i); tris.Add(i + 1); tris.Add(i + 2);
        }

        public void Apply(Mesh m)
        {
            m.Clear();
            if (verts.Count > 65000) m.indexFormat = IndexFormat.UInt32;
            m.SetVertices(verts);
            m.SetUVs(0, uvs);
            m.SetColors(cols);
            m.SetTriangles(tris, 0);
            m.RecalculateBounds();
        }
    }

    /// <summary>
    /// Immediate mode UI on a fixed 1600x900 virtual canvas, letterboxed to the device.
    /// Each layer has its own solid, regular-text and bold-text batches so solid fills never
    /// pick up the font atlas. Everything is generated: no uGUI and no imported art.
    /// </summary>
    public class UI
    {
        public const float VW = 1600f;
        public const float VH = 900f;
        public const int Layers = 4;

        public UIFont Reg;
        public UIFont Bold;
        public float Scale = 1f;
        public float OffX;
        public float OffY;
        public int ForceW;
        public int ForceH;

        public float SW { get { return ForceW > 0 ? ForceW : Screen.width; } }
        public float SH { get { return ForceH > 0 ? ForceH : Screen.height; } }

        readonly UIBatch[] solid = new UIBatch[Layers];
        readonly UIBatch[] textReg = new UIBatch[Layers];
        readonly UIBatch[] textBold = new UIBatch[Layers];
        readonly Mesh[] meshes = new Mesh[Layers * 3];

        public bool PointerDown;
        public bool PointerPressed;
        public bool PointerReleased;
        public Vector2 Pointer;

        int idCounter;
        int pressId;

        public void Init(Transform parent, Shader uiShader, Texture2D whiteTex)
        {
            for (int i = 0; i < Layers; i++)
            {
                solid[i] = new UIBatch();
                textReg[i] = new UIBatch();
                textBold[i] = new UIBatch();
                MakeRenderer(parent, i * 3 + 0, uiShader, whiteTex, 3200 + i * 3);
                MakeRenderer(parent, i * 3 + 1, uiShader, Reg != null ? Reg.tex : whiteTex, 3201 + i * 3);
                MakeRenderer(parent, i * 3 + 2, uiShader, Bold != null ? Bold.tex : whiteTex, 3202 + i * 3);
            }
        }

        void MakeRenderer(Transform parent, int index, Shader uiShader, Texture2D tex, int queue)
        {
            GameObject go = new GameObject("ui_" + index);
            go.transform.SetParent(parent, false);
            MeshFilter mf = go.AddComponent<MeshFilter>();
            MeshRenderer mr = go.AddComponent<MeshRenderer>();
            Mesh m = new Mesh();
            m.name = "ui_" + index;
            m.MarkDynamic();
            mf.sharedMesh = m;
            meshes[index] = m;
            Material mat = new Material(uiShader);
            mat.mainTexture = tex;
            mat.renderQueue = queue;
            mr.sharedMaterial = mat;
            mr.shadowCastingMode = ShadowCastingMode.Off;
            mr.receiveShadows = false;
            mr.lightProbeUsage = LightProbeUsage.Off;
        }

        public void Begin()
        {
            float sw = SW;
            float sh = SH;
            Scale = Mathf.Min(sw / VW, sh / VH);
            if (Scale <= 0f) Scale = 1f;
            OffX = (sw - VW * Scale) * 0.5f;
            OffY = (sh - VH * Scale) * 0.5f;

            for (int i = 0; i < Layers; i++)
            {
                solid[i].Clear();
                textReg[i].Clear();
                textBold[i].Clear();
            }
            idCounter = 1;

            Vector2 sp;
            bool d;
            if (Input.touchCount > 0)
            {
                Touch t = Input.GetTouch(0);
                sp = t.position;
                d = t.phase != TouchPhase.Ended && t.phase != TouchPhase.Canceled;
            }
            else
            {
                sp = Input.mousePosition;
                d = Input.GetMouseButton(0);
            }
            float vx = (sp.x - OffX) / Scale;
            float vy = ((sh - sp.y) - OffY) / Scale;
            Pointer = new Vector2(vx, vy);
            PointerPressed = d && !PointerDown;
            PointerReleased = !d && PointerDown;
            PointerDown = d;
        }

        public void End()
        {
            for (int i = 0; i < Layers; i++)
            {
                solid[i].Apply(meshes[i * 3]);
                textReg[i].Apply(meshes[i * 3 + 1]);
                textBold[i].Apply(meshes[i * 3 + 2]);
            }
            if (PointerReleased) pressId = 0;
        }

        void PushQuad(UIBatch b, float x, float yTop, float w, float h, Color c,
                      float u0, float v0, float u1, float v1)
        {
            if (b == null || w <= 0f || h <= 0f) return;
            float px = OffX + x * Scale;
            float py = SH - (OffY + yTop * Scale);
            b.Quad(px, py, w * Scale, h * Scale, c, u0, v0, u1, v1);
        }

        public void Rect(int layer, float x, float y, float w, float h, Color c)
        {
            if (layer < 0 || layer >= Layers) return;
            PushQuad(solid[layer], x, y, w, h, c, 0f, 0f, 1f, 1f);
        }

        public void TexRect(int layer, float x, float yTop, float w, float h, Color c,
                            float u0, float v0, float u1, float v1, bool bold)
        {
            if (layer < 0 || layer >= Layers) return;
            PushQuad(bold ? textBold[layer] : textReg[layer], x, yTop, w, h, c, u0, v0, u1, v1);
        }

        public void Chamfer(int layer, float x, float y, float w, float h, float r, Color c)
        {
            if (layer < 0 || layer >= Layers) return;
            if (r <= 0.5f) { Rect(layer, x, y, w, h, c); return; }
            r = Mathf.Min(r, Mathf.Min(w, h) * 0.5f);
            Rect(layer, x + r, y, w - 2 * r, h, c);
            Rect(layer, x, y + r, r, h - 2 * r, c);
            Rect(layer, x + w - r, y + r, r, h - 2 * r, c);
            UIBatch b = solid[layer];
            float s = Scale;
            float px = OffX + x * s;
            float pyTop = SH - (OffY + y * s);
            float u = 0.5f;
            b.Tri(new Vector3(px + r * s, pyTop, 0f), new Vector3(px, pyTop - r * s, 0f), new Vector3(px + r * s, pyTop - r * s, 0f), c, u, u);
            b.Tri(new Vector3(px + (w - r) * s, pyTop, 0f), new Vector3(px + (w - r) * s, pyTop - r * s, 0f), new Vector3(px + w * s, pyTop - r * s, 0f), c, u, u);
            float by = pyTop - h * s;
            b.Tri(new Vector3(px, by + r * s, 0f), new Vector3(px + r * s, by, 0f), new Vector3(px + r * s, by + r * s, 0f), c, u, u);
            b.Tri(new Vector3(px + (w - r) * s, by + r * s, 0f), new Vector3(px + w * s, by + r * s, 0f), new Vector3(px + (w - r) * s, by, 0f), c, u, u);
        }

        public void Border(int layer, float x, float y, float w, float h, float t, Color c)
        {
            Rect(layer, x, y, w, t, c);
            Rect(layer, x, y + h - t, w, t, c);
            Rect(layer, x, y + t, t, h - 2 * t, c);
            Rect(layer, x + w - t, y + t, t, h - 2 * t, c);
        }

        public void Text(int layer, string s, float x, float y, float size, Color c, bool bold)
        {
            UIFont f = bold ? Bold : Reg;
            if (f == null || layer < 0 || layer >= Layers) return;
            f.Draw(this, layer, s, x, y + f.Ascent(size), size, c, bold);
        }

        public void TextAligned(int layer, string s, float anchorX, float y, float size, Color c, bool bold, Align a)
        {
            UIFont f = bold ? Bold : Reg;
            if (f == null) return;
            float w = f.Measure(s, size);
            float x = a == Align.Left ? anchorX : (a == Align.Center ? anchorX - w * 0.5f : anchorX - w);
            Text(layer, s, x, y, size, c, bold);
        }

        public float TextW(string s, float size, bool bold)
        {
            UIFont f = bold ? Bold : Reg;
            return f == null ? 0f : f.Measure(s, size);
        }

        public bool Contains(float x, float y, float w, float h)
        {
            return Pointer.x >= x && Pointer.x <= x + w && Pointer.y >= y && Pointer.y <= y + h;
        }

        public bool Button(int layer, float x, float y, float w, float h, string label, float fs,
                           Color bg, Color fg, Color borderCol, bool bold)
        {
            int id = idCounter++;
            bool inside = Contains(x, y, w, h);
            bool clicked = false;
            if (PointerPressed && inside) pressId = id;
            if (PointerReleased && pressId == id && inside) clicked = true;
            bool held = pressId == id && PointerDown && inside;
            Color fill = inside ? Palette.Lighten(bg, 0.10f) : bg;
            if (held) fill = Palette.Darken(bg, 0.85f);
            Chamfer(layer, x, y, w, h, 12f, fill);
            if (borderCol.a > 0.001f) Border(layer, x, y, w, h, 2f, borderCol);
            if (!string.IsNullOrEmpty(label))
            {
                UIFont f = bold ? Bold : Reg;
                float asc = f.Ascent(fs);
                TextAligned(layer, label, x + w * 0.5f, y + (h - asc) * 0.5f - fs * 0.06f, fs, fg, bold, Align.Center);
            }
            return clicked;
        }

        public bool Tapped(float x, float y, float w, float h)
        {
            int id = idCounter++;
            bool inside = Contains(x, y, w, h);
            if (PointerPressed && inside) pressId = id;
            return PointerReleased && pressId == id && inside;
        }
    }
}
