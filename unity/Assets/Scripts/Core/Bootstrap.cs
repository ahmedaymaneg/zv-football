using UnityEngine;

namespace ZV
{
    /// <summary>The only component in the scene. It hands off to App, which builds the rest.</summary>
    public class Bootstrap : MonoBehaviour
    {
        void Awake()
        {
            Application.targetFrameRate = 60;
            Screen.sleepTimeout = SleepTimeout.NeverSleep;
            gameObject.AddComponent<App>();
        }
    }
}
