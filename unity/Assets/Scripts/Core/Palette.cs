using UnityEngine;

namespace ZV
{
    /// <summary>One place for every colour in the game. Flat, saturated, eFootball-ish shell.</summary>
    public static class Palette
    {
        // Shell
        public static readonly Color Bg = new Color(0.043f, 0.055f, 0.075f, 1f);
        public static readonly Color BgPanel = new Color(0.075f, 0.094f, 0.125f, 1f);
        public static readonly Color BgPanelLight = new Color(0.11f, 0.135f, 0.175f, 1f);
        public static readonly Color Accent = new Color(0.13f, 0.83f, 0.53f, 1f);   // mint
        public static readonly Color Accent2 = new Color(1f, 0.72f, 0.20f, 1f);     // coin gold
        public static readonly Color Danger = new Color(0.93f, 0.28f, 0.32f, 1f);
        public static readonly Color TextMain = new Color(0.96f, 0.97f, 0.99f, 1f);
        public static readonly Color TextDim = new Color(0.62f, 0.67f, 0.74f, 1f);
        public static readonly Color Line = new Color(1f, 1f, 1f, 0.10f);

        // Pitch and stadium
        public static readonly Color GrassA = new Color(0.196f, 0.545f, 0.286f, 1f);
        public static readonly Color GrassB = new Color(0.169f, 0.486f, 0.255f, 1f);
        public static readonly Color GrassFar = new Color(0.133f, 0.412f, 0.216f, 1f);
        public static readonly Color LineWhite = new Color(0.94f, 0.96f, 0.94f, 1f);
        public static readonly Color StandDark = new Color(0.114f, 0.129f, 0.157f, 1f);
        public static readonly Color StandMid = new Color(0.157f, 0.176f, 0.212f, 1f);
        public static readonly Color Roof = new Color(0.086f, 0.098f, 0.122f, 1f);
        public static readonly Color Floodlight = new Color(1f, 0.98f, 0.90f, 1f);

        // Ball
        public static readonly Color BallWhite = new Color(0.97f, 0.97f, 0.95f, 1f);
        public static readonly Color BallDark = new Color(0.12f, 0.14f, 0.18f, 1f);

        // Skin tones for generated faces
        public static readonly Color[] Skin = new Color[]
        {
            new Color(0.85f, 0.68f, 0.53f, 1f),
            new Color(0.76f, 0.57f, 0.42f, 1f),
            new Color(0.62f, 0.44f, 0.31f, 1f),
            new Color(0.48f, 0.33f, 0.23f, 1f),
            new Color(0.36f, 0.25f, 0.18f, 1f),
        };

        public static readonly Color[] Hair = new Color[]
        {
            new Color(0.09f, 0.07f, 0.06f, 1f),
            new Color(0.18f, 0.13f, 0.10f, 1f),
            new Color(0.32f, 0.22f, 0.13f, 1f),
            new Color(0.55f, 0.44f, 0.26f, 1f),
            new Color(0.72f, 0.68f, 0.62f, 1f),
        };

        public static Color TeamKit(int index)
        {
            Color[] kits = new Color[]
            {
                new Color(0.65f, 0.10f, 0.18f, 1f), // deep red
                new Color(0.10f, 0.28f, 0.72f, 1f), // royal blue
                new Color(0.94f, 0.94f, 0.96f, 1f), // white
                new Color(0.10f, 0.10f, 0.12f, 1f), // black
                new Color(0.16f, 0.55f, 0.30f, 1f), // green
                new Color(0.86f, 0.60f, 0.10f, 1f), // amber
                new Color(0.42f, 0.16f, 0.62f, 1f), // purple
                new Color(0.10f, 0.62f, 0.72f, 1f), // teal
            };
            return kits[Mathf.Abs(index) % kits.Length];
        }

        public static Color Contrast(Color kit)
        {
            float lum = kit.r * 0.299f + kit.g * 0.587f + kit.b * 0.114f;
            return lum > 0.6f ? new Color(0.10f, 0.12f, 0.16f, 1f) : new Color(0.97f, 0.97f, 0.97f, 1f);
        }

        public static Color WithAlpha(Color c, float a)
        {
            return new Color(c.r, c.g, c.b, a);
        }

        public static Color Darken(Color c, float f)
        {
            return new Color(c.r * f, c.g * f, c.b * f, c.a);
        }

        public static Color Lighten(Color c, float f)
        {
            return new Color(Mathf.Lerp(c.r, 1f, f), Mathf.Lerp(c.g, 1f, f), Mathf.Lerp(c.b, 1f, f), c.a);
        }
    }
}
