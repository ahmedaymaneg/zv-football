using System;
using System.IO;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.SceneManagement;

namespace ZV.EditorTools
{
    /// <summary>
    /// Headless build entry point. Everything the game needs is generated at runtime by
    /// ZV.Bootstrap, so the scene this creates holds one GameObject and nothing else.
    /// Called from CI as: -executeMethod ZV.EditorTools.ZVBuild.BuildAndroid
    /// </summary>
    public static class ZVBuild
    {
        public const string ScenePath = "Assets/Scenes/Main.unity";
        public const string ApkPath = "Builds/Android/ZVFootball.apk";

        /// <summary>
        /// Applies the player settings as soon as the project opens, so a build made from the
        /// editor window (not only from CI) has the right bundle id, orientation and arm64 target.
        /// </summary>
        [InitializeOnLoadMethod]
        static void OnEditorLoad()
        {
            if (PlayerSettings.bundleVersion == "2.0.0" && PlayerSettings.productName == "ZV Football") return;
            try { Configure(); }
            catch (Exception e) { Debug.LogWarning("[ZV] configure on load: " + e.Message); }
        }

        [MenuItem("ZV/Build Android APK")]
        public static void BuildFromMenu()
        {
            BuildAndroid();
        }

        [MenuItem("ZV/Configure Project")]
        public static void Configure()
        {
            PlayerSettings.companyName = "ahmedaymaneg";
            PlayerSettings.productName = "ZV Football";
            PlayerSettings.bundleVersion = "2.0.0";
            PlayerSettings.colorSpace = ColorSpace.Linear;

            try { PlayerSettings.SetApplicationIdentifier(NamedBuildTarget.Android, "com.ahmedaymaneg.zvfootball"); }
            catch (Exception e) { Debug.LogWarning("bundle id: " + e.Message); }

            PlayerSettings.Android.bundleVersionCode = 200;
            PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel24;
            PlayerSettings.Android.targetSdkVersion = AndroidSdkVersions.AndroidApiLevelAuto;
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;

            try { PlayerSettings.SetScriptingBackend(NamedBuildTarget.Android, ScriptingImplementation.Mono2x); }
            catch (Exception e) { Debug.LogWarning("scripting backend: " + e.Message); }

            try { PlayerSettings.SetApiCompatibilityLevel(NamedBuildTarget.Android, ApiCompatibilityLevel.NET_Standard); }
            catch (Exception e) { Debug.LogWarning("api level: " + e.Message); }

            PlayerSettings.defaultInterfaceOrientation = UIOrientation.LandscapeLeft;
            PlayerSettings.allowedAutorotateToPortrait = false;
            PlayerSettings.allowedAutorotateToPortraitUpsideDown = false;
            PlayerSettings.allowedAutorotateToLandscapeLeft = true;
            PlayerSettings.allowedAutorotateToLandscapeRight = true;
            PlayerSettings.use32BitDisplayBuffer = true;

            try
            {
                PlayerSettings.SetUseDefaultGraphicsAPIs(BuildTarget.Android, false);
                PlayerSettings.SetGraphicsAPIs(BuildTarget.Android, new[] { GraphicsDeviceType.OpenGLES3 });
            }
            catch (Exception e) { Debug.LogWarning("graphics api: " + e.Message); }

            try { PlayerSettings.Android.forceInternetPermission = false; }
            catch (Exception) { }

            ApplySigning();

            QualitySettings.antiAliasing = 4;
            QualitySettings.vSyncCount = 1;
            Application.targetFrameRate = 60;
            AssetDatabase.SaveAssets();
            Debug.Log("[ZV] project configured");
        }

        /// <summary>
        /// Release signing comes from CI environment variables so the same key signs every
        /// build and the APK can be installed over the previous one.
        /// </summary>
        static void ApplySigning()
        {
            string ks = Environment.GetEnvironmentVariable("ZV_KEYSTORE_PATH");
            string ksPass = Environment.GetEnvironmentVariable("ZV_KEYSTORE_PASS");
            string alias = Environment.GetEnvironmentVariable("ZV_KEYALIAS_NAME");
            string aliasPass = Environment.GetEnvironmentVariable("ZV_KEYALIAS_PASS");
            if (string.IsNullOrEmpty(ks) || !File.Exists(ks))
            {
                Debug.Log("[ZV] no keystore supplied, Unity debug signing will be used");
                return;
            }
            Directory.CreateDirectory("keystore");
            string dest = "keystore/zv.keystore";
            File.Copy(ks, dest, true);
            PlayerSettings.Android.useCustomKeystore = true;
            PlayerSettings.Android.keystoreName = dest;
            PlayerSettings.Android.keystorePass = ksPass;
            PlayerSettings.Android.keyaliasName = alias;
            PlayerSettings.Android.keyaliasPass = aliasPass;
            Debug.Log("[ZV] release keystore applied");
        }

        [MenuItem("ZV/Create Scene")]
        public static void EnsureScene()
        {
            Directory.CreateDirectory("Assets/Scenes");
            Scene scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
            GameObject root = new GameObject("ZV");
            root.AddComponent<Bootstrap>();
            EditorSceneManager.MarkSceneDirty(scene);
            EditorSceneManager.SaveScene(scene, ScenePath);
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(ScenePath, true) };
            Debug.Log("[ZV] scene written to " + ScenePath);
        }

        public static void BuildAndroid()
        {
            try
            {
                Configure();
                EnsureScene();
                Directory.CreateDirectory(Path.GetDirectoryName(ApkPath));

                BuildPlayerOptions opts = new BuildPlayerOptions();
                opts.scenes = new[] { ScenePath };
                opts.locationPathName = ApkPath;
                opts.target = BuildTarget.Android;
                opts.options = BuildOptions.None;

                BuildReport report = BuildPipeline.BuildPlayer(opts);
                BuildSummary s = report.summary;
                Debug.Log("[ZV] build result=" + s.result + " size=" + s.totalSize + " errors=" + s.totalErrors + " time=" + s.totalTime);

                if (s.result != BuildResult.Succeeded)
                {
                    Debug.LogError("[ZV] BUILD FAILED");
                    EditorApplication.Exit(1);
                    return;
                }

                try
                {
                    ZVShots.Capture();
                }
                catch (Exception e)
                {
                    Debug.LogWarning("[ZV] frame capture skipped: " + e.Message);
                }

                if (File.Exists(ApkPath))
                {
                    FileInfo fi = new FileInfo(ApkPath);
                    Debug.Log("[ZV] APK " + fi.FullName + " bytes=" + fi.Length);
                }
                else
                {
                    Debug.LogError("[ZV] build reported success but no APK at " + ApkPath);
                    EditorApplication.Exit(1);
                }
            }
            catch (Exception e)
            {
                Debug.LogError("[ZV] exception: " + e);
                EditorApplication.Exit(1);
            }
        }
    }
}
