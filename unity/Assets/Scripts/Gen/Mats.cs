using UnityEngine;

namespace ZV
{
    /// <summary>Shared materials, created once from the project's own shaders.</summary>
    public static class Mats
    {
        public static Material Toon;
        public static Material Transparent;
        public static Material Crowd;
        public static Material Sky;
        public static Material UI;
        public static Texture2D White;

        public static void Init()
        {
            // Shaders live under Resources so the build cannot strip them: nothing in the
            // scene references them by asset, every material is made at runtime.
            Shader toon = Load("ZVToon", "ZV/Toon");
            Shader trans = Load("ZVTransparent", "ZV/Transparent");
            Shader crowd = Load("ZVCrowd", "ZV/Crowd");
            Shader ui = Load("ZVUI", "ZV/UI");
            if (toon == null) toon = Shader.Find("Unlit/Color");
            if (trans == null) trans = Shader.Find("Unlit/Color");
            if (crowd == null) crowd = toon;
            if (ui == null) ui = Shader.Find("Unlit/Texture");

            Toon = new Material(toon);
            Transparent = new Material(trans);
            Crowd = new Material(crowd);
            Sky = new Material(Load("ZVSky", "ZV/Sky"));
            UI = new Material(ui);

            White = new Texture2D(1, 1, TextureFormat.RGBA32, false);
            White.SetPixel(0, 0, Color.white);
            White.Apply();
        }

        static Shader Load(string resourceName, string shaderName)
        {
            Shader s = Resources.Load<Shader>("Shaders/" + resourceName);
            if (s == null) s = Shader.Find(shaderName);
            if (s == null) Debug.LogError("[ZV] missing shader " + shaderName);
            return s;
        }

        public static Material Tinted(Material src, Color c)
        {
            Material m = new Material(src);
            m.color = c;
            return m;
        }
    }
}
