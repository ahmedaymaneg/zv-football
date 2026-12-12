using UnityEngine;

namespace ZV
{
    /// <summary>Shared materials, created once from the project's own shaders.</summary>
    public static class Mats
    {
        public static Material Toon;
        public static Material Transparent;
        public static Material Crowd;
        public static Material UI;
        public static Texture2D White;

        public static void Init()
        {
            Shader toon = Shader.Find("ZV/Toon");
            Shader trans = Shader.Find("ZV/Transparent");
            Shader crowd = Shader.Find("ZV/Crowd");
            Shader ui = Shader.Find("ZV/UI");
            if (toon == null) toon = Shader.Find("Unlit/Color");
            if (trans == null) trans = Shader.Find("Unlit/Color");
            if (crowd == null) crowd = toon;
            if (ui == null) ui = Shader.Find("Unlit/Texture");

            Toon = new Material(toon);
            Transparent = new Material(trans);
            Crowd = new Material(crowd);
            UI = new Material(ui);

            White = new Texture2D(1, 1, TextureFormat.RGBA32, false);
            White.SetPixel(0, 0, Color.white);
            White.Apply();
        }

        public static Material Tinted(Material src, Color c)
        {
            Material m = new Material(src);
            m.color = c;
            return m;
        }
    }
}
