using System;
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

namespace ZV.EditorTools
{
    /// <summary>
    /// Renders the three frames that go in the report (home, mid match, full time) straight
    /// out of the real app objects, so the frames are the game and not a mockup.
    /// Needs a graphics device: it works under xvfb with software GL, and is skipped when
    /// Unity runs with -nographics.
    /// </summary>
    public static class ZVShots
    {
        const int W = 1600;
        const int H = 900;

        public static void Capture()
        {
            try
            {
                CaptureInner();
            }
            catch (Exception e)
            {
                Debug.LogWarning("[ZV] shots skipped: " + e.Message);
            }
        }

        static void CaptureInner()
        {
            string dir = Environment.GetEnvironmentVariable("ZV_SHOT_DIR");
            if (string.IsNullOrEmpty(dir)) dir = "Shots";
            Directory.CreateDirectory(dir);

            EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
            GameObject go = new GameObject("Capture");
            App app = go.AddComponent<App>();
            app.Init();
            app.Ui.ForceW = W;
            app.Ui.ForceH = H;
            app.UiCam.orthographicSize = H * 0.5f;
            app.UiCam.transform.position = new Vector3(W * 0.5f, H * 0.5f, -10f);
            app.WorldCam.aspect = (float)W / H;

            RenderTexture rt = new RenderTexture(W, H, 24, RenderTextureFormat.ARGB32);
            rt.Create();
            app.WorldCam.targetTexture = rt;
            app.UiCam.targetTexture = rt;
            app.UiCam.clearFlags = CameraClearFlags.Depth;

            app.Cur = Page.Home;
            Shot(app, rt, dir, "01_home.png");

            app.Cur = Page.Match;
            app.StartMatch();
            for (int i = 0; i < 60 * 24; i++)
            {
                app.Match.joyX = 0f;
                app.Match.joyZ = 0f;
                app.Match.Update(1f / 60f, i / 60f);
            }
            Shot(app, rt, dir, "02_match.png");

            if (app.Match != null)
            {
                app.Match.phase = MatchPhase.FullTime;
                app.LastReward = 320;
                app.Cur = Page.Result;
                Shot(app, rt, dir, "03_fulltime.png");
            }

            app.WorldCam.targetTexture = null;
            app.UiCam.targetTexture = null;
            rt.Release();
            Debug.Log("[ZV] frames written to " + Path.GetFullPath(dir));
        }

        static void Shot(App app, RenderTexture rt, string dir, string name)
        {
            app.Ui.Begin();
            app.DrawPage(app.Cur);
            app.Ui.End();

            app.WorldCam.Render();
            app.UiCam.Render();

            RenderTexture prev = RenderTexture.active;
            RenderTexture.active = rt;
            Texture2D tex = new Texture2D(rt.width, rt.height, TextureFormat.RGB24, false);
            tex.ReadPixels(new Rect(0f, 0f, rt.width, rt.height), 0, 0);
            tex.Apply();
            RenderTexture.active = prev;
            File.WriteAllBytes(Path.Combine(dir, name), tex.EncodeToPNG());
            UnityEngine.Object.DestroyImmediate(tex);
            Debug.Log("[ZV] frame " + name + " " + new FileInfo(Path.Combine(dir, name)).Length + " bytes");
        }
    }
}
