using System.Collections.Generic;
using UnityEngine;

namespace ZV
{
    [System.Serializable]
    public class Card
    {
        public string name;
        public string club;
        public string pos;
        public int rating;
        public int pace;
        public int shot;
        public int pass;
        public int kit;
        public int rarity;   // 1 common, 2 rare, 3 epic
    }

    [System.Serializable]
    public class SaveData
    {
        public int coins;
        public int wins;
        public int played;
        public string formation;
        public List<int> owned;
    }

    /// <summary>Static content: clubs, player cards and the three packs.</summary>
    public static class Data
    {
        public static readonly string[] Clubs = new string[]
        {
            "برشلونة", "ريال مدريد", "مانشستر سيتي", "ليفربول", "بايرن ميونخ",
            "باريس سان جيرمان", "أرسنال", "يوفنتوس", "إنتر ميلان", "تشيلسي"
        };

        public static readonly string[] Positions = new string[] { "حارس", "مدافع", "وسط", "مهاجم" };

        public static List<Card> BuildCards()
        {
            List<Card> list = new List<Card>();
            string[,] pool = new string[,]
            {
                { "ميسي", "برشلونة", "مهاجم" },
                { "رونالدو", "يوفنتوس", "مهاجم" },
                { "مبابي", "باريس سان جيرمان", "مهاجم" },
                { "هالاند", "مانشستر سيتي", "مهاجم" },
                { "بنزيمة", "ريال مدريد", "مهاجم" },
                { "صلاح", "ليفربول", "مهاجم" },
                { "فينيسيوس", "ريال مدريد", "مهاجم" },
                { "نيمار", "باريس سان جيرمان", "مهاجم" },
                { "ليفاندوفسكي", "بايرن ميونخ", "مهاجم" },
                { "كين", "توتنهام", "مهاجم" },
                { "دي بروين", "مانشستر سيتي", "وسط" },
                { "مودريتش", "ريال مدريد", "وسط" },
                { "بيدري", "برشلونة", "وسط" },
                { "كروس", "ريال مدريد", "وسط" },
                { "فان دايك", "ليفربول", "مدافع" },
                { "راموس", "باريس سان جيرمان", "مدافع" },
                { "بيكنباور", "بايرن ميونخ", "مدافع" },
                { "مالديني", "إنتر ميلان", "مدافع" },
                { "كورتوا", "ريال مدريد", "حارس" },
                { "نوير", "بايرن ميونخ", "حارس" },
                { "بوفون", "يوفنتوس", "حارس" },
                { "إيدرسون", "مانشستر سيتي", "حارس" },
                { "جيرارد", "ليفربول", "وسط" },
                { "هنري", "أرسنال", "مهاجم" },
                { "دروجبا", "تشيلسي", "مهاجم" },
                { "لامبارد", "تشيلسي", "وسط" },
                { "بويول", "برشلونة", "مدافع" },
                { "تيري", "تشيلسي", "مدافع" },
                { "إنييستا", "برشلونة", "وسط" },
                { "شافي", "برشلونة", "وسط" },
            };
            int n = pool.GetLength(0);
            for (int i = 0; i < n; i++)
            {
                Card c = new Card();
                c.name = pool[i, 0];
                c.club = pool[i, 1];
                c.pos = pool[i, 2];
                int baseRating = 74 + (i * 7) % 21;
                c.rarity = baseRating >= 90 ? 3 : (baseRating >= 82 ? 2 : 1);
                c.rating = baseRating;
                c.pace = Mathf.Clamp(baseRating + ((i * 5) % 13) - 6, 55, 99);
                c.shot = Mathf.Clamp(baseRating + ((i * 3) % 15) - 7, 50, 99);
                c.pass = Mathf.Clamp(baseRating + ((i * 11) % 15) - 7, 50, 99);
                c.kit = i % 8;
                list.Add(c);
            }
            return list;
        }

        public static readonly string[] PackNames = new string[] { "باقة برونزية", "باقة فضية", "باقة ذهبية" };
        public static readonly int[] PackPrices = new int[] { 400, 1200, 2600 };
        public static readonly int[] PackCards = new int[] { 3, 3, 5 };
        public static readonly int[] PackFloor = new int[] { 1, 2, 3 };

        public static readonly string[] Formations = new string[] { "4 - 3 - 3", "4 - 4 - 2", "3 - 5 - 2", "5 - 3 - 2" };
    }
}
