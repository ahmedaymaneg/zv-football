using UnityEngine;

namespace ZV
{
    /// <summary>
    /// Every sound in the game is synthesised at startup: no audio files are imported.
    /// Kick thumps, referee whistle, goal horn, keeper save, UI blips, crowd loop and a
    /// soft menu pad, all written into AudioClips sample by sample.
    /// </summary>
    public static class Sfx
    {
        const int Rate = 44100;
        static AudioSource[] pool;
        static int poolIndex;
        static AudioClip kick;
        static AudioClip kickHard;
        static AudioClip whistle;
        static AudioClip horn;
        static AudioClip save;
        static AudioClip click;
        static AudioClip goalCrowd;
        static AudioClip crowdLoop;
        static AudioClip menuPad;
        static float volume = 0.85f;

        public static void Init(Transform parent)
        {
            GameObject go = new GameObject("audio");
            go.transform.SetParent(parent, false);
            pool = new AudioSource[6];
            for (int i = 0; i < pool.Length; i++)
            {
                AudioSource a = go.AddComponent<AudioSource>();
                a.playOnAwake = false;
                a.spatialBlend = 0f;
                pool[i] = a;
            }

            kick = MakeKick("kick", 0.9f, 150f);
            kickHard = MakeKick("kick_hard", 1.0f, 110f);
            whistle = MakeWhistle();
            horn = MakeHorn();
            save = MakeThud("save", 0.35f);
            click = MakeBlip("click");
            goalCrowd = MakeCrowdBurst();
            crowdLoop = MakeCrowdLoop();
            menuPad = MakePad();
        }

        static AudioSource Next()
        {
            if (pool == null) return null;
            AudioSource a = pool[poolIndex % pool.Length];
            poolIndex++;
            return a;
        }

        static void Play(AudioClip c, float vol, float pitch)
        {
            AudioSource a = Next();
            if (a == null || c == null) return;
            a.pitch = pitch;
            a.PlayOneShot(c, Mathf.Clamp01(vol * volume));
        }

        public static void Kick(float power) { Play(power > 0.75f ? kickHard : kick, 0.55f + power * 0.45f, Random.Range(0.94f, 1.06f)); }
        public static void Whistle() { Play(whistle, 0.5f, 1f); }
        public static void Goal() { Play(horn, 0.75f, 1f); Play(goalCrowd, 0.85f, 1f); }
        public static void Save() { Play(save, 0.7f, Random.Range(0.9f, 1.05f)); }
        public static void Click() { Play(click, 0.5f, Random.Range(0.97f, 1.03f)); }

        public static AudioSource StartLoop(AudioClip clip, float vol)
        {
            AudioSource a = Next();
            if (a == null || clip == null) return null;
            a.clip = clip;
            a.loop = true;
            a.volume = Mathf.Clamp01(vol * volume);
            a.pitch = 1f;
            a.Play();
            return a;
        }

        public static AudioSource Crowd(float vol)
        {
            return StartLoop(crowdLoop, vol);
        }

        public static AudioSource Menu()
        {
            return StartLoop(menuPad, 0.35f);
        }

        static AudioClip Finish(string name, float[] data)
        {
            AudioClip c = AudioClip.Create(name, data.Length, 1, Rate, false);
            c.SetData(data, 0);
            return c;
        }

        static float Noise()
        {
            return Random.Range(-1f, 1f);
        }

        static AudioClip MakeKick(string name, float len, float freq)
        {
            int n = Mathf.RoundToInt(Rate * 0.18f * len);
            float[] d = new float[n];
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float env = Mathf.Exp(-t * 34f);
                float body = Mathf.Sin(2f * Mathf.PI * freq * t) * Mathf.Exp(-t * 26f);
                float snap = Noise() * Mathf.Exp(-t * 90f) * 0.8f;
                d[i] = (body * 0.7f + snap * 0.5f) * env;
            }
            return Finish(name, d);
        }

        static AudioClip MakeThud(string name, float len)
        {
            int n = Mathf.RoundToInt(Rate * len);
            float[] d = new float[n];
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                d[i] = (Noise() * 0.4f + Mathf.Sin(2f * Mathf.PI * 90f * t) * 0.6f) * Mathf.Exp(-t * 18f);
            }
            return Finish(name, d);
        }

        static AudioClip MakeWhistle()
        {
            int n = Mathf.RoundToInt(Rate * 0.55f);
            float[] d = new float[n];
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float env = Mathf.Min(1f, t * 22f) * Mathf.Exp(-Mathf.Max(0f, t - 0.32f) * 16f);
                float f = 2750f + Mathf.Sin(t * 42f) * 90f;
                float tone = Mathf.Sin(2f * Mathf.PI * f * t) * 0.5f + Mathf.Sin(2f * Mathf.PI * f * 1.5f * t) * 0.22f;
                d[i] = tone * env * 0.7f + Noise() * 0.05f * env;
            }
            return Finish("whistle", d);
        }

        static AudioClip MakeHorn()
        {
            int n = Mathf.RoundToInt(Rate * 1.9f);
            float[] d = new float[n];
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float env = Mathf.Min(1f, t * 6f) * Mathf.Exp(-Mathf.Max(0f, t - 0.9f) * 3.2f);
                float s = 0f;
                s += Mathf.Sin(2f * Mathf.PI * 138f * t);
                s += Mathf.Sin(2f * Mathf.PI * 207f * t) * 0.6f;
                s += Mathf.Sin(2f * Mathf.PI * 276f * t) * 0.35f;
                d[i] = s * 0.28f * env;
            }
            return Finish("horn", d);
        }

        static AudioClip MakeBlip(string name)
        {
            int n = Mathf.RoundToInt(Rate * 0.07f);
            float[] d = new float[n];
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                d[i] = Mathf.Sin(2f * Mathf.PI * 880f * t) * Mathf.Exp(-t * 60f) * 0.5f;
            }
            return Finish(name, d);
        }

        static AudioClip MakeCrowdBurst()
        {
            int n = Mathf.RoundToInt(Rate * 2.4f);
            float[] d = new float[n];
            float lp = 0f;
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float env = Mathf.Min(1f, t * 3f) * Mathf.Exp(-Mathf.Max(0f, t - 0.7f) * 1.6f);
                lp += (Noise() - lp) * 0.18f;
                float shimmer = Mathf.Sin(2f * Mathf.PI * (0.7f + Mathf.Sin(t * 3.1f) * 0.2f) * t) * 0.15f;
                d[i] = (lp * 0.9f + shimmer * 0.2f) * env;
            }
            return Finish("crowd_burst", d);
        }

        static AudioClip MakeCrowdLoop()
        {
            int n = Rate * 5;
            float[] d = new float[n];
            float lp = 0f;
            float lp2 = 0f;
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float fade = Mathf.Min(1f, t / 0.6f) * Mathf.Min(1f, (n - i) / (Rate * 0.6f));
                lp += (Noise() - lp) * 0.09f;
                lp2 += (lp - lp2) * 0.22f;
                float mod = 0.75f + 0.25f * Mathf.Sin(t * 0.9f) + 0.1f * Mathf.Sin(t * 2.7f);
                d[i] = lp2 * 2.6f * mod * fade;
            }
            return Finish("crowd_loop", d);
        }

        static AudioClip MakePad()
        {
            int n = Rate * 8;
            float[] d = new float[n];
            float[] notes = new float[] { 110f, 164.81f, 220f, 246.94f };
            for (int i = 0; i < n; i++)
            {
                float t = (float)i / Rate;
                float fade = Mathf.Min(1f, t / 1.2f) * Mathf.Min(1f, (n - i) / (Rate * 1.2f));
                float s = 0f;
                for (int k = 0; k < notes.Length; k++)
                {
                    float f = notes[k];
                    float vib = Mathf.Sin(t * 0.6f + k) * 0.4f;
                    s += Mathf.Sin(2f * Mathf.PI * (f + vib) * t) * (0.22f / (k + 1));
                }
                d[i] = s * fade * 0.5f;
            }
            return Finish("menu_pad", d);
        }
    }
}
