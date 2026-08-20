// Baba Gardening Supply — Catalogue 2026 product data
// Extracted from "Baba_Catalogue_2026_MAY_PRINT" — page numbers refer to assets/pages/page-NN.jpg

const CATALOGUE = {
  brand: "Baba",
  tagline: "No.1 Gardening Supply / 一站式园艺供应",
  edition: "Catalogue 2026 · Rev / May",
  contact: {
    company: "Kean Beng Lee Industries (M) Sdn. Bhd. (399320-T)",
    address: "1384, Atas Lot 841, MK-1, Jalan Tasek, 14120 Simpang Ampat, Seberang Perai Selatan, Penang, Malaysia.",
    tel: "+604-587 4077",
    fax: "+604-588 2998",
    facebook: "Baba Gardening",
    website: "www.baba.com.my"
  },
  categories: [
    {
      id: "pots",
      name: "Pots & Planters",
      nameZh: "花盆与花器",
      icon: "pot",
      pages: [2, 3, 4, 5, 6],
      color: "#d9662b",
      groups: [
        {
          page: 2, heading: "100% Biodegradable Pot",
          series: [
            { name: "MJ Series", items: [
              { art: "MJ-400", dia: 400, h: 353, saucer: 916 },
              { art: "MJ-500", dia: 495, h: 440, saucer: 926 },
              { art: "MJ-600", dia: 600, h: 530, saucer: 938 }
            ], colours: ["Cotta","Zen Grey"] },
            { name: "Grand Roman Series", items: [
              { art: "BI-GR-310", dia: 630, h: 530, saucer: 938 },
              { art: "BI-GR-410", dia: 630, h: 530, saucer: 938 },
              { art: "BI-GR-480", dia: 630, h: 530, saucer: 938 },
              { art: "BI-GR-630", dia: 630, h: 530, saucer: 938 }
            ], colours: ["Cotta","Zen Grey"] },
            { name: "Romanesque Series", items: [
              { art: "BI-RD-260", dia: 260, h: 237, saucer: 911 },
              { art: "BI-RD-310", dia: 310, h: 263, saucer: 922 },
              { art: "BI-RD-392", dia: 392, h: 350, saucer: 916 }
            ], colours: ["Zen Grey","Zen Brown","White"] },
            { name: "Arch Series", items: [
              { art: "BI-AR-230", dia: 230, h: 192, saucer: 912 },
              { art: "BI-AR-280", dia: 280, h: 236, saucer: 911 },
              { art: "BI-AR-330", dia: 330, h: 278, saucer: 939 }
            ], colours: ["Cotta","Zen Grey"] },
            { name: "Round Pot Series", items: [
              { art: "BI-2013", dia: 163, h: 120, saucer: 921 },
              { art: "BI-2016", dia: 186, h: 134, saucer: 941 },
              { art: "BI-2017", dia: 230, h: 166, saucer: 928 }
            ], colours: ["Cotta","Zen Grey","White"] },
            { name: "Elegant Series", items: [
              { art: "BI-EG-260", dia: 260, h: 215, saucer: 912 },
              { art: "BI-EG-310", dia: 310, h: 257, saucer: 911 },
              { art: "BI-EG-392", dia: 392, h: 324, saucer: 922 },
              { art: "BI-EG-465", dia: 465, h: 390, saucer: 916 },
              { art: "BI-EG-512", dia: 512, h: 437, saucer: 926 }
            ], colours: ["Cotta","Zen Grey","Brown","White"] }
          ],
          colourLegend: ["Cotta","Zen Grey","Cement","Zen Brown","Brown","White"]
        },
        {
          page: 3, heading: "Pot Series (SC / Shallow / RD / TN / TP / Noble)",
          series: [
            { name: "SC Series", items: [
              { art: "BI-SC-220", dia: 218, h: 140, saucer: 928 },
              { art: "BI-SC-260", dia: 260, h: 125 },
              { art: "BI-SC-310", dia: 310, h: 128, saucer: 922 }
            ], colours: ["Cotta","Zen Grey","White"] },
            { name: "Shallow Pot", items: [
              { art: "BI-206", dia: 397, h: 168, saucer: 916 },
              { art: "NH-SL-512", dia: 512, h: 229, saucer: 926 }
            ], colours: ["Cotta","Bronze"] },
            { name: "RD Pot", items: [
              { art: "BI-RD-120", dia: 125, h: 101, saucer: 918 },
              { art: "BI-RD-150", dia: 147, h: 125, saucer: 919 },
              { art: "BI-RD-170", dia: 167, h: 145, saucer: 941 }
            ], colours: ["Cotta","Black","White"] },
            { name: "TN Series", items: [
              { art: "3468-B", dia: 210, h: 140, saucer: 928 },
              { art: "3469-B", dia: 245, h: 170, saucer: 929 },
              { art: "3470-A", dia: 280, h: 200, saucer: 929 },
              { art: "3471-A", dia: 308, h: 230, saucer: 911 }
            ], colours: ["Cotta","Zen Grey","Brown","White"] },
            { name: "TN Series (small)", items: [
              { art: "3450-A", dia: 230, h: 185, saucer: 929 }
            ], colours: ["Cotta","Zen Grey","Bronze","White"] },
            { name: "TP Series", items: [
              { art: "BI-TP-85", dia: 85, h: 78 },
              { art: "BI-TP-105", dia: 105, h: 85 }
            ], colours: ["Cotta"] },
            { name: "Noble Series", items: [
              { art: "NB-450", dia: 450, h: 815 }
            ], colours: ["Cotta","Zen Grey"] }
          ],
          colourLegend: ["Cotta","Zen Grey","Brown","Bronze","Purple Clay","Black","White"]
        },
        {
          page: 4, heading: "FL / WY / Baba 55 Pot / Yasa-I Tray / Frame Pot",
          series: [
            { name: "FL Series", items: [{ art: "BI-FL-160", dia: 163, h: 136 }], colours: ["Cotta"] },
            { name: "WY Series", items: [
              { art: "WY-OC-185", dia: 185, h: 103, saucer: 928 },
              { art: "WY-OC-200", dia: 198, h: 120, saucer: 928 }
            ], colours: ["Black"] },
            { name: "Baba 55 Pot (1x12)", items: [{ art: "BI-55-Pot", dia: 55, h: 60 }], colours: ["Cotta"] },
            { name: "Yasa-I Super Vege Tray", items: [{ art: "Yasa-i Tray", dia: "558 x 416", h: 130 }], colours: ["Black"] },
            { name: "Frame Pot (Revival Series)", items: [{ art: "BI-FP-220", dia: 220, h: 220 }], colours: ["Vintage Green","Classic Blue","White"] }
          ],
          colourLegend: ["Cotta","Zen Grey","White","Black","Vintage Green","Classic Blue"]
        },
        {
          page: 5, heading: "Minimum Maintenance — Planter Box / Volcano / Noble / Fuji",
          series: [
            { name: "Planter Box Series", items: [
              { art: "BI-508", dia: "685 x 245", h: 187 },
              { art: "BI-509", dia: "489 x 187", h: 156 },
              { art: "BI-510", dia: "336 x 187", h: 147 },
              { art: "507-L", dia: "920 x 345", h: 275 }
            ], colours: ["Cotta","Zen Grey","White"] },
            { name: "Planter Box Series (2)", items: [
              { art: "BI-528", dia: "684 x 239", h: 187 },
              { art: "BI-529", dia: "487 x 180", h: 160 }
            ], colours: ["Cotta","Zen Grey","White"] },
            { name: "Helka (Volcano Series)", items: [{ art: "537", dia: "730 x 320", h: 320 }], colours: ["Zen Grey"] },
            { name: "St Helen (Volcano Series)", items: [{ art: "BI-SP-350X", dia: 350, h: 350 }], colours: ["Cement","White"] },
            { name: "Noble Series", items: [
              { art: "BI-NB-150", dia: 150, h: 200, saucer: 921 },
              { art: "BI-NB-280", dia: 280, h: 380, saucer: 911 }
            ], colours: ["Black","White"] },
            { name: "Noble Series (Concrete textured)", badge: "New Item", items: [
              { art: "BI-NB-280X", dia: 280, h: 380, saucer: 911 },
              { art: "BI-NB-340X", dia: 340, h: 460, saucer: 922 }
            ], colours: ["Cement","Zen Brown","White"] },
            { name: "Fuji (Concrete Series)", badge: "New Item", items: [
              { art: "EP-380X", dia: 380, h: 450, saucer: 916 }
            ], colours: ["Cotta","Cement","Dark Brown"] }
          ],
          colourLegend: ["Cotta","Zen Grey","Cement","Zen Brown","Dark Brown","Autumn Rock","White","Bronze"]
        },
        {
          page: 6, heading: "Santorini (Volcano Series) & Saucers",
          series: [
            { name: "Santorini (Volcano Series)", items: [
              { art: "BI-SPH-220", dia: 220, h: 310, saucer: 943 },
              { art: "BI-SPH-300", dia: 300, h: 425, saucer: 932 },
              { art: "SPH-400", dia: 400, h: 570, saucer: 944 }
            ], colours: ["Cotta","Zen Grey","White"] },
            { name: "Saucer", note: "Round saucers 904–941 and square 932 saucer, sold by art no. matching pot series.",
              items: [
                { art: "904", dia: 96, h: 14 }, { art: "911", dia: 234, h: 29 }, { art: "912", dia: 200, h: 26 },
                { art: "916", dia: 327, h: 41 }, { art: "921", dia: 131, h: 16 }, { art: "922", dia: 290, h: 34 },
                { art: "926", dia: 409, h: 48 }, { art: "938", dia: 520, h: 53 }, { art: "939", dia: 275, h: 32 },
                { art: "941", dia: 157, h: 20 }, { art: "917", dia: 97, h: 19 }, { art: "918", dia: 119, h: 20 },
                { art: "919", dia: 133, h: 22 }, { art: "928", dia: 171, h: 22 }, { art: "929", dia: 203, h: 25 },
                { art: "932", dia: 280, h: 20, note: "Square saucer" }, { art: "943", dia: 200, h: 23 }, { art: "944", dia: 365, h: 40 }
              ],
              colours: ["Cotta","White","Zen Grey","Brown","Zen Brown","Cement","Bronze"] }
          ],
          colourLegend: ["Cotta","White","Zen Grey","Brown","Zen Brown","Cement","Bronze"]
        }
      ]
    },
    {
      id: "plantcare",
      name: "Plant Care — Pesticides & Fertilizers",
      nameZh: "植物护理 · 杀虫剂与肥料",
      icon: "spray",
      pages: [7, 8, 9, 10, 11, 12, 13],
      color: "#1f8a4c",
      brand: "mr Ganick",
      groups: [
        {
          page: 7, heading: "Organic Pesticides & Fertilizer — Safe & Effective",
          products: [
            { name: "Dr. Neem", nameZh: "苦楝星", desc: "Manages more than 40 types of pest insects.", skus: ["PT-8003 500ml","PT-8075 Refill Pack 500ml","PT-8105 Twin Pack 500ml"] },
            { name: "Scale Terminator", nameZh: "介克星", desc: "Reduces scale insect population.", skus: ["PT-8001 500ml","PT-8077 Refill Pack 500ml","PT-8107 Twin Pack 500ml"] },
            { name: "50X RTU Flowering Fertilizer", nameZh: "开花结果特效肥", desc: "Nano-sized fertilizer for fruiting and flowering, safe for fish.", skus: ["PT-8019 500ml","PT-8227 Refill Pack 500ml"] },
            { name: "Organic Plant Acid", nameZh: "有机植物酸", desc: "200 types of plant essences; repels pests, prevents disease & facilitates recovery from injury.", skus: ["PT-8007 500ml","PT-8079 Refill Pack 500ml"] },
            { name: "8 in 1 360 Plant Energizer", nameZh: "增强与修复精华液", desc: "Stimulates growth of roots, leaves & fruits, with better injury recovery.", skus: ["LF-8329 500ml","LF-8337 Refill Pack 500ml"] },
            { name: "Cactus & Succulent Food", nameZh: "仙人掌和多肉", desc: "Organic, without chemicals, faster growth & rot prevention.", skus: ["LF-8239 250ml Concentrate"] },
            { name: "Pine & Bonsai Tonic", nameZh: "松树与盆景营养液", badge: "New Item", desc: "Effectively controls pests & diseases, promoting healthy growth & better nutrient absorption in bonsai.", skus: ["LF-8535 500ml"] },
            { name: "20X Foliar Fertilizer", nameZh: "叶肥", desc: "Helps leafy or indoor plants grow healthily with little sunlight.", skus: ["LF-8251 250ml"] }
          ]
        },
        {
          page: 8, heading: "Organic Fertilizers — Safe & Effective",
          products: [
            { name: "549 Flower Bloom Fertilizer", nameZh: "开花肥", desc: "Maximize flower bloom.", skus: ["SF-8097 400gm","SF-8103 1kg"] },
            { name: "426 Melon Vegetable Fertilizer", nameZh: "瓜果肥", desc: "Bigger & fuller harvest.", skus: ["SF-8130 150gm","SF-8095 400gm","SF-8101 1kg","SF-8157 3kg","SF-8060 20kg"] },
            { name: "532 Leafy Fertilizer", nameZh: "叶面肥", desc: "Bigger, fuller & greener leaves.", skus: ["SF-8093 400gm","SF-8099 1kg","SF-8153 3kg","SF-8062 20kg"] },
            { name: "258 Fruit Tree Fertilizer", nameZh: "果树肥", desc: "Bigger, juicier & sweeter fruits.", skus: ["SF-8091 1kg","SF-8121 150gm","SF-8076 20kg"] },
            { name: "Bougainvillea & Rose Booster", nameZh: "九重葛 & 玫瑰花专用花肥", desc: "Healthier flower bloom.", skus: ["SF-8465 400gm"] },
            { name: "Citrus & Lime Fertilizer", nameZh: "柑橘专用肥", desc: "More citrus & lime fruits.", skus: ["SF-8461 400gm"] },
            { name: "Organic Molluscicide", nameZh: "有机除螺剂", desc: "Reduces snail population.", skus: ["PT-8643 1L"] },
            { name: "Organic Lawn Fertilizer", nameZh: "有机草坪肥", desc: "Thicker & greener, ammonia free.", skus: ["SF-8415 2kg"] }
          ]
        },
        {
          page: 9, heading: "Home Care Series — mr Ganick Non-toxic Hero",
          products: [
            { name: "Ants & Cockroach STOP", nameZh: "全天然杀虫喷雾剂", badge: "New Item", desc: "All plant-based ingredients, rapid knockdown, prevents ants and cockroaches from returning.", skus: ["PT-8645 200ml"] },
            { name: "Cat & Dog STOP", nameZh: "全天然驱猫狗喷雾剂", badge: "New Item", desc: "Effectively prevents pets from approaching.", skus: ["PT-8647 200ml"] },
            { name: "Mosquito STOP", nameZh: "全天然灭蚊喷雾剂", badge: "New Item", desc: "All plant-based ingredients, effectively repels & kills mosquitoes.", skus: ["PT-8655 200ml"] },
            { name: "Lizard STOP", nameZh: "全天然壁虎驱喷雾剂", badge: "New Item", desc: "Effectively repels lizards.", skus: ["PT-8649 400ml"] },
            { name: "Natural Ant Bait", nameZh: "天然蚁诱剂", desc: "Reduces ant population.", skus: ["PT-8113 8gm"] }
          ]
        },
        {
          page: 10, heading: "Farmer Merchandise — Biopesticide Concentrate Series",
          products: [
            { name: "Dr. Neem", nameZh: "苦楝星", desc: "Manages more than 40 types of pest insects.", skus: ["PT-8006 1L","PT-8008 5L"] },
            { name: "Scale Terminator", nameZh: "介克星", desc: "Reduces scale insect population.", skus: ["PT-8002 1L","PT-8004 4L"] },
            { name: "Bact-X", nameZh: "灭菌星", desc: "Mitigates & prevents bacterial blight and bacterial wilt.", skus: ["PT-8106 1L Concentrate","PT-8198 4L Concentrate"] },
            { name: "Aphid Buster", nameZh: "除蚜星", desc: "Effectively prevents & reduces aphid infestation.", skus: ["PT-8114 1L","PT-8164 4L"] },
            { name: "Mildew Shield", nameZh: "霉露清", desc: "Mitigates mildew disease problems on cucurbit.", skus: ["PT-8108 1L","PT-8270 4L"] },
            { name: "FAB Oil + Neem Oil", nameZh: "苦楝印豆油", desc: "Paraeaceae seed oil blend.", skus: ["PT-8010 1L Set","PT-8012 5L Set"] },
            { name: "Pine & Bonsai Insecticide", nameZh: "罗卫1号(防虫)", badge: "New Item", desc: "Helping to reduce bonsai pest issues.", skus: ["PT-8278 1L"] },
            { name: "Pine & Bonsai Fungicide", nameZh: "罗卫3号(防菌)", badge: "New Item", desc: "Reducing bonsai diseases.", skus: ["PT-8276 1L"] }
          ]
        },
        {
          page: 11, heading: "Farmer Merchandise — Biopesticide Concentrate Series (cont.)",
          products: [
            { name: "Moldy Guard", nameZh: "抵菌卫", desc: "Good prevention & treatment for grey mold & soil borne disease.", skus: ["PT-8110 1L","PT-8200 4L"] },
            { name: "Ultimite", nameZh: "灭蜻蝻", desc: "Effectively reduces various spidermites & mired.", skus: ["PT-8140 1L","PT-8160 4L"] },
            { name: "Virus Preventer", nameZh: "病毒抗", desc: "Good prevention of viral disease.", skus: ["PT-8112 1L","PT-8202 4L"] },
            { name: "Scale Ex Lite", nameZh: "除介王", desc: "Hard scales, wax scales & wax-layered pests, for orchard application.", skus: ["PT-8132 4L"] },
            { name: "Lepid 007", nameZh: "鳞鳞清", desc: "Effectively reduces lepidopteran pest (moth larvae, caterpillar).", skus: ["PT-8158 1L","PT-8204 4L"] },
            { name: "Bamboosa Extract", nameZh: "柱萃酸", desc: "Various acids of plant extracts for boosting plant health & recovery.", skus: ["PT-8134 4L"] },
            { name: "LM Reaper", nameZh: "灭飞", desc: "Reduce infestation & activity of flying & hopping pests.", skus: ["PT-8256 500gm"] },
            { name: "BST Microbe Mix", nameZh: "宝盛达", desc: "Contains both bacillus subtilis & trichoderma to aid disease prevention.", skus: ["PT-8038 600gm","PT-8258 2kg"] }
          ]
        },
        {
          page: 12, heading: "Farmer Merchandise — PRO-SERIES Organic Foliar Elemental Fertilizer",
          products: [
            { name: "NITRO+", nameZh: "氨基皇", desc: "Increasing yield on cloudy days, restorative, nitrogen supplement.", skus: ["LF-8190 1L","LF-8192 4L"] },
            { name: "K+", nameZh: "藻皇", desc: "Increasing fruit & sweetness, resisting adversity, potassium supplement.", skus: ["LF-8194 1L","LF-8196 4L"] },
            { name: "Nitro K+", nameZh: "氨基藻皇", desc: "Keeping fruit trees youthful, new leaves, stems & roots.", skus: ["LF-8146 1L","LF-8148 4L"] },
            { name: "CalMagBo+", nameZh: "钙镁硼", desc: "Reducing fruit drops, fruit splitting, abnormal flesh & preventing early maturity.", skus: ["LF-8150 1L","LF-8152 4L"] },
            { name: "Organic SP+", nameZh: "有机爆花肥", desc: "Promoting flower buds, phosphorus supplement on leaves.", skus: ["LF-8228 1L"] },
            { name: "VitaAll+", nameZh: "综合微量元素", desc: "Supplementing boron, zinc, iron, manganese; improving the health of new leaves.", skus: ["PT-8154 1L","PT-8156 4L"] }
          ]
        },
        {
          page: 13, heading: "Farmer Merchandise — Mr. Ganick Product Series (Compost & 18-in-1)",
          products: [
            { name: "Cropland Base Compost", nameZh: "短期作物底肥", desc: "Comprehensive balanced nutrients, soil improvement.", skus: ["SF-8118 25 Kg"] },
            { name: "Base Compost Extra", nameZh: "土壤改良护根基肥", desc: "Protecting roots, improving soil, creating a beneficial microorganism ecosystem.", skus: ["SF-8142 25 Kg"] },
            { name: "Melon & Cucurbit Boosting", nameZh: "瓜果追肥", desc: "Promoting fruit enlargement, smaller seeds, optimizing soil.", skus: ["SF-8126 Solid 25 Kg","SF-8236 Powder 25 Kg"] },
            { name: "Leafy & Growth Boosting", nameZh: "长叶/成长期追肥", desc: "Promoting lush & thick leaves; optimizing soil.", skus: ["SF-8124 Solid 25 Kg","SF-8234 Powder 25 Kg"] },
            { name: "Fruit Tree Boosting", nameZh: "果树膨果追肥", desc: "Promoting fruit enlargement, increasing sweetness; optimizing soil.", skus: ["SF-8128 Solid 25 Kg","SF-8238 Powder 25 Kg"] },
            { name: "AminoFast N+", nameZh: "有机高氮追肥（速效）", desc: "Promoting lush green leaves; promoting dense fruits.", skus: ["SF-8170 25 Kg"] },
            { name: "Natural Phoskal", nameZh: "高效磷钾果树追肥", desc: "Maintaining stems and roots; efficiently inducing flowering and fruit enlargement.", skus: ["SF-8174 25 Kg"] },
            { name: "AminoLong N+", nameZh: "有机高氮追肥（长效）", desc: "Crop base fertilizer, long-lasting release; long-term maintenance of fruit tree leaves.", skus: ["SF-8172 25 Kg"] }
          ]
        }
      ]
    },
    {
      id: "soil",
      name: "Potting Mix & Soil",
      nameZh: "培养土与介质",
      icon: "soil",
      pages: [14, 15, 16],
      color: "#7a4a22",
      groups: [
        {
          page: 14, heading: "Specially Formulated Soil — Professional Grade",
          products: [
            { name: "Yasa-I Vege Potting Mix", nameZh: "特种叶面蔬菜泥", desc: "Contains peat moss & compost-based; increases harvest for leafy vegetables +30%.", skus: ["7 Litres","24 Litres"] },
            { name: "Organic Vegimix", nameZh: "特种瓜果类蔬菜泥", desc: "Ideal for melon vegetables.", skus: ["7 Litres","24 Litres"] },
            { name: "Lazy Soil", nameZh: "忙碌人士首选", desc: "Uses natural self-replicating good bacteria. No fertilizer needed for 6 months.", skus: ["7 Litres"] },
            { name: "Kayamix", nameZh: "多用途有机种植土", desc: "Organic multi-purpose planting mix, enhanced drainage, protects roots & promotes growth.", skus: ["5 Litres"] },
            { name: "Max Grow 10 in 1 Potting Mix", nameZh: "特种花树泥", desc: "Prolongs soil life, improves plant quality.", skus: ["24 Litres"] },
            { name: "Plant Lover 6 in 1 Potting Mix", nameZh: "优质黑泥", desc: "Ideal for transplant of flowers and trees.", skus: ["28 Litres"] },
            { name: "Green Mary 6 in 1", nameZh: "优质黑泥", desc: "Ideal for transplant of flowers and trees.", skus: ["28 Litres"] },
            { name: "Super 10 Potting Mix", nameZh: "特种花树泥", desc: "Prolongs soil life, improves plant quality.", skus: ["7 Litres","24 Litres"] }
          ]
        },
        {
          page: 15, heading: "Specialty Potting Mixes & Peat",
          products: [
            { name: "Special Adenium Potting Mix", nameZh: "富贵花专用", desc: "Expert formula. Good ventilation and drainage, prevents rotting roots.", skus: ["7 Litres"] },
            { name: "Cacti & Succulent Potting Mix", nameZh: "仙人掌专用", desc: "Added slow-release fertilizer for cactus, improves health & tissue firmness.", skus: ["7 Litres"] },
            { name: "Rose Potting Mix", nameZh: "玫瑰花专用", desc: "Contains natural mineral. Helps continuous flowering.", skus: ["7 Litres"] },
            { name: "Hibiscus Potting Mix", nameZh: "大红花&木质茎花树专用", desc: "Helps continuous growth & flowering.", skus: ["7 Litres"] },
            { name: "Peat Moss", nameZh: "泥炭土", desc: "Retains moisture & nutrients, good ventilation for root growth, imported from Europe.", skus: ["5 Litres","22 Litres"] },
            { name: "Peat Substrate", nameZh: "泥炭土", desc: "High water retention, suitable for sowing.", skus: ["250 Litres (0-5mm)","250 Litres (0-30mm)"] },
            { name: "Baba Professional Peat", nameZh: "泥炭土", desc: "Clean & sterile, best planting medium for plants.", skus: ["70 Litres (0-30mm)","70 Litres (0-5mm)"] },
            { name: "Green Lover 4 in 1", nameZh: "有机种植土", desc: "Ideal for transplant of adult plants.", skus: ["7 Litres"] }
          ]
        },
        {
          page: 16, heading: "All-Purpose Potting Mixes & Media",
          products: [
            { name: "Compost-Based Fertilizer", nameZh: "丰收堆肥", desc: "Ideal for soil improvement & crop enhancement.", skus: ["7 Litres"] },
            { name: "Greenmate 6 in 1", nameZh: "有机种植土", desc: "Suitable for repotting plant & general use.", skus: ["20 Litres"] },
            { name: "Plantderful 6 in 1", nameZh: "有机种植土", desc: "Ideal for refill, repotting plants & general use.", skus: ["20 Litres"] },
            { name: "Taniku Potting Mix", nameZh: "有机种植土", desc: "For succulents & cactus — 5X air & drainage power.", skus: ["2.5 Litres"] },
            { name: "Perlite", nameZh: "仙人掌专用", desc: "Enhanced drainage, prevents soil compaction, balances soil pH.", skus: ["3 Litres"] },
            { name: "Seedling Mix", nameZh: "育苗土", desc: "For faster, stronger and easier seedling.", skus: ["3 Litres"] }
          ]
        }
      ]
    },
    {
      id: "tools",
      name: "Garden Tools & Gadgets",
      nameZh: "园艺工具",
      icon: "tool",
      pages: [17, 18, 19, 20],
      color: "#3f6b1f",
      groups: [
        {
          page: 17, heading: "Garden Tools",
          items: [
            { art: "GP-1001", name: "Deluxe Straight Blade Pruner", pack: "3" },
            { art: "GP-1004", name: "Basic Flower Snip", pack: "1" },
            { art: "GP-1005", name: "Basic Bypass Pruner", pack: "1" },
            { art: "GP-1008", name: "Premium Bypass Pruner", pack: "3" },
            { art: "GP-1009", name: "Heavy Duty Aluminum Ratchet Pruner", pack: "2" },
            { art: "GP-1024", name: "Adjustable Grip Premium Pruner" },
            { art: "GP-1025", name: "Compact Power Up Ratchet" },
            { art: "GH-2003", name: "2in1 Hedge Shear", pack: "2" },
            { art: "GS-3002", name: "Handy Grass Shear", pack: "2" },
            { art: "GW-5001", name: "Basic Watering Set", pack: "2" },
            { art: "GW-5005", name: "8 Spray Pattern Ergonomic Spray Gun", pack: "4" },
            { art: "GT-6009", name: "Basic Cultivator" },
            { art: "GT-6010", name: "Basic Trowel" }
          ]
        },
        {
          page: 18, heading: "Garden Gadget",
          items: [
            { art: "309 / 307", name: "Fencing (4p)", dims: "228/260 x 220/300mm", colours: ["Dark Brown","White"] },
            { art: "TT-54", name: "Twist Tie (TT-54)", dims: "3000mm", colours: ["Green"] },
            { art: "937 / 951", name: "Pot Feet (3pcs)", dims: "100x54 / 79x40mm", colours: ["Black","Brown","Cotta","White"] },
            { art: "DA-9013", name: "Garden Deck", dims: "300 x 300mm" },
            { art: "DA-9014", name: "Garden Deck", dims: "300 x 300mm" },
            { art: "9104 / 9105", name: "Soil Filter", dims: "Ø278/309 x 50/55mm" },
            { art: "934", name: "Soil Trowel", dims: "275 x 93mm", colours: ["Green"] },
            { art: "310-A", name: "Fertilizer Funnel", dims: "Ø46 x 76mm", colours: ["Green"] },
            { art: "GGL-1002", name: "Garden Glove", dims: "13cm x 21cm" },
            { art: "CHP-08", name: "Sprayer", dims: "1 Litre" },
            { art: "CHP-09", name: "Pressure Sprayer", dims: "1.5 Litre" },
            { art: "WC-011", name: "Watering Can", dims: "5 Litre" }
          ]
        },
        {
          page: 19, heading: "Hanging Clips & Deco Pots",
          items: [
            { art: "930-B", name: "Hanging Clip", dims: "500mm", colours: ["Cotta","Zen Grey","Brown","White"] },
            { art: "960-B (26\")", name: "Hanging Clip", dims: "660mm", colours: ["Cotta","Black","White"] },
            { art: "WS-8\" to WS-16\"", name: "Hanging Clip (S-hook set)", dims: "210–406mm", colours: ["Cotta"] },
            { art: "DP-8013", name: "Deco Pot", dims: "10cm x 17cm" },
            { art: "DP-8009", name: "Deco Pot", dims: "34.5 x 13.4 x 11cm" },
            { art: "DA-9009 (120)", name: "Plant Support Stick", dims: "1.5cm x 120cm", colours: ["Green"] }
          ]
        },
        {
          page: 20, heading: "Hand Tools & Flower Bench",
          items: [
            { art: "GT-6011", name: "Basic Cultivator", dims: "35cm x 9cm", colours: ["Black"] },
            { art: "GT-6013", name: "Basic Double Hoe", colours: ["Black"] },
            { art: "GT-6014", name: "Basic Extended Trowel", dims: "44cm x 9cm", colours: ["Black"] },
            { art: "GT-6015", name: "Basic Trowel", colours: ["Black"] },
            { art: "GW-5016", name: "Spray Gun", dims: "18.5cm x 16cm, nozzle Ø5cm", colours: ["Green"] },
            { art: "GT-6018", name: "Mini Tools (3pc)", dims: "21cm x 4.5cm", colours: ["Black"] },
            { art: "Flower Bench", name: "Flower Bench", dims: "4ft x 8ft", colours: ["Silver"] },
            { art: "Flower Bench Tray", name: "Upper Tray with Aluminium Frame", dims: "4ft x 8ft", colours: ["Silver"] },
            { art: "Felt Cloth", name: "Felt Cloth", dims: "4ft x 8ft" }
          ]
        }
      ]
    },
    {
      id: "stands",
      name: "Iron Stands",
      nameZh: "铁艺花架",
      icon: "stand",
      pages: [21, 22],
      color: "#555555",
      groups: [
        {
          page: 21, heading: "Iron Stand",
          items: [
            { art: "WH-33-3 / WH-34-3 / WH-35-3", name: "Hanging Wall Basket Stand", fits: "BI-510 / BI-509 & 529 / BI-508 & 528", colours: ["Black"] },
            { art: "WH-66-3 / WH-67-3", name: "Round Basket Stand", fits: "AR-230 & 260, BI-2017 / RD-150, BI-2016", colours: ["Black"] },
            { art: "WT-98(1A)", name: "3-Leg Round Stand", fits: "AR-230, EG-260, RD-260", colours: ["Black"] },
            { art: "WH-45", name: "Wall-Mount Pot Stand", fits: "AR-230, BI-2017, TN-3468 & 3450", colours: ["Black"] },
            { art: "WT-613A", name: "Multi-Tier Display Stand", fits: "BI-2013 & 2016, RD-150 & 170", colours: ["Gold"] },
            { art: "WT-71", name: "Tall Column Stand", fits: "BI-RD260 & EG-260, TN-3469, 3450, RD-150", colours: ["Black"] },
            { art: "WT-94", name: "Hairpin Stand", fits: "AR-230, EG-260, RD-260", colours: ["Black"] },
            { art: "WT-95", name: "Hairpin Stand (tall)", fits: "EG-260 & 310, RD-260, AR-280", colours: ["Black"] },
            { art: "WT-508", name: "Shelf Stand", fits: "SP-350, EG-392, MJ-400, SPH-300, SQH-310", colours: ["Black"] }
          ]
        },
        {
          page: 22, heading: "Iron Stand (cont.)",
          items: [
            { art: "WT-610 / WT-611", name: "Round Side Table Stand", fits: "AR-230 & 280, EG-260 & 310 / EG-310 & 392, MJ-400", colours: ["Gold"] },
            { art: "WT-612", name: "3-Tier Corner Shelf", colours: ["Black"] },
            { art: "WT-615", name: "Hourglass Basket Stand", fits: "EG-310 & 392, AR-330, RD-392", colours: ["White"] },
            { art: "WT-616", name: "Hourglass Basket Stand (tall)", fits: "EG-310 & 392, RD-310 & 392, AD-330", colours: ["White"] },
            { art: "WT-618", name: "Rolling Plant Trolley", colours: ["Antique Gold"] }
          ]
        }
      ]
    },
    {
      id: "seeds",
      name: "Baba Leisure Seeds",
      nameZh: "种子",
      icon: "seed",
      pages: [23, 24, 25, 26, 27],
      color: "#c21d4f",
      groups: [
        {
          page: 23, heading: "High Germination Rate Seeds — Vegetables & Melons (1)",
          items: [
            { art: "VE-001", name: "Coriander" }, { art: "VE-002", name: "Curly Dwarf Pak Choy" },
            { art: "VE-003", name: "Dwarf Pak Choy" }, { art: "VE-004", name: "Kucai" },
            { art: "VE-005", name: "Fan Pak Choy" }, { art: "VE-006", name: "White Stem Choy Sum" },
            { art: "VE-007", name: "Green Round Amaranth" }, { art: "VE-008", name: "Amaranth Red Autumn" },
            { art: "VE-009", name: "Oily Green Long Bean" }, { art: "VE-010", name: "Oily Green Winged Bean" },
            { art: "VE-011", name: "Red Flower French Bean" }, { art: "VE-013", name: "Chinese Kale" },
            { art: "VE-014", name: "Japanese Kale" }, { art: "VE-015", name: "Cluster Chili" },
            { art: "VE-016", name: "Cherry Tomato Ruby Red" }, { art: "VE-017", name: "Extreme Yield Red Chili" },
            { art: "VE-018", name: "Lowland Capsicum" }, { art: "VE-019", name: "Fleshy Bitter Gourd" },
            { art: "VE-022", name: "Okra" }, { art: "VE-023", name: "Long Brinjal" },
            { art: "VE-024", name: "Star-8 Cucumber" }, { art: "VE-025", name: "Lettuce Looseleaf" },
            { art: "VE-026", name: "Cauliflower Lowland" }, { art: "VE-027", name: "Sentul Round Brinjal" }
          ]
        },
        {
          page: 24, heading: "High Germination Rate Seeds — Vegetables & Melons (2)",
          items: [
            { art: "VE-028", name: "Broadleaf Water Convolvulus" }, { art: "VE-031", name: "Pearl Gold Sweet Corn" },
            { art: "VE-032", name: "Pumpkin Pioneer King" }, { art: "VE-033", name: "White Radish" },
            { art: "VE-035", name: "Bitter Gourd Small" }, { art: "VE-037", name: "Curly Wrap Wong King Pak Choy" },
            { art: "VE-038", name: "Carrot" }, { art: "VE-039", name: "Tomato Red Rock" },
            { art: "VE-040", name: "Watermelon" }, { art: "VE-042", name: "Hong Kong Choy Sum" },
            { art: "VE-043", name: "Cabbage" }, { art: "VE-044", name: "Melon Gorgeous" },
            { art: "VE-045", name: "Okra Big Horn" }, { art: "VE-046", name: "Broccoli" },
            { art: "VE-050", name: "Japanese Cucumber" }, { art: "VE-051", name: "Green Malabar Spinach" },
            { art: "VE-052", name: "Cos Lettuce" }, { art: "VE-054", name: "Golden Melon" },
            { art: "VE-055", name: "Ice Box Watermelon" }, { art: "VE-056", name: "Komatsuna" },
            { art: "VE-057", name: "Edamame" }, { art: "VE-060", name: "Dwarf Yard Long Bean" },
            { art: "VE-061", name: "Papaya" }, { art: "VE-062", name: "Green Celery" }
          ]
        },
        {
          page: 25, heading: "High Germination Rate Seeds — Vegetables & Melons (3)",
          items: [
            { art: "VE-063", name: "Asparagus" }, { art: "VE-065", name: "Special Celtuce" },
            { art: "VE-067", name: "Loose Leaf Mustard" }, { art: "VE-068", name: "Chinese Cabbage" },
            { art: "VE-071", name: "Aromatic Basil" }, { art: "VE-074", name: "Butterhead Lettuce" },
            { art: "VE-076", name: "Green Steam Choy Sum" }, { art: "VE-078", name: "Roselle" },
            { art: "VE-079", name: "Chili Solok" }, { art: "VE-080", name: "Eggplant Jade" },
            { art: "VE-081", name: "White Chili" }
          ]
        },
        {
          page: 26, heading: "High Germination Rate Seeds — Flowers",
          items: [
            { art: "FR-201", name: "Sunflower" }, { art: "FR-202", name: "Celosia Olumisa" },
            { art: "FR-203", name: "Cockscomb" }, { art: "FR-204", name: "Garden Balsam" },
            { art: "FR-205", name: "French Marigold" }, { art: "FR-206", name: "Common Globe Amaranth" },
            { art: "FR-207", name: "Cosmos Mix" }, { art: "FR-208", name: "Zinnia Elegans" },
            { art: "FR-209", name: "Marigold" }, { art: "FR-210", name: "Unique Sunflower" }
          ]
        },
        {
          page: 27, heading: "Value Package Seeds 3-in-1",
          items: [
            { art: "3VE-301", name: "Leafy Vegetable Pack", desc: "Bayam Merah Hijau, Pak Choi Kerinting Wong King, Sawi Jepun" },
            { art: "3VE-302", name: "Leafy Vegetable Package", desc: "Fan Pak Choi, Sawi Stem Hijau, Kailan Jepun" },
            { art: "3VE-303", name: "Leafy Vegetable Pack", desc: "Pak Choy Kerinting Pendek, Sawi Putih, Kai Lan" }
          ]
        }
      ]
    }
  ]
};
