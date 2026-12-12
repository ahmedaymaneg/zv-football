using UnityEngine;
using UnityEngine.Rendering;

namespace ZV
{
    /// <summary>
    /// A player built from generated primitives, with joints as transforms so the run,
    /// kick, header, dive and celebration cycles are pure code. No imported rig or clip.
    /// </summary>
    public class PlayerRig
    {
        public Transform root;
        public Transform torso;
        public Transform head;
        public Transform armL;
        public Transform armR;
        public Transform legL;
        public Transform legR;

        public Color kit;
        public Color trim;
        public float phase;
        public float runBlend;
        public float kickT = -1f;
        public float diveT = -1f;
        public float celebrateT = -1f;
        public bool isKeeper;

        public static PlayerRig Create(Transform parent, Color kitCol, Color trimCol, int seed)
        {
            PlayerRig r = new PlayerRig();
            r.kit = kitCol;
            r.trim = trimCol;
            r.phase = Random.Range(0f, 6.28f);

            GameObject rootGo = new GameObject("player");
            rootGo.transform.SetParent(parent, false);
            r.root = rootGo.transform;

            Color skin = Palette.Skin[seed % Palette.Skin.Length];
            Color hair = Palette.Hair[(seed * 3 + 1) % Palette.Hair.Length];
            Color shorts = Palette.Darken(trimCol, 0.85f);

            // torso: shirt with sleeves, shorts, neck
            MeshBuilder b = new MeshBuilder();
            b.AddTaperedBox(Matrix4x4.identity, new Vector3(0.40f, 0f, 0.24f), new Vector3(0.46f, 0f, 0.26f), 0.0f, kitCol);
            Matrix4x4 torsoM = Matrix4x4.TRS(new Vector3(0f, 1.05f, 0f), Quaternion.identity, Vector3.one);
            b.AddTaperedBox(torsoM, new Vector3(0.40f, 0f, 0.24f), new Vector3(0.46f, 0f, 0.26f), 0.50f, kitCol);
            b.AddBox(new Vector3(0f, 1.03f, 0f), new Vector3(0.42f, 0.16f, 0.26f), shorts);
            b.AddCylinderBetween(new Vector3(0f, 1.53f, 0f), new Vector3(0f, 1.60f, 0f), 0.075f, 0.07f, 8, skin);

            GameObject bodyGo = new GameObject("body");
            bodyGo.transform.SetParent(r.root, false);
            AddMesh(bodyGo, b.Build("body"), Mats.Toon);
            r.torso = bodyGo.transform;

            // contact shadow so the player sits on the grass
            MeshBuilder sh = new MeshBuilder();
            sh.AddDisc(new Vector3(0f, 0.025f, 0f), Vector3.up, 0.52f, 12, new Color(0f, 0f, 0f, 0.34f));
            GameObject shadowGo = new GameObject("shadow");
            shadowGo.transform.SetParent(r.root, false);
            AddMesh(shadowGo, sh.Build("pshadow"), Mats.Transparent);

            // head + hair
            MeshBuilder h = new MeshBuilder();
            h.AddSphere(new Vector3(0f, 1.72f, 0f), 0.125f, 12, 9, skin);
            h.AddSphere(new Vector3(0f, 1.775f, -0.01f), 0.128f, 12, 7, hair);
            h.AddBox(new Vector3(0f, 1.70f, 0.115f), new Vector3(0.16f, 0.05f, 0.04f), hair);
            GameObject headGo = new GameObject("head");
            headGo.transform.SetParent(r.root, false);
            AddMesh(headGo, h.Build("head"), Mats.Toon);
            r.head = headGo.transform;

            // arms pivot at the shoulder
            r.armL = Limb(r.root, "armL", new Vector3(-0.235f, 1.50f, 0f), 0.50f, 0.055f, kitCol, skin, true);
            r.armR = Limb(r.root, "armR", new Vector3(0.235f, 1.50f, 0f), 0.50f, 0.055f, kitCol, skin, true);

            // legs pivot at the hip
            r.legL = Limb(r.root, "legL", new Vector3(-0.115f, 0.98f, 0f), 0.86f, 0.075f, shorts, skin, false);
            r.legR = Limb(r.root, "legR", new Vector3(0.115f, 0.98f, 0f), 0.86f, 0.075f, shorts, skin, false);

            return r;
        }

        static Transform Limb(Transform parent, string name, Vector3 joint, float length, float radius,
                              Color topCol, Color lowCol, bool isArm)
        {
            GameObject pivot = new GameObject(name);
            pivot.transform.SetParent(parent, false);
            pivot.transform.localPosition = joint;

            MeshBuilder mb = new MeshBuilder();
            float upper = isArm ? length * 0.5f : length * 0.52f;
            mb.AddCapsule(new Vector3(0f, 0f, 0f), new Vector3(0f, -upper, 0f), radius, 8, topCol);
            mb.AddCapsule(new Vector3(0f, -upper, 0f), new Vector3(0f, -length, 0f), radius * 0.82f, 8, isArm ? lowCol : Palette.Lighten(topCol, 0.55f));
            if (!isArm)
            {
                mb.AddBox(new Vector3(0f, -length - 0.02f, 0.05f), new Vector3(0.11f, 0.07f, 0.24f), Palette.Hair[0]);
            }
            else
            {
                mb.AddSphere(new Vector3(0f, -length, 0f), radius * 1.05f, 8, 6, lowCol);
            }
            AddMesh(pivot, mb.Build(name), Mats.Toon);
            return pivot.transform;
        }

        static void AddMesh(GameObject go, Mesh mesh, Material mat)
        {
            MeshFilter mf = go.AddComponent<MeshFilter>();
            MeshRenderer mr = go.AddComponent<MeshRenderer>();
            mf.sharedMesh = mesh;
            mr.sharedMaterial = mat;
            mr.shadowCastingMode = ShadowCastingMode.Off;
            mr.receiveShadows = false;
            mr.lightProbeUsage = LightProbeUsage.Off;
        }

        /// <summary>speed is metres per second, t is seconds, state: 0 idle/run, 1 kick, 2 header, 3 dive.</summary>
        public void Animate(float t, float speed, int state)
        {
            float run = Mathf.Clamp01(speed / 7.5f);
            runBlend = Mathf.Lerp(runBlend, run, 0.25f);
            float ph = t * Mathf.Lerp(2.2f, 11.5f, runBlend) + phase;
            float swing = Mathf.Sin(ph) * Mathf.Lerp(6f, 42f, runBlend);
            float armSwing = Mathf.Sin(ph + Mathf.PI) * Mathf.Lerp(4f, 38f, runBlend);

            float lean = Mathf.Lerp(0f, 10f, runBlend);
            if (torso != null) torso.localRotation = Quaternion.Euler(0f, 0f, lean);
            if (head != null) head.localRotation = Quaternion.Euler(Mathf.Sin(ph) * 2f, 0f, -lean * 0.4f);

            float lL = swing, lR = -swing, aL = armSwing, aR = -armSwing;
            float bodyLift = Mathf.Abs(Mathf.Sin(ph)) * 0.04f * runBlend;

            if (state == 1)
            {
                float k = Mathf.Clamp01(kickT);
                float kick = Mathf.Sin(k * Mathf.PI) * 78f;
                lR = Mathf.Lerp(lR, -kick, 1f - Mathf.Abs(k - 0.5f) * 2f);
                aL = Mathf.Lerp(aL, -35f, 0.7f);
                lean = 6f;
            }
            else if (state == 2)
            {
                float k = Mathf.Clamp01(kickT);
                bodyLift = Mathf.Sin(k * Mathf.PI) * 0.35f;
                aL = Mathf.Lerp(aL, -150f, Mathf.Sin(k * Mathf.PI));
                aR = Mathf.Lerp(aR, -150f, Mathf.Sin(k * Mathf.PI));
                lean = -12f * Mathf.Sin(k * Mathf.PI);
            }
            else if (state == 3)
            {
                float k = Mathf.Clamp01(diveT);
                float roll = Mathf.Sin(k * Mathf.PI) * 78f;
                if (root != null) root.localRotation = Quaternion.Euler(0f, root.localEulerAngles.y, roll);
                aL = Mathf.Lerp(aL, -110f, Mathf.Sin(k * Mathf.PI));
                aR = Mathf.Lerp(aR, -110f, Mathf.Sin(k * Mathf.PI));
                lL = Mathf.Lerp(lL, 10f, Mathf.Sin(k * Mathf.PI));
                lR = Mathf.Lerp(lR, 10f, Mathf.Sin(k * Mathf.PI));
            }
            else if (root != null)
            {
                root.localRotation = Quaternion.Euler(0f, root.localEulerAngles.y, 0f);
            }

            if (celebrateT >= 0f)
            {
                float c = Mathf.Sin(celebrateT * 9f);
                aL = -160f + c * 12f;
                aR = -160f - c * 12f;
                bodyLift = Mathf.Abs(c) * 0.18f;
            }

            if (legL != null) legL.localRotation = Quaternion.Euler(lL, 0f, 0f);
            if (legR != null) legR.localRotation = Quaternion.Euler(lR, 0f, 0f);
            if (armL != null) armL.localRotation = Quaternion.Euler(aL, 0f, -8f);
            if (armR != null) armR.localRotation = Quaternion.Euler(aR, 0f, 8f);
            if (torso != null) torso.localPosition = new Vector3(0f, bodyLift, 0f);
            if (head != null) head.localPosition = new Vector3(0f, bodyLift, 0f);
            if (armL != null) armL.localPosition = new Vector3(-0.235f, 1.50f + bodyLift, 0f);
            if (armR != null) armR.localPosition = new Vector3(0.235f, 1.50f + bodyLift, 0f);
        }

        public void Destroy()
        {
            if (root != null) Object.Destroy(root.gameObject);
        }
    }
}
