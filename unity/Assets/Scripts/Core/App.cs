using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace ZV
{
    public enum Page { Home, Store, Reveal, Squad, Tactics, Match, Result }

    /// <summary>
    /// Owns the whole app: cameras, world, state and the screen the player is on.
    /// Screens live in the App.*.cs partials.
    /// </summary>
    public partial class App : MonoBehaviour
    {
        public UI Ui;
        public Camera WorldCam;
        public Camera UiCam;
        public Transform WorldRoot;
        public Transform RigRoot;

        public Page Cur = Page.Home;
        public List<Card> Cards;
        public SaveData Save;
        public List<int> Owned = new List<int>();
        public string Formation = "4 - 3 - 3";

        public int Coins;

        // reveal
        public List<int> RevealCards = new List<int>();
        public float RevealT;
        public int RevealIndex;
        public int PendingPack = -1;

        // match
        public MatchSim Match;
        public GameObject StadiumRoot;
        public bool WorldBuilt;
        public int KitA0 = 0;
        public int KitB0 = 3;
        public string TeamA = "برشلونة";
        public string TeamB = "ريال مدريد";
        public float MatchBannerT;
        public int LastReward;
        public float ResultT;

        float time;
        AudioSource menuSource;
        AudioSource crowdSource;

        void Awake()
        {
            Init();
        }

        public void Init()
        {
            Mats.Init();
            Cards = Data.BuildCards();
            LoadState();

            GameObject camGo = new GameObject("WorldCamera");
            camGo.transform.SetParent(transform, false);
            WorldCam = camGo.AddComponent<Camera>();
            WorldCam.clearFlags = CameraClearFlags.SolidColor;
            WorldCam.backgroundColor = new Color(0.035f, 0.05f, 0.08f, 1f);
            WorldCam.fieldOfView = 46f;
            WorldCam.nearClipPlane = 0.25f;
            WorldCam.farClipPlane = 500f;
            WorldCam.cullingMask = ~(1 << 5);
            WorldCam.depth = 0;

            GameObject uiCamGo = new GameObject("UICamera");
            uiCamGo.transform.SetParent(transform, false);
            UiCam = uiCamGo.AddComponent<Camera>();
            UiCam.orthographic = true;
            UiCam.clearFlags = CameraClearFlags.Depth;
            UiCam.cullingMask = 1 << 5;
            UiCam.depth = 1;
            UiCam.nearClipPlane = 0.1f;
            UiCam.farClipPlane = 100f;
            uiCamGo.transform.position = new Vector3(0f, 0f, -10f);

            GameObject lightGo = new GameObject("Sun");
            lightGo.transform.SetParent(transform, false);
            Light sun = lightGo.AddComponent<Light>();
            sun.type = LightType.Directional;
            sun.color = new Color(1f, 0.96f, 0.90f, 1f);
            sun.intensity = 1.15f;
            sun.transform.rotation = Quaternion.Euler(48f, -34f, 0f);
            RenderSettings.ambientMode = AmbientMode.Flat;
            RenderSettings.ambientLight = new Color(0.30f, 0.34f, 0.42f, 1f);

            WorldRoot = new GameObject("World").transform;
            WorldRoot.SetParent(transform, false);
            RigRoot = new GameObject("Rigs").transform;
            RigRoot.SetParent(transform, false);

            Sfx.Init(transform);

            Ui = new UI();
            Ui.Reg = UIFont.Load("zvfont_reg");
            Ui.Bold = UIFont.Load("zvfont_bold");
            GameObject uiRoot = new GameObject("UIRoot");
            uiRoot.transform.SetParent(transform, false);
            uiRoot.layer = 5;
            Ui.Init(uiRoot.transform, Mats.UI.shader, Mats.White);
            SetLayerRecursive(uiRoot, 5);

            UiCam.orthographicSize = Ui.SH * 0.5f;
            UiCam.transform.position = new Vector3(Ui.SW * 0.5f, Ui.SH * 0.5f, -10f);

            menuSource = Sfx.Menu();
            BuildHomeWorld();
        }

        static void SetLayerRecursive(GameObject go, int layer)
        {
            go.layer = layer;
            for (int i = 0; i < go.transform.childCount; i++)
            {
                SetLayerRecursive(go.transform.GetChild(i).gameObject, layer);
            }
        }

        void LoadState()
        {
            Coins = 1500;
            Owned.Clear();
            for (int i = 0; i < 11; i++) Owned.Add(i % Cards.Count);
        }

        void SaveState()
        {
        }

        void Update()
        {
            time += Time.deltaTime;
            UiCam.orthographicSize = Ui.SH * 0.5f;
            UiCam.transform.position = new Vector3(Ui.SW * 0.5f, Ui.SH * 0.5f, -10f);

            Ui.Begin();
            try
            {
                DrawPage(Cur);
            }
            catch (System.Exception e)
            {
                Debug.LogError("[ZV] draw failed on " + Cur + ": " + e);
            }
            Ui.End();
        }

        public void DrawPage(Page p)
        {
            switch (p)
            {
                case Page.Home: DrawHome(); break;
                case Page.Store: DrawStore(); break;
                case Page.Reveal: DrawReveal(); break;
                case Page.Squad: DrawSquad(); break;
                case Page.Tactics: DrawTactics(); break;
                case Page.Match: DrawMatch(); break;
                case Page.Result: DrawResult(); break;
            }
        }

        /// <summary>Home screen backdrop: a slowly turning stadium seen from the stands.</summary>
        void BuildHomeWorld()
        {
            if (WorldBuilt) return;
            StadiumRoot = new GameObject("Stadium");
            StadiumRoot.transform.SetParent(WorldRoot, false);
            World.BuildSky(StadiumRoot.transform, Mats.Sky);
            World.BuildStadium(StadiumRoot.transform, Mats.Toon, Mats.Crowd, Mats.Toon);
            World.BuildPitch(StadiumRoot.transform, Mats.Toon);
            World.BuildGoals(StadiumRoot.transform, Mats.Toon, Mats.Transparent);
            World.BuildBoards(StadiumRoot.transform, Mats.Toon);
            World.BuildFlags(StadiumRoot.transform, Mats.Toon);
            World.BuildDugouts(StadiumRoot.transform, Mats.Toon);
            WorldBuilt = true;
        }

        public void Go(Page s)
        {
            Cur = s;
            Sfx.Click();
            if (s == Page.Home)
            {
                if (StadiumRoot != null) StadiumRoot.SetActive(true);
                if (RigRoot != null) RigRoot.gameObject.SetActive(false);
            }
            if (s == Page.Match)
            {
                if (menuSource != null) menuSource.Stop();
                StartMatch();
            }
            if (s == Page.Home)
            {
                if (crowdSource != null) { crowdSource.Stop(); crowdSource = null; }
                if (menuSource != null && !menuSource.isPlaying) menuSource.Play();
            }
        }

        public void AddCoins(int n)
        {
            Coins += n;
            SaveState();
        }

        public Color RarityColor(int rarity)
        {
            if (rarity >= 3) return Palette.Accent2;
            if (rarity >= 2) return new Color(0.72f, 0.80f, 0.92f, 1f);
            return new Color(0.72f, 0.55f, 0.40f, 1f);
        }
    }
}
