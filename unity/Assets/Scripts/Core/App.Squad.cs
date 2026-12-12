using UnityEngine;

namespace ZV
{
    public partial class App
    {
        void DrawSquad()
        {
            DrawHomeBackdrop();
            TopBar("الفريق");
            if (Ui.Button(0, 44f, 26f, 120f, 48f, "رجوع", 24f, Palette.BgPanelLight, Palette.TextMain, Palette.Line, false))
            {
                Go(Page.Home);
                return;
            }
            Ui.Text(1, "لاعبينك: " + Owned.Count, 44f, 130f, 30f, Palette.TextDim, false);

            float cw = 268f;
            float ch = 360f;
            float gap = 26f;
            int cols = 5;
            for (int i = 0; i < Owned.Count && i < 10; i++)
            {
                int col = i % cols;
                int row = i / cols;
                float x = 44f + col * (cw + gap);
                float y = 190f + row * (ch + gap);
                DrawCard(1, x, y, cw, ch, Cards[Owned[i]], false);
            }
            if (Owned.Count == 0)
            {
                Ui.Text(1, "مفيش لاعبين لسه. افتح باقة من المتجر.", 44f, 240f, 30f, Palette.TextDim, false);
            }
        }

        void DrawTactics()
        {
            DrawHomeBackdrop();
            TopBar("التكتيك");
            if (Ui.Button(0, 44f, 26f, 120f, 48f, "رجوع", 24f, Palette.BgPanelLight, Palette.TextMain, Palette.Line, false))
            {
                Go(Page.Home);
                return;
            }

            for (int i = 0; i < Data.Formations.Length; i++)
            {
                bool sel = Formation == Data.Formations[i];
                Color bg = sel ? Palette.Accent : Palette.BgPanelLight;
                Color fg = sel ? new Color(0.02f, 0.10f, 0.06f) : Palette.TextMain;
                if (Ui.Button(1, 60f, 200f + i * 108f, 300f, 84f, Data.Formations[i], 32f, bg, fg, Palette.Line, true))
                {
                    Formation = Data.Formations[i];
                }
            }

            float px = 460f;
            float py = 180f;
            float pw = 620f;
            float ph = 560f;
            Ui.Chamfer(1, px, py, pw, ph, 16f, new Color(0.10f, 0.28f, 0.16f, 1f));
            Ui.Border(1, px, py, pw, ph, 3f, new Color(1f, 1f, 1f, 0.25f));
            Ui.Rect(1, px, py + ph * 0.5f - 1.5f, pw, 3f, new Color(1f, 1f, 1f, 0.25f));
            Ui.Chamfer(1, px + pw * 0.5f - 70f, py + ph * 0.5f - 70f, 140f, 140f, 70f, new Color(0f, 0f, 0f, 0f));

            float[,] dots = FormationDots();
            for (int i = 0; i < 11; i++)
            {
                float dx = px + pw * (0.08f + dots[i, 0] * 0.84f);
                float dy = py + ph * (0.10f + dots[i, 1] * 0.80f);
                Ui.Chamfer(1, dx - 22f, dy - 22f, 44f, 44f, 22f, i == 0 ? Palette.Accent2 : Palette.Accent);
            }
            Ui.Text(1, "اسحب اللاعبين في الملعب مش متاح لسه، اختار الخطة بس.", px, py + ph + 24f, 24f, Palette.TextDim, false);
        }

        float[,] FormationDots()
        {
            float[,] a = new float[11, 2];
            float[] xs;
            float[] zs;
            if (Formation == Data.Formations[1])
            {
                xs = new float[] { 0.04f, 0.22f, 0.22f, 0.22f, 0.22f, 0.48f, 0.48f, 0.48f, 0.48f, 0.78f, 0.78f };
                zs = new float[] { 0.50f, 0.14f, 0.38f, 0.62f, 0.86f, 0.16f, 0.39f, 0.61f, 0.84f, 0.36f, 0.64f };
            }
            else if (Formation == Data.Formations[2])
            {
                xs = new float[] { 0.04f, 0.22f, 0.22f, 0.22f, 0.46f, 0.46f, 0.46f, 0.46f, 0.46f, 0.78f, 0.78f };
                zs = new float[] { 0.50f, 0.22f, 0.50f, 0.78f, 0.08f, 0.28f, 0.50f, 0.72f, 0.92f, 0.36f, 0.64f };
            }
            else if (Formation == Data.Formations[3])
            {
                xs = new float[] { 0.04f, 0.18f, 0.18f, 0.18f, 0.18f, 0.18f, 0.44f, 0.44f, 0.44f, 0.78f, 0.78f };
                zs = new float[] { 0.50f, 0.06f, 0.28f, 0.50f, 0.72f, 0.94f, 0.28f, 0.50f, 0.72f, 0.36f, 0.64f };
            }
            else
            {
                xs = new float[] { 0.04f, 0.22f, 0.22f, 0.22f, 0.22f, 0.48f, 0.48f, 0.48f, 0.72f, 0.80f, 0.80f };
                zs = new float[] { 0.50f, 0.14f, 0.38f, 0.62f, 0.86f, 0.24f, 0.50f, 0.76f, 0.50f, 0.32f, 0.68f };
            }
            for (int i = 0; i < 11; i++)
            {
                a[i, 0] = xs[i];
                a[i, 1] = zs[i];
            }
            return a;
        }
    }
}
