using UnityEngine;

namespace ZV
{
    public class MatchPlayer
    {
        public PlayerRig rig;
        public int team;
        public int role;          // 0 keeper, 1 defender, 2 midfield, 3 forward
        public int slot;
        public Vector3 pos;
        public Vector3 vel;
        public Vector3 home;
        public float yaw;
        public float speed = 6.2f;
        public float accel = 22f;
        public float skill = 0.6f;     // 0..1 finishing and passing quality
        public float actionT = -1f;
        public int action;             // 0 none, 1 kick, 2 header, 3 dive
        public float diveT = -1f;
        public float celebrateT = -1f;
        public float cool;             // seconds before this player can touch the ball again
        public Vector3 target;

        public void Place(Vector3 p, float faceYaw)
        {
            pos = p;
            yaw = faceYaw;
            vel = Vector3.zero;
            if (rig != null && rig.root != null)
            {
                rig.root.position = new Vector3(p.x, 0f, p.z);
                rig.root.rotation = Quaternion.Euler(0f, yaw, 0f);
            }
        }

        public void Visual(float t, float dt)
        {
            if (rig == null || rig.root == null) return;
            rig.root.position = new Vector3(pos.x, 0f, pos.z);
            rig.root.rotation = Quaternion.Euler(0f, yaw, 0f);
            if (actionT >= 0f) actionT += dt;
            if (diveT >= 0f) diveT += dt;
            if (celebrateT >= 0f) celebrateT += dt;
            rig.kickT = actionT >= 0f ? Mathf.Clamp01(actionT / 0.42f) : 0f;
            rig.diveT = diveT >= 0f ? Mathf.Clamp01(diveT / 0.65f) : 0f;
            rig.celebrateT = celebrateT;
            int state = 0;
            if (action == 1 && actionT >= 0f) state = 1;
            if (action == 2 && actionT >= 0f) state = 2;
            if (action == 3 && diveT >= 0f) state = 3;
            rig.Animate(t, vel.magnitude, state);
            if (actionT > 0.5f) { actionT = -1f; action = 0; }
            if (diveT > 0.9f) { diveT = -1f; if (action == 3) action = 0; }
        }
    }
}
