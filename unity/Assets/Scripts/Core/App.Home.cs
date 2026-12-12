using UnityEngine;

namespace ZV
{
    public partial class App
    {
        void TopBar(string title)
        {
            Ui.Rect(0, 0f, 0f, UI.VW, 96f, new Color(0.04f, 0.05f, 0.07f, 0.92f));
            Ui.Rect(0, 0f, 94f, UI.VW, 2f, Palette.Line);
            Ui.Text(0, "ZV FOOTBALL", 44f, 26f, 40f, Palette.TextMain, true);
            Ui.Text(0, title, 300f, 34f, 26f, Palette.TextDim, false);

            float cw = 210f;
            float cx = UI.VW - 44f - cw;
            Ui.Chamfer(0, cx, 22f, cw, 52f, 12f, Palette.BgPanel);
            Ui.Rect(0, cx + 18f, 36f, 24f, 24f, Palette.Accent2);
            Ui.Text(0, Coins.ToString(), cx + 54f, 33f, 30f, Palette.TextMain, true);
        }

        void DrawHome()
        {
            float t = time;
            float ang = Mathf.Sin(t * 0.06f) * 0.55f;
            Vector3 camPos = new Vector3(Mathf.Sin(ang) * 30f, 17f + Mathf.Sin(t * 0.25f) * 0.8f, -31f);
            WorldCam.transform.position = camPos;
            WorldCam.transform.rotation = Quaternion.LookRotation(new Vector3(Mathf.Sin(ang) * 6f, 3f, 6f) - camPos);
            if (StadiumRoot != null) StadiumRoot.SetActive(true);

            Ui.Rect(0, 0f, 96f, 420f, 700f, new Color(0.03f, 0.04f, 0.06f, 0.86f));
            TopBar("");

            Ui.Text(1, "كورة من ورا الستار", 44f, 150f, 76f, Palette.TextMain, true);
            Ui.Text(1, "الملعب والفيزياء والعرضة والصوت", 46f, 244f, 30f, Palette.TextDim, false);

            float by = 320f;
            if (Ui.Button(1, 44f, by, 420f, 96f, "ابدأ المباراة", 40f, Palette.Accent, new Color(0.02f, 0.10f, 0.06f), Color.clear, true))
            {
                Go(Page.Match);
            }
            if (Ui.Button(1, 44f, by + 116f, 420f, 78f, "المتجر", 32f, Palette.BgPanelLight, Palette.TextMain, Palette.Line, true))
            {
                Go(Page.Store);
            }
            if (Ui.Button(1, 44f, by + 212f, 200f, 78f, "الفريق", 28f, Palette.BgPanelLight, Palette.TextMain, Palette.Line, true))
            {
                Go(Page.Squad);
            }
            if (Ui.Button(1, 264f, by + 212f, 200f, 78f, "التكتيك", 28f, Palette.BgPanelLight, Palette.TextMain, Palette.Line, true))
            {
                Go(Page.Tactics);
            }

            float sx = UI.VW - 520f;
            Ui.Chamfer(1, sx, 620f, 476f, 210f, 16f, Palette.BgPanel);
            Ui.Text(1, "سجلّك", sx + 32f, 650f, 30f, Palette.TextDim, false);
            Ui.Text(1, "مباريات", sx + 32f, 706f, 26f, Palette.TextDim, false);
            Ui.Text(1, Save.played.ToString(), sx + 200f, 700f, 34f, Palette.TextMain, true);
            Ui.Text(1, "انتصارات", sx + 32f, 756f, 26f, Palette.TextDim, false);
            Ui.Text(1, Save.wins.ToString(), sx + 200f, 750f, 34f, Palette.TextMain, true);
            Ui.Text(1, "التكتيك", sx + 32f, 800f, 26f, Palette.TextDim, false);
            Ui.Text(1, Formation, sx + 200f, 794f, 32f, Palette.Accent, true);

            if (Owned.Count > 0)
            {
                int best = 0;
                for (int i = 1; i < Owned.Count; i++) if (Cards[Owned[i]].rating > Cards[Owned[best]].rating) best = i;
                DrawCard(1, UI.VW - 380f, 120f, 320f, 430f, Cards[Owned[best]], true);
            }
        }

        void DrawCard(int layer, float x, float y, float w, float h, Card c, bool big)
        {
            Color rar = RarityColor(c.rarity);
            Ui.Chamfer(layer, x, y, w, h, 18f, Palette.BgPanel);
            Ui.Chamfer(layer, x, y, w, h * 0.42f, 18f, Palette.Darken(rar, 0.35f));
            Ui.Text(layer, c.rating.ToString(), x + 22f, y + 18f, big ? 64f : 44f, rar, true);
            Ui.TextAligned(layer, c.pos, x + w - 22f, y + 34f, big ? 30f : 24f, Palette.TextMain, false, Align.Right);
            Ui.TextAligned(layer, c.name, x + w * 0.5f, y + h * 0.42f + 18f, big ? 40f : 30f, Palette.TextMain, true, Align.Center);
            Ui.TextAligned(layer, c.club, x + w * 0.5f, y + h * 0.42f + 74f, big ? 26f : 22f, Palette.TextDim, false, Align.Center);
            float sy = y + h * 0.42f + 120f;
            Stat(layer, x + 24f, sy, w - 48f, "سرعة", c.pace);
            Stat(layer, x + 24f, sy + 56f, w - 48f, "تسديد", c.shot);
            Stat(layer, x + 24f, sy + 112f, w - 48f, "تمرير", c.pass);
        }

        void Stat(int layer, float x, float y, float w, string label, int value)
        {
            Ui.Text(layer, label, x, y, 22f, Palette.TextDim, false);
            Ui.TextAligned(layer, value.ToString(), x + w, y, 24f, Palette.TextMain, true, Align.Right);
            float bx = x + 96f;
            float bw = w - 96f - 54f;
            Ui.Rect(layer, bx, y + 10f, bw, 8f, new Color(1f, 1f, 1f, 0.08f));
            Ui.Rect(layer, bx, y + 10f, bw * Mathf.Clamp01(value / 99f), 8f, Palette.Accent);
        }

        void DrawStore()
        {
            DrawHomeBackdrop();
            TopBar("المتجر");
            if (Ui.Button(0, 44f, 26f, 120f, 48f, "رجوع", 24f, Palette.BgPanelLight, Palette.TextMain, Palette.Line, false))
            {
                Go(Page.Home);
                return;
            }
            for (int i = 0; i < 3; i++)
            {
                float w = 400f;
                float x = 110f + i * (w + 45f);
                float y = 220f;
                Color accent = i == 2 ? Palette.Accent2 : (i == 1 ? new Color(0.72f, 0.80f, 0.92f) : new Color(0.72f, 0.55f, 0.40f));
                Ui.Chamfer(1, x, y, w, 470f, 20f, Palette.BgPanel);
                Ui.Chamfer(1, x, y, w, 120f, 20f, Palette.Darken(accent, 0.42f));
                Ui.TextAligned(1, Data.PackNames[i], x + w * 0.5f, y + 34f, 38f, Palette.TextMain, true, Align.Center);
                Ui.TextAligned(1, Data.PackCards[i] + " لاعبين", x + w * 0.5f, y + 158f, 30f, Palette.TextDim, false, Align.Center);
                Ui.TextAligned(1, i == 0 ? "لاعب مضمون بحد أدنى 74" : (i == 1 ? "لاعب مضمون بحد أدنى 82" : "لاعب مضمون بحد أدنى 90"), x + w * 0.5f, y + 208f, 24f, Palette.TextDim, false, Align.Center);
                Ui.TextAligned(1, Data.PackPrices[i] + " كوينز", x + w * 0.5f, y + 300f, 34f, accent, true, Align.Center);
                if (Ui.Button(1, x + 60f, y + 370f, w - 120f, 76f, "اشتري", 32f, accent, new Color(0.05f, 0.06f, 0.08f), Color.clear, true))
                {
                    if (Coins >= Data.PackPrices[i])
                    {
                        Coins -= Data.PackPrices[i];
                        PendingPack = i;
                        RollPack(i);
                        Go(Page.Reveal);
                    }
                    else
                    {
                        Sfx.Click();
                    }
                }
            }
            string line = "الكوينز اللي معاك: " + Coins;
            Ui.Text(0, line, UI.VW - 60f - Ui.TextW(line, 26f, false), 790f, 26f, Palette.TextDim, false);
        }

        void RollPack(int pack)
        {
            RevealCards.Clear();
            int floor = Data.PackFloor[pack];
            for (int i = 0; i < Data.PackCards[pack]; i++)
            {
                int pick = 0;
                for (int tries = 0; tries < 60; tries++)
                {
                    pick = Random.Range(0, Cards.Count);
                    if (Cards[pick].rarity >= floor) break;
                }
                RevealCards.Add(pick);
                Owned.Add(pick);
            }
            RevealT = 0f;
            RevealIndex = 0;
        }

        void DrawReveal()
        {
            DrawHomeBackdrop();
            Ui.Rect(0, 0f, 0f, UI.VW, UI.VH, new Color(0f, 0f, 0f, 0.72f));
            RevealT += Time.deltaTime;

            float appear = Mathf.Clamp01(RevealT / 0.35f);
            float w = 380f * Mathf.Lerp(0.85f, 1f, appear);
            float h = 520f * Mathf.Lerp(0.85f, 1f, appear);
            float x = UI.VW * 0.5f - w * 0.5f;
            float y = 200f;

            Ui.TextAligned(0, "الباقة اتفتحت", UI.VW * 0.5f, 96f, 44f, Palette.TextMain, true, Align.Center);

            if (RevealCards.Count > 0)
            {
                int idx = Mathf.Clamp(RevealIndex, 0, RevealCards.Count - 1);
                Card c = Cards[RevealCards[idx]];
                DrawCard(1, x, y, w, h, c, true);
                Ui.TextAligned(0, c.name, UI.VW * 0.5f, y + h + 30f, 40f, RarityColor(c.rarity), true, Align.Center);
            }

            string label = RevealIndex < RevealCards.Count - 1 ? "التالي" : "تمام";
            if (Ui.Button(1, UI.VW * 0.5f - 160f, 800f, 320f, 74f, label, 32f, Palette.Accent, new Color(0.02f, 0.10f, 0.06f), Color.clear, true))
            {
                if (RevealIndex < RevealCards.Count - 1)
                {
                    RevealIndex++;
                    RevealT = 0f;
                }
                else
                {
                    Go(Page.Home);
                }
            }
        }

        void DrawHomeBackdrop()
        {
            float t = time;
            float ang = Mathf.Sin(t * 0.06f + 0.7f) * 0.6f;
            Vector3 camPos = new Vector3(Mathf.Sin(ang) * 28f, 16f, -30f);
            WorldCam.transform.position = camPos;
            WorldCam.transform.rotation = Quaternion.LookRotation(new Vector3(Mathf.Sin(ang) * 5f, 3f, 5f) - camPos);
        }
    }
}
