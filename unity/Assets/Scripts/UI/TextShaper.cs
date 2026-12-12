using System.Collections.Generic;
using System.Text;

namespace ZV
{
    public class TextRun
    {
        public string text;
        public bool rtl;
    }

    /// <summary>
    /// Arabic shaping and a small bidi layout, written from scratch because Unity's built-in
    /// text does not join Arabic letters. Letters are mapped to the Arabic Presentation Forms-B
    /// block, then runs are ordered for a right-to-left paragraph. The reference implementation
    /// this follows lives in tools/shaper_ref.py.
    /// </summary>
    public static class TextShaper
    {
        const int Lam = 0x0644;
        static readonly Dictionary<int, int[]> Forms = new Dictionary<int, int[]>();
        static readonly Dictionary<int, int[]> Ligatures = new Dictionary<int, int[]>();

        static TextShaper()
        {
            Add(0x0621, 0xFE80, -1, -1, -1);
            Add(0x0622, 0xFE81, 0xFE82, -1, -1);
            Add(0x0623, 0xFE83, 0xFE84, -1, -1);
            Add(0x0624, 0xFE85, 0xFE86, -1, -1);
            Add(0x0625, 0xFE87, 0xFE88, -1, -1);
            Add(0x0626, 0xFE89, 0xFE8A, 0xFE8B, 0xFE8C);
            Add(0x0627, 0xFE8D, 0xFE8E, -1, -1);
            Add(0x0628, 0xFE8F, 0xFE90, 0xFE91, 0xFE92);
            Add(0x0629, 0xFE93, 0xFE94, -1, -1);
            Add(0x062A, 0xFE95, 0xFE96, 0xFE97, 0xFE98);
            Add(0x062B, 0xFE99, 0xFE9A, 0xFE9B, 0xFE9C);
            Add(0x062C, 0xFE9D, 0xFE9E, 0xFE9F, 0xFEA0);
            Add(0x062D, 0xFEA1, 0xFEA2, 0xFEA3, 0xFEA4);
            Add(0x062E, 0xFEA5, 0xFEA6, 0xFEA7, 0xFEA8);
            Add(0x062F, 0xFEA9, 0xFEAA, -1, -1);
            Add(0x0630, 0xFEAB, 0xFEAC, -1, -1);
            Add(0x0631, 0xFEAD, 0xFEAE, -1, -1);
            Add(0x0632, 0xFEAF, 0xFEB0, -1, -1);
            Add(0x0633, 0xFEB1, 0xFEB2, 0xFEB3, 0xFEB4);
            Add(0x0634, 0xFEB5, 0xFEB6, 0xFEB7, 0xFEB8);
            Add(0x0635, 0xFEB9, 0xFEBA, 0xFEBB, 0xFEBC);
            Add(0x0636, 0xFEBD, 0xFEBE, 0xFEBF, 0xFEC0);
            Add(0x0637, 0xFEC1, 0xFEC2, 0xFEC3, 0xFEC4);
            Add(0x0638, 0xFEC5, 0xFEC6, 0xFEC7, 0xFEC8);
            Add(0x0639, 0xFEC9, 0xFECA, 0xFECB, 0xFECC);
            Add(0x063A, 0xFECD, 0xFECE, 0xFECF, 0xFED0);
            Add(0x0641, 0xFED1, 0xFED2, 0xFED3, 0xFED4);
            Add(0x0642, 0xFED5, 0xFED6, 0xFED7, 0xFED8);
            Add(0x0643, 0xFED9, 0xFEDA, 0xFEDB, 0xFEDC);
            Add(0x0644, 0xFEDD, 0xFEDE, 0xFEDF, 0xFEE0);
            Add(0x0645, 0xFEE1, 0xFEE2, 0xFEE3, 0xFEE4);
            Add(0x0646, 0xFEE5, 0xFEE6, 0xFEE7, 0xFEE8);
            Add(0x0647, 0xFEE9, 0xFEEA, 0xFEEB, 0xFEEC);
            Add(0x0648, 0xFEED, 0xFEEE, -1, -1);
            Add(0x0649, 0xFEEF, 0xFEF0, -1, -1);
            Add(0x064A, 0xFEF1, 0xFEF2, 0xFEF3, 0xFEF4);

            Ligatures[0x0622] = new[] { 0xFEF5, 0xFEF6 };
            Ligatures[0x0623] = new[] { 0xFEF7, 0xFEF8 };
            Ligatures[0x0625] = new[] { 0xFEF9, 0xFEFA };
            Ligatures[0x0627] = new[] { 0xFEFB, 0xFEFC };
        }

        static void Add(int c, int iso, int fin, int ini, int med)
        {
            Forms[c] = new[] { iso, fin, ini, med };
        }

        public static bool IsArabic(int c)
        {
            return Forms.ContainsKey(c);
        }

        public static bool IsDual(int c)
        {
            int[] f;
            return Forms.TryGetValue(c, out f) && f[3] != -1;
        }

        public static bool IsRtlChar(int c)
        {
            return (c >= 0x0600 && c <= 0x06FF) || (c >= 0xFE70 && c <= 0xFEFF);
        }

        public static bool IsNeutral(int c)
        {
            switch (c)
            {
                case 0x20: case 0x2D: case 0x2E: case 0x3A: case 0x21: case 0x3F:
                case 0x2C: case 0x28: case 0x29: case 0xAB: case 0xBB: case 0x2013:
                case 0x2014: case 0x2022: case 0x2026: case 0xD7: case 0x60C: case 0x61F:
                case 0x66B: case 0x66C: case 0x2F: case 0x25:
                    return true;
                default:
                    return false;
            }
        }

        public static bool IsDigit(int c)
        {
            return (c >= '0' && c <= '9') || (c >= 0x0660 && c <= 0x0669) || (c >= 0x06F0 && c <= 0x06F9);
        }

        /// <summary>Separators that keep a numeric expression together: 4 - 3 - 3, 2-1, 90:00, 12/05.</summary>
        public static bool IsNumSep(int c)
        {
            return c == '-' || c == 0x2013 || c == ':' || c == '/' || c == '.' || c == ',' || c == '%' || c == '+';
        }

        public static bool HasArabic(string s)
        {
            for (int i = 0; i < s.Length; i++)
            {
                if (IsRtlChar(s[i]) && !IsNeutral(s[i])) return true;
            }
            return false;
        }

        /// <summary>Map an Arabic run to presentation forms, in logical order.</summary>
        public static string ShapeRun(string s)
        {
            StringBuilder sb = new StringBuilder(s.Length + 4);
            int n = s.Length;
            int i = 0;
            while (i < n)
            {
                int c = s[i];
                if (c == Lam && i + 1 < n && Ligatures.ContainsKey(s[i + 1]))
                {
                    int prev = i > 0 ? s[i - 1] : 0;
                    int[] lig = Ligatures[s[i + 1]];
                    sb.Append((char)(IsDual(prev) ? lig[1] : lig[0]));
                    i += 2;
                    continue;
                }
                int[] f;
                if (Forms.TryGetValue(c, out f))
                {
                    int prev = i > 0 ? s[i - 1] : 0;
                    int next = i + 1 < n ? s[i + 1] : 0;
                    bool joinsPrev = IsDual(prev);
                    bool joinsNext = IsDual(c) && Forms.ContainsKey(next);
                    if (joinsPrev && joinsNext && f[3] != -1) sb.Append((char)f[3]);
                    else if (joinsPrev && f[1] != -1) sb.Append((char)f[1]);
                    else if (joinsNext && f[2] != -1) sb.Append((char)f[2]);
                    else sb.Append((char)f[0]);
                    i++;
                    continue;
                }
                sb.Append((char)c);
                i++;
            }
            return sb.ToString();
        }

        /// <summary>Split a string into visual runs, left to right, for a right-to-left paragraph.</summary>
        public static List<TextRun> Layout(string s)
        {
            List<TextRun> tokens = new List<TextRun>();
            int n = s.Length;
            int i = 0;
            while (i < n)
            {
                int c = s[i];
                if (IsDigit(c))
                {
                    // A whole numeric expression is one left to right token, so a formation,
                    // scoreline or clock never reverses inside an Arabic paragraph.
                    int j = i;
                    while (j < n)
                    {
                        char ch = s[j];
                        if (IsDigit(ch)) { j++; continue; }
                        if (IsNumSep(ch))
                        {
                            int k = j + 1;
                            while (k < n && s[k] == ' ') k++;
                            if (k < n && IsDigit(s[k])) { j = k; continue; }
                            break;
                        }
                        if (ch == ' ')
                        {
                            int k = j;
                            while (k < n && s[k] == ' ') k++;
                            if (k < n && IsNumSep(s[k]))
                            {
                                int m = k + 1;
                                while (m < n && s[m] == ' ') m++;
                                if (m < n && IsDigit(s[m])) { j = m; continue; }
                            }
                            break;
                        }
                        break;
                    }
                    TextRun num = new TextRun();
                    num.text = s.Substring(i, j - i);
                    num.rtl = false;
                    tokens.Add(num);
                    i = j;
                    continue;
                }
                if (IsRtlChar(c) && !IsNeutral(c))
                {
                    int j = i;
                    while (j < n && IsRtlChar(s[j]) && !IsNeutral(s[j])) j++;
                    TextRun r = new TextRun();
                    r.text = s.Substring(i, j - i);
                    r.rtl = true;
                    tokens.Add(r);
                    i = j;
                }
                else if (IsNeutral(c))
                {
                    int j = i;
                    while (j < n && IsNeutral(s[j])) j++;
                    TextRun r = new TextRun();
                    r.text = s.Substring(i, j - i);
                    r.rtl = false;
                    tokens.Add(r);
                    i = j;
                }
                else
                {
                    int j = i;
                    while (j < n && !IsRtlChar(s[j]) && !IsNeutral(s[j])) j++;
                    TextRun r = new TextRun();
                    r.text = s.Substring(i, j - i);
                    r.rtl = false;
                    tokens.Add(r);
                    i = j;
                }
            }

            bool anyRtl = false;
            for (int k = 0; k < tokens.Count; k++) if (tokens[k].rtl) anyRtl = true;

            List<TextRun> visual = new List<TextRun>();
            if (!anyRtl)
            {
                visual.AddRange(tokens);
                return visual;
            }

            for (int k = tokens.Count - 1; k >= 0; k--)
            {
                TextRun t = tokens[k];
                if (t.rtl)
                {
                    string shaped = ShapeRun(t.text);
                    char[] rev = shaped.ToCharArray();
                    System.Array.Reverse(rev);
                    TextRun v = new TextRun();
                    v.text = new string(rev);
                    v.rtl = true;
                    visual.Add(v);
                }
                else
                {
                    visual.Add(t);
                }
            }
            return visual;
        }
    }
}
