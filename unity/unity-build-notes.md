# Building ZV Football in Unity (Windows)

The project is a normal Unity 6 project. Everything inside it is generated in code:
there are no imported models, textures, animations or audio files.

1. Install **Unity Hub** from unity.com/download.
2. Sign in with the Unity ID you already have (the Google account you used on 27 Nov).
   A free Personal licence is created for you when you sign in.
3. In Hub open **Installs**, press **Install Editor**, choose **6000.3.30f1** (LTS), and
   tick **Android Build Support**, including its **Android SDK & NDK Tools** and
   **OpenJDK** sub-items. This is the big download, about 10 GB.
4. In Hub press **Add project from disk** and pick the `unity` folder from this repository.
5. Open it once and let it import (a few minutes the first time).
6. **File > Build Settings**, select **Android**, press **Switch Platform**.
7. Press **Build**. The APK is written to `Builds/Android/ZVFootball.apk`.
   Copy it to the phone and install it (allow install from unknown sources).

Player settings the project needs are applied automatically by
`Assets/Editor/ZVBuild.cs` when the build runs, so there is nothing to configure by hand.
