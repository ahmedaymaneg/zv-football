using System.Collections.Generic;
using UnityEngine;

namespace ZV
{
    [System.Serializable]
    public class GlyphData
    {
        public int c;
        public int x;
        public int y;
        public int w;
        public int h;
        public int ox;
        public int oy;
        public float adv;
    }

    [System.Serializable]
    public class FontData
    {
        public int size;
        public int lineHeight;
        public int ascent;
        public int descent;
        public int texW;
        public int texH;
        public GlyphData[] glyphs;
    }

    /// <summary>
    /// A baked bitmap font: an RGBA atlas plus per glyph metrics, both produced by
    /// tools/genfont.py. Text is laid out through TextShaper so Arabic joins and reads right to left.
    /// </summary>
    public class UIFont
    {
        public int px;
        public int lineHeight;
        public int ascent;
        public int texW;
        public int texH;
        public Texture2D tex;

        readonly Dictionary<int, GlyphData> map = new Dictionary<int, GlyphData>();

        public static UIFont Load(string name)
        {
            TextAsset json = Resources.Load<TextAsset>(name);
            TextAsset raw = Resources.Load<TextAsset>(name + "_raw");
            if (json == null || raw == null)
            {
                Debug.LogError("[ZV] font asset missing: " + name);
                return null;
            }
            FontData d = JsonUtility.FromJson<FontData>(json.text);
            UIFont f = new UIFont();
            f.px = d.size;
            f.lineHeight = d.lineHeight;
            f.ascent = d.ascent;
            f.texW = d.texW;
            f.texH = d.texH;
            for (int i = 0; i < d.glyphs.Length; i++)
            {
                GlyphData g = d.glyphs[i];
                f.map[g.c] = g;
            }
            Texture2D t = new Texture2D(d.texW, d.texH, TextureFormat.RGBA32, false);
            t.LoadRawTextureData(raw.bytes);
            t.Apply(false, true);
            t.filterMode = FilterMode.Bilinear;
            t.wrapMode = TextureWrapMode.Clamp;
            t.name = name;
            f.tex = t;
            return f;
        }

        public GlyphData Glyph(int c)
        {
            GlyphData g;
            return map.TryGetValue(c, out g) ? g : null;
        }

        public float Measure(string s, float size)
        {
            if (string.IsNullOrEmpty(s)) return 0f;
            float k = size / px;
            float w = 0f;
            List<TextRun> runs = TextShaper.Layout(s);
            for (int r = 0; r < runs.Count; r++)
            {
                string t = runs[r].text;
                for (int i = 0; i < t.Length; i++)
                {
                    GlyphData g = Glyph(t[i]);
                    w += g == null ? px * 0.3f : g.adv;
                }
            }
            return w * k;
        }

        /// <summary>Draw a line of text. x is the left edge, baselineY the baseline, both in virtual units.</summary>
        public void Draw(UI ui, int layer, string s, float x, float baselineY, float size, Color col, bool bold)
        {
            if (string.IsNullOrEmpty(s)) return;
            float k = size / px;
            float pen = x;
            List<TextRun> runs = TextShaper.Layout(s);
            for (int r = 0; r < runs.Count; r++)
            {
                string t = runs[r].text;
                for (int i = 0; i < t.Length; i++)
                {
                    GlyphData g = Glyph(t[i]);
                    if (g == null)
                    {
                        pen += px * 0.3f * k;
                        continue;
                    }
                    if (g.w > 0 && g.h > 0)
                    {
                        float gx = pen + g.ox * k;
                        float gy = baselineY - g.oy * k;
                        float gw = g.w * k;
                        float gh = g.h * k;
                        float u0 = (float)g.x / texW;
                        float u1 = (float)(g.x + g.w) / texW;
                        float v1 = 1f - (float)g.y / texH;
                        float v0 = 1f - (float)(g.y + g.h) / texH;
                        ui.TexRect(layer, gx, gy, gw, gh, col, u0, v0, u1, v1, bold);
                    }
                    pen += g.adv * k;
                }
            }
        }

        public float Ascent(float size)
        {
            return ascent * (size / px);
        }

        public float LineHeight(float size)
        {
            return lineHeight * (size / px);
        }
    }
}
