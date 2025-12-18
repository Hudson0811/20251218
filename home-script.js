// 全域狀態
let sketchInstance = null;
let isSketchLoaded = false;

// 遊戲狀態
const gameState = {
  matching: {
    pairs: {
      root: '吸收水分與養分',
      stem: '支撐植物、傳輸養分',
      leaf: '進行光合作用',
      flower: '繁殖、製造種子'
    },
    selected: null,
    matches: {}
  },
  sorting: {
    items: [
      { name: '番茄', type: 'herb' },
      { name: '蘋果樹', type: 'woody' },
      { name: '小麥', type: 'herb' },
      { name: '荷花', type: 'aquatic' },
      { name: '松樹', type: 'woody' },
      { name: '菠菜', type: 'herb' }
    ],
    placed: {}
  },
  sequencing: {
    steps: ['🌰 種子', '🌱 發芽', '🌿 幼苗生長', '🌳 成熟生長', '🌸 開花結果']
  },
  puzzle: {
    // 拼圖碎片 - 每個碎片代表預覽圖片的一部分，顯示對應位置的內容
    pieces: [
      { id: 0, content: '🌸', row: 0, col: 0, section: '花朵' },
      { id: 1, content: '🌟', row: 0, col: 1, section: '頂端' },
      { id: 2, content: '🍎', row: 0, col: 2, section: '果實' },
      { id: 3, content: '🍃', row: 1, col: 0, section: '左葉' },
      { id: 4, content: '📍', row: 1, col: 1, section: '莖' },
      { id: 5, content: '🍃', row: 1, col: 2, section: '右葉' },
      { id: 6, content: '⬇️', row: 2, col: 0, section: '左根' },
      { id: 7, content: '🌍', row: 2, col: 1, section: '根部' },
      { id: 8, content: '⬇️', row: 2, col: 2, section: '右根' }
    ],
    placed: {}
  }
};

// 課程資料
const courseData = {
  units: [
    {
      id: 1,
      title: '認識植物',
      emoji: '🌱',
      objectives: [
        '認識植物的基本構造（根、莖、葉）',
        '了解植物的生長需求',
        '學習植物與人類的關係'
      ],
      lecture: `
        <h4>植物的基本構造</h4>
        <p>植物是多細胞生物，具有特殊的構造來適應陸地生活。植物的基本構造分為三大系統：根系、莖葉系統和生殖系統。</p>

        <h5>🌍 根系的功能</h5>
        <p>植物的根系是隱藏在土壤中的重要部分。主要功能包括：</p>
        <ul>
          <li><strong>吸收水分和無機鹽：</strong>根毛增加吸收面積，從土壤中獲取水分和養分</li>
          <li><strong>固定植物：</strong>深入土壤，提供穩固的支撐</li>
          <li><strong>儲存養分：</strong>有些植物的根可以儲存澱粉等養分</li>
          <li><strong>繁殖功能：</strong>有些植物通過根系進行無性繁殖</li>
        </ul>

        <h5>📍 莖的功能</h5>
        <p>莖是植物的支幹部分，連接根和葉。主要功能包括：</p>
        <ul>
          <li><strong>支撐作用：</strong>支撐葉片接受陽光，維持植物形態</li>
          <li><strong>運輸系統：</strong>通過韌皮部運輸有機物，通過木質部運輸水分和無機鹽</li>
          <li><strong>儲存功能：</strong>有些莖可以儲存養分，如馬鈴薯的塊莖</li>
          <li><strong>光合作用：</strong>綠色莖可以進行光合作用</li>
        </ul>

        <h5>🍃 葉的功能與構造</h5>
        <p>葉是植物進行光合作用的主要器官。葉片的構造包括：</p>
        <ul>
          <li><strong>葉肉細胞：</strong>含有葉綠體，進行光合作用</li>
          <li><strong>氣孔：</strong>位於葉片下表面，進行氣體交換和水分蒸騰</li>
          <li><strong>葉脈：</strong>運輸水分和養分，支撐葉片</li>
          <li><strong>角質層：</strong>保護葉片，減少水分蒸發</li>
        </ul>

        <h4>植物的生長需求</h4>
        <p>植物需要特定的環境條件才能正常生長和發育。這些條件稱為植物的生態因子。</p>

        <h5>💧 水分的重要性</h5>
        <p>植物體的70-90%是水。水是光合作用的原料，也是運輸系統的介質。缺水會導致植物枯萎。</p>

        <h5>☀️ 光照的作用</h5>
        <p>光是光合作用的能量來源。不同植物需要不同的光照強度。有些植物適應強光，有些適應陰暗環境。</p>

        <h5>🌡️ 溫度的影響</h5>
        <p>酶的活性受溫度影響。植物有最適生長溫度範圍，過高或過低都會影響生長。</p>

        <h5>🧪 養分的需求</h5>
        <p>植物需要氮、磷、鉀等 macronutrients，以及多種微量元素。這些養分主要從土壤獲取。</p>

        <h5>💨 空氣的必要性</h5>
        <p>根部需要土壤空隙中的氧氣進行呼吸。葉片通過氣孔與大氣交換氣體。</p>

        <h4>植物與人類的關係</h4>
        <p>植物是人類生存的基礎，為我們提供食物、氧氣、藥物、建材等多種資源。同時，植物也維持生態平衡，保護環境。</p>
      `,
      videos: [
        { title: '植物的根如何吸收水分', duration: '5分鐘', url: 'https://www.youtube.com/embed/J9hsdMQ-NNs' },
        { title: '葉片的神奇功能', duration: '7分鐘', url: 'https://www.youtube.com/embed/H1Ie12H1Q5k' },
        { title: '莖的生長過程', duration: '6分鐘', url: 'https://www.youtube.com/embed/w77zPAtVTuI' }
      ],
      exercises: [
        {
          question: '植物的三大主要構造是什麼？',
          options: ['根、莖、葉', '花、果實、種子', '莖、葉、花'],
          correct: 0
        },
        {
          question: '植物生長需要哪些基本條件？',
          options: ['水、光、溫度', '水、光、溫度、養分、空氣', '光、溫度、養分'],
          correct: 1
        },
        {
          question: '根的主要功能是什麼？',
          options: ['進行光合作用', '吸收水分和養分', '支撐植物生長'],
          correct: 1
        }
      ]
    },
    {
      id: 2,
      title: '光合作用',
      emoji: '☀️',
      objectives: [
        '理解光合作用的定義與意義',
        '掌握光合作用的三個要素',
        '學習光合作用的基本公式'
      ],
      lecture: `
        <h4>光合作用的定義與意義</h4>
        <p>光合作用（Photosynthesis）是植物利用光能將二氧化碳和水轉化為有機物（葡萄糖）和氧氣的過程。這是地球上最重要的化學反應之一。</p>

        <h5>🌍 生態意義</h5>
        <p>光合作用是地球生態系統的能量基礎，為所有生物提供能量來源。植物通過光合作用將太陽能轉化為化學能，儲存在有機物中。</p>

        <h5>💨 環境意義</h5>
        <p>光合作用吸收大氣中的二氧化碳，釋放氧氣，維持大氣平衡。地球大氣中的氧氣絕大部分來自植物的光合作用。</p>

        <h4>光合作用的三個要素</h4>
        <p>光合作用需要三個基本條件：光能、二氧化碳和水。這三個要素缺一不可。</p>

        <h5>☀️ 光能的作用</h5>
        <p>光是反應的能量來源。主要由葉片中的葉綠素吸收。葉綠素呈綠色，能吸收紅光和藍紫光，反射綠光。</p>

        <h5>🌬️ 二氧化碳的來源</h5>
        <p>從大氣中進入葉片，通過氣孔吸收。是製造有機物的碳源。工業革命後，大氣中二氧化碳濃度不斷升高。</p>

        <h5>💧 水的功能</h5>
        <p>從根部吸收，通過木質部運輸到葉片。是製造有機物的氫源和電子供體。缺水會嚴重影響光合作用。</p>

        <h4>光合作用的化學反應</h4>
        <div style="background: #f5f5f5; padding: 15px; margin: 10px 0; border-radius: 5px;">
          <p><strong>總反應式：</strong></p>
          <p style="text-align: center; font-size: 18px; font-weight: bold; color: #2e7d32;">6CO₂ + 6H₂O + 光能 → C₆H₁₂O₆ + 6O₂</p>
        </div>

        <h5>🔆 光反應階段</h5>
        <p>發生在葉綠體的類囊體膜上。利用光能分解水，產生氧氣、ATP和NADPH。</p>
        <ul>
          <li>水分子被分解：2H₂O → 4H⁺ + 4e⁻ + O₂</li>
          <li>產生能量載體：ATP和NADPH</li>
          <li>釋放氧氣到大氣中</li>
        </ul>

        <h5>🌑 暗反應階段</h5>
        <p>發生在葉綠體的基質中。不需要光，但需要光反應產生的ATP和NADPH。將二氧化碳轉化為葡萄糖。</p>
        <ul>
          <li>二氧化碳固定：CO₂ + RuBP → 有機物</li>
          <li>碳水化合物合成：產生葡萄糖等</li>
          <li>ATP和NADPH被消耗</li>
        </ul>

        <h4>影響光合作用的因素</h4>
        <p>光合作用受多種環境因素影響，了解這些因素有助於農業生產。</p>

        <h5>光照強度的影響</h5>
        <p>在一定範圍內，光強度越大，光合作用速率越快。但過強的光會損傷葉片。</p>

        <h5>二氧化碳濃度的影響</h5>
        <p>CO₂濃度越高，光合作用速率越快。但現實中CO₂往往是限制因子。</p>

        <h5>溫度的影響</h5>
        <p>最適溫度為20-30℃。溫度過低酶活性不足，過高酶被破壞。</p>

        <h5>水分的影響</h5>
        <p>缺水導致氣孔關閉，二氧化碳吸收減少，光合作用下降。</p>

        <h4>光合作用的實際應用</h4>
        <p>光合作用的原理應用於農業、園藝和環境保護等多個領域。</p>
        <ul>
          <li><strong>溫室栽培：</strong>控制光照、二氧化碳濃度，提高產量</li>
          <li><strong>人工光源：</strong>補光燈幫助植物在低光環境下生長</li>
          <li><strong>碳封存：</strong>通過植樹造林減少大氣中二氧化碳</li>
        </ul>
      `,
      videos: [
        { title: '光合作用的奧祕', duration: '8分鐘' },
        { title: '葉綠素與光能轉換', duration: '6分鐘' },
        { title: '光合作用實驗演示', duration: '7分鐘' }
      ],
      exercises: [
        {
          question: '光合作用的化學公式是什麼？',
          options: ['二氧化碳 + 水 → 葡萄糖 + 氧氣', '二氧化碳 + 氧氣 → 水 + 葡萄糖', '水 + 氧氣 → 二氧化碳 + 葡萄糖'],
          correct: 0
        },
        {
          question: '光合作用的三個必需要素是什麼？',
          options: ['光、二氧化碳、水', '光、氧氣、水', '二氧化碳、氧氣、葡萄糖'],
          correct: 0
        },
        {
          question: '光合作用對地球的重要性是什麼？',
          options: ['提供氧氣和食物', '吸收二氧化碳', '以上皆是'],
          correct: 2
        }
      ]
    },
    {
      id: 3,
      title: '觀察日記',
      emoji: '📔',
      objectives: [
        '學會進行科學觀察',
        '記錄植物的成長變化',
        '練習推論與假設'
      ],
      lecture: `
        <h4>科學觀察的基本原則</h4>
        <p>科學觀察是學習植物的重要方法。通過系統性的觀察，我們可以發現植物生長的規律和特點。</p>

        <h5>🔍 觀察的態度</h5>
        <p>保持好奇心和耐心。不要急於下結論，要仔細記錄現象。</p>

        <h5>📊 系統性原則</h5>
        <p>選擇適當的觀察對象，制定觀察計劃，定期記錄。</p>

        <h5>🎯 目的性原則</h5>
        <p>明確觀察目標，是了解生長規律還是環境影響？</p>

        <h4>觀察對象的選擇</h4>
        <p>選擇適合觀察的植物，可以從身邊常見的植物開始：</p>

        <h5>🌱 種子發芽觀察</h5>
        <p>選擇豆類種子，觀察發芽過程。適合短期觀察（1-2週）。</p>

        <h5>🌿 葉片變化觀察</h5>
        <p>觀察不同光照條件下葉片的顏色和大小變化。</p>

        <h5>🌸 開花結果觀察</h5>
        <p>觀察花卉的開花周期和果實形成過程。</p>

        <h5>🌳 季節變化觀察</h5>
        <p>觀察樹木的落葉、發芽等季節性變化。</p>

        <h4>觀察日記的製作</h4>
        <p>觀察日記是記錄觀察結果的重要工具。好的日記應該包括以下內容：</p>

        <h5>📅 基本信息記錄</h5>
        <ul>
          <li>日期和時間</li>
          <li>天氣情況（晴、陰、雨、溫度）</li>
          <li>觀察地點和環境條件</li>
        </ul>

        <h5>📏 量化數據記錄</h5>
        <ul>
          <li>植物高度（用尺量測）</li>
          <li>葉片數量和大小</li>
          <li>顏色變化描述</li>
          <li>新長出的部分</li>
        </ul>

        <h5>📸 視覺記錄</h5>
        <ul>
          <li>拍攝照片或繪製圖畫</li>
          <li>記錄特殊現象</li>
          <li>比較不同時期的變化</li>
        </ul>

        <h5>💭 思考與分析</h5>
        <ul>
          <li>觀察到的變化原因</li>
          <li>意外發現的現象</li>
          <li>提出的問題和假設</li>
        </ul>

        <h4>觀察的科學方法</h4>
        <p>通過觀察日記培養科學思維：</p>

        <div style="background: #e8f5e8; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #4caf50;">
          <p><strong>1. 提出問題：</strong>觀察過程中遇到什麼疑問？植物為什麼會這樣？</p>
          <p><strong>2. 形成假設：</strong>根據已有知識推測可能的原因。</p>
          <p><strong>3. 設計實驗：</strong>如何驗證假設？需要控制哪些變數？</p>
          <p><strong>4. 收集數據：</strong>系統記錄觀察結果和測量數據。</p>
          <p><strong>5. 分析結論：</strong>數據說明了什麼？假設是否正確？</p>
        </div>

        <h4>常見的觀察誤區</h4>
        <div style="background: #ffebee; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #f44336;">
          <p><strong>🚫 主觀臆測：</strong>不要憑感覺判斷，要用數據說話。</p>
          <p><strong>🚫 記錄不全：</strong>養成詳細記錄的習慣，每個細節都很重要。</p>
          <p><strong>🚫 中途放棄：</strong>長期觀察才能發現規律，堅持很重要。</p>
        </div>

        <h4>觀察日記的應用</h4>
        <p>觀察日記不僅是學習工具，還可以：</p>
        <ul>
          <li><strong>科學報告：</strong>為研究報告提供數據支持</li>
          <li><strong>學習反思：</strong>回顧學習過程，總結經驗</li>
          <li><strong>分享交流：</strong>與同學分享發現，互相學習</li>
        </ul>
      `,
      videos: [
        { title: '如何開始植物觀察', duration: '5分鐘' },
        { title: '觀察日記的寫法', duration: '6分鐘' },
        { title: '種子發芽過程觀察', duration: '10分鐘' }
      ],
      exercises: [
        {
          question: '植物觀察日記應該記錄哪些基本項目？',
          options: ['日期、植物高度、葉片數量', '日期、天氣、植物變化', '日期、時間、顏色變化'],
          correct: 1
        },
        {
          question: '觀察植物生長的最佳頻率是？',
          options: ['每天一次', '每週一次', '每月一次'],
          correct: 0
        },
        {
          question: '觀察日記的主要目的是什麼？',
          options: ['記錄變化', '學習科學方法', '以上皆是'],
          correct: 2
        }
      ]
    },
    {
      id: 4,
      title: '分享與反思',
      emoji: '💬',
      objectives: [
        '分享植物學習的心得與發現',
        '製作植物觀察成果報告',
        '與他人討論植物的奧祕'
      ],
      lecture: `
        <h4>分享植物學習的意義</h4>
        <p>學習是一個持續的過程，分享和反思能幫助我們鞏固知識、發現新問題，並激發學習興趣。</p>

        <h5>🧠 知識鞏固</h5>
        <p>通過分享，將學到的植物知識用自己的語言表達出來，加深記憶。</p>

        <h5>🔍 發現不足</h5>
        <p>在分享過程中發現自己理解不夠深入的地方，激發進一步學習。</p>

        <h5>💡 啟發他人</h5>
        <p>分享自己的發現和心得，可以幫助同學更好地理解植物世界。</p>

        <h5>🌱 培養興趣</h5>
        <p>通過交流，發現植物世界的更多奧祕，培養持續學習的動力。</p>

        <h4>分享植物觀察成果</h4>
        <p>將你的植物觀察日記和發現與大家分享：</p>

        <h5>📊 數據分享</h5>
        <p>展示植物生長的量化數據，如高度變化、葉片數量增加等。</p>

        <h5>📸 圖像展示</h5>
        <p>用照片或圖畫展示植物的外觀變化過程。</p>

        <h5>🔬 現象描述</h5>
        <p>詳細描述觀察到的特殊現象，如發芽過程、葉色變化等。</p>

        <h5>💭 原因分析</h5>
        <p>根據所學知識，分析這些變化背後的原因。</p>

        <h4>科學發現的交流</h4>
        <p>分享你在學習過程中的科學發現：</p>

        <h5>☀️ 光合作用發現</h5>
        <p>分享你對光合作用機制的理解和相關實驗觀察。</p>

        <h5>🌍 根系吸收探討</h5>
        <p>討論根如何吸收水分和養分，以及環境因素的影響。</p>

        <h5>🍃 葉片功能交流</h5>
        <p>交流葉片在光合作用、氣體交換等方面的作用。</p>

        <h5>📈 生長規律分享</h5>
        <p>分享植物生長的周期性和影響因素。</p>

        <h4>反思學習過程</h4>
        <p>回顧整個學習歷程，思考改進方向：</p>

        <div style="background: #e8f5e8; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #4caf50;">
          <p><strong>✅ 收穫總結：</strong>學到了哪些植物知識？掌握了哪些觀察技能？</p>
          <p><strong>❓ 疑惑之處：</strong>還有哪些問題沒有解答？需要進一步探索？</p>
          <p><strong>🎯 困難克服：</strong>學習過程中遇到什麼困難？是如何解決的？</p>
          <p><strong>🚀 未來計劃：</strong>還想了解哪些植物知識？如何繼續學習？</p>
        </div>

        <h4>連結真實世界</h4>
        <p>討論植物如何影響我們的生活和環境：</p>

        <h5>🥕 食物來源</h5>
        <p>植物提供我們的主食、副食和營養素。</p>

        <h5>💨 空氣淨化</h5>
        <p>植物吸收二氧化碳，釋放氧氣，維持生態平衡。</p>

        <h5>🏠 生活應用</h5>
        <p>植物纖維用於紡織，木材用於建築。</p>

        <h5>🌡️ 環境保護</h5>
        <p>植樹造林防風固沙，植物多樣性維持生態穩定。</p>

        <h4>製作植物學習故事</h4>
        <p>用講故事的方式分享你的植物學習經歷：</p>

        <h5>📖 故事結構</h5>
        <ul>
          <li><strong>開頭：</strong>介紹你選擇觀察的植物和學習目標</li>
          <li><strong>發展：</strong>描述觀察過程中的發現和驚喜</li>
          <li><strong>高潮：</strong>分享最有趣的現象或重要發現</li>
          <li><strong>結尾：</strong>總結學習收穫和未來期待</li>
        </ul>

        <h5>🎭 生動表達</h5>
        <p>使用擬人化的語言，讓植物"活"起來。加入個人情感和感悟。</p>

        <h5>🔗 知識連結</h5>
        <p>將故事與學到的科學知識相結合，深化理解。</p>

        <h4>有效的分享技巧</h4>
        <p>讓你的分享更吸引人，更有說服力：</p>

        <div style="background: #fff3e0; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #ff9800;">
          <p><strong>👂 了解聽眾：</strong>根據聽眾的年齡和背景調整分享內容和深度。</p>
          <p><strong>🎨 視覺輔助：</strong>使用圖片、圖表或實物展示，增加直觀性。</p>
          <p><strong>❓ 互動提問：</strong>提出問題引發思考，鼓勵聽眾參與討論。</p>
          <p><strong>📝 準備充分：</strong>提前組織內容，練習表達，確保邏輯清晰。</p>
        </div>

        <h4>分享的影響</h4>
        <p>良好的分享習慣帶來多方面益處：</p>
        <ul>
          <li><strong>學習效果：</strong>分享鞏固知識，發現不足</li>
          <li><strong>人際關係：</strong>通過交流建立友誼，互相學習</li>
          <li><strong>自信心：</strong>成功分享帶來成就感，提升表達能力</li>
          <li><strong>社會影響：</strong>傳播植物知識，培養環保意識</li>
        </ul>
      `,
      videos: [
        { title: '分享植物觀察的心得', duration: '6分鐘' },
        { title: '製作植物學習故事', duration: '8分鐘' },
        { title: '與同學討論植物話題', duration: '7分鐘' }
      ],
      exercises: [
        {
          question: '分享植物學習時最有趣的發現是什麼？',
          options: ['植物的生長速度', '葉片的顏色變化', '根系的生長方向'],
          correct: 1
        },
        {
          question: '植物學習故事應該包含哪些元素？',
          options: ['觀察過程與發現', '個人感受與反思', '以上皆是'],
          correct: 2
        },
        {
          question: '討論植物話題時的重點是什麼？',
          options: ['分享個人經驗', '學習科學知識', '激發探索興趣'],
          correct: 2
        }
      ]
    }
  ]
};

// 學習進度追蹤
const learningProgress = {
  unitCompletion: { 1: 0, 2: 0, 3: 0, 4: 0 },
  quizScores: [],
  goalsAchieved: [false, false, false, false]
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  loadQuizHistory();
  initializeNavigation();
  initializeCourseContent();
  initializeGames();
  loadProgressFromStorage();
  updateActiveNav('home');
});

// 初始化課程內容
function initializeCourseContent() {
  const unitTabs = document.querySelectorAll('.unit-tab');
  unitTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const unitId = parseInt(tab.getAttribute('data-unit'));
      selectUnit(unitId);
    });
  });

  // 預設顯示第一單元
  selectUnit(1);
}

// 選擇並載入單元內容
function selectUnit(unitId) {
  const unit = courseData.units.find(u => u.id === unitId);
  if (!unit) return;

  // 更新標籤激活狀態
  document.querySelectorAll('.unit-tab').forEach(tab => {
    tab.classList.toggle('active', parseInt(tab.getAttribute('data-unit')) === unitId);
  });

  // 更新學習目標
  const objectivesList = document.getElementById('unit-objectives');
  objectivesList.innerHTML = unit.objectives.map(obj => `<li>${obj}</li>`).join('');

  // 更新講義
  const lectureBox = document.getElementById('unit-lecture');
  lectureBox.innerHTML = unit.lecture;

  // 更新影片清單（只有單元1顯示影片）
  const videosGrid = document.getElementById('unit-videos');
  if (unitId === 1) {
    videosGrid.innerHTML = unit.videos.map(video => `
      <div class="video-card">
        ${video.url ? `<iframe width="100%" height="200" src="${video.url}" frameborder="0" allowfullscreen></iframe>` : '<div class="video-thumbnail">🎬</div>'}
        <div class="video-card-info">
          <p><strong>${video.title}</strong></p>
          <p>${video.duration}</p>
        </div>
      </div>
    `).join('');
  } else {
    videosGrid.innerHTML = '<p>此單元無教學影片</p>';
  }

  // 更新練習題
  const exercisesList = document.getElementById('unit-exercises');
  exercisesList.innerHTML = unit.exercises.map((exercise, idx) => `
    <div class="exercise-item">
      <h4>${exercise.question}</h4>
      ${exercise.options.map((option, optIdx) => `
        <div class="option-item">
          <input type="radio" id="exercise-${unitId}-${idx}-${optIdx}" name="exercise-${unitId}-${idx}" data-unit="${unitId}" data-exercise="${idx}" data-option="${optIdx}" data-correct="${exercise.correct === optIdx ? 'true' : 'false'}">
          <label for="exercise-${unitId}-${idx}-${optIdx}">${option}</label>
        </div>
      `).join('')}
    </div>
  `).join('');

  // 綁定練習題單選按鈕事件
  document.querySelectorAll('.exercise-item input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', updateProgressOnExerciseChange);
  });

  // 顯示檢查答案按鈕（如果有練習題）
  const exerciseControls = document.getElementById('exercise-controls');
  exerciseControls.style.display = unit.exercises.length > 0 ? 'block' : 'none';

  // 綁定檢查答案按鈕事件
  const checkButton = document.getElementById('check-answers');
  checkButton.onclick = () => checkExerciseAnswers(unitId);
}

// 導覽至指定面板
function navigateTo(panelId) {
  // 隱藏所有面板
  document.querySelectorAll('.panel').forEach(panel => {
    panel.classList.remove('active');
  });

  // 顯示目標面板
  const targetPanel = document.getElementById(panelId);
  if (targetPanel) {
    targetPanel.classList.add('active');
    updateActiveNav(panelId);

    // 如果是測驗面板，載入 p5.js sketch
    if (panelId === 'quiz' && !isSketchLoaded) {
      loadSketch();
    }

    // 如果是進度面板，更新進度
    if (panelId === 'progress') {
      updateProgressDisplay();
    }
  }

  // 捲動至頂部
  window.scrollTo(0, 0);
}

// 更新導覽按鈕的激活狀態
function updateActiveNav(panelId) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-goto') === panelId) {
      btn.classList.add('active');
    }
  });
}

// 載入 p5.js sketch 到測驗面板
function loadSketch() {
  const container = document.getElementById('p5-container');

  // 為 p5.js 建立全域參照
  window.questions = [];
  window.currentQuestionIndex = 0;
  window.score = 0;
  window.quizState = 'LOADING';
  window.selectedOption = null;
  window.feedbackTimer = 0;
  window.cursorTrail = [];
  window.optionRipples = [];
  window.confetti = [];

  // 顏色
  window.COLOR_BG = '#0f1720';
  window.COLOR_PANEL = '#1f2937';
  window.COLOR_PRIMARY = '#0ea5a4';
  window.COLOR_ACCENT = '#f59e0b';
  window.COLOR_TEXT = '#e6eef6';

  // 從 sketch.js 的主要函式複製過來
  // 但改為與 p5 sketch 相容的方式

  sketchInstance = new p5((p) => {
    let table;

    p.preload = function() {
      try {
        table = p.loadTable('questions.csv', 'csv', 'header');
      } catch (e) {
        console.warn('CSV load failed:', e);
      }
    };

    p.setup = function() {
      const w = container.clientWidth || 800;
      const h = Math.min(window.innerHeight - 250, 600);
      p.createCanvas(w, h);
      p.textAlign(p.CENTER, p.CENTER);
      p.rectMode(p.CORNER);
      p.noCursor();
      parseQuestions(p, table);

      if (window.questions.length > 0) window.quizState = 'QUIZ';
      else window.quizState = 'ERROR';

      // SCORM 初始化
      try {
        if (typeof scorm !== 'undefined') {
          scorm.init();
          if (window.quizState === 'QUIZ') scorm.incrementAttempt();
        }
      } catch (e) {
        console.warn('SCORM not available');
      }
    };

    p.windowResized = function() {
      const w = container.clientWidth || 800;
      const h = Math.min(window.innerHeight - 250, 600);
      if (p.width !== w || p.height !== h) {
        p.resizeCanvas(w, h);
      }
    };

    p.draw = function() {
      p.background(window.COLOR_BG);
      updateCursorTrail(p);
      updateOptionRipples(p);
      updateConfetti(p);

      if (window.quizState === 'LOADING') drawLoading(p);
      else if (window.quizState === 'ERROR') drawError(p);
      else if (window.quizState === 'QUIZ') drawQuiz(p);
      else if (window.quizState === 'FEEDBACK') drawFeedback(p);
      else if (window.quizState === 'RESULT') drawResult(p);

      drawCustomCursor(p);
    };

    p.mousePressed = function() {
      if (window.quizState === 'QUIZ') {
        const baseX = 140;
        const w = p.width - 280;
        const h = 72;
        const gap = 20;
        let startY = 210;
        const keys = ['A', 'B', 'C'];

        for (let i = 0; i < keys.length; i++) {
          let y = startY + i * (h + gap);
          if (p.mouseX > baseX && p.mouseX < baseX + w && p.mouseY > y && p.mouseY < y + h) {
            window.selectedOption = keys[i];
            generateRippleAt(p, p.mouseX, p.mouseY);
            let q = window.questions[window.currentQuestionIndex];
            if (window.selectedOption === q.answer) window.score++;
            window.quizState = 'FEEDBACK';
            window.feedbackTimer = 0;
          }
        }
      } else if (window.quizState === 'RESULT') {
        let bx = p.width / 2 - 90;
        let by = p.height - 150;
        let bw = 180;
        let bh = 56;
        if (p.mouseX > bx && p.mouseX < bx + bw && p.mouseY > by && p.mouseY < by + bh) {
          resetQuiz();
        }
      }
    };

    p.keyPressed = function() {
      if (p.key === 'f' || p.key === 'F') {
        let fs = p.fullscreen();
        p.fullscreen(!fs);
      }

      if (window.quizState === 'QUIZ') {
        if (p.keyCode === p.LEFT_ARROW || p.key === 'A') selectPrev();
        if (p.keyCode === p.RIGHT_ARROW || p.key === 'D') selectNext();
        if (p.keyCode === p.ENTER || p.keyCode === p.RETURN) confirmSelection(p);
        if (p.key === '1') quickSelect(p, 'A');
        if (p.key === '2') quickSelect(p, 'B');
        if (p.key === '3') quickSelect(p, 'C');
        if (p.key === 'a' || p.key === 'A') quickSelect(p, 'A');
        if (p.key === 'b' || p.key === 'B') quickSelect(p, 'B');
        if (p.key === 'c' || p.key === 'C') quickSelect(p, 'C');
      } else if (window.quizState === 'RESULT' && (p.keyCode === p.ENTER || p.keyCode === p.RETURN)) {
        resetQuiz();
      }
    };

    p.doubleClicked = function() {
      let fs = p.fullscreen();
      p.fullscreen(!fs);
    };
  }, 'p5-container');

  isSketchLoaded = true;
}

// 解析題庫
function parseQuestions(p, table) {
  if (!table) return;
  let rows = table.getRows();
  window.questions = [];
  for (let r of rows) {
    window.questions.push({
      question: r.getString('question'),
      options: {
        A: r.getString('optionA'),
        B: r.getString('optionB'),
        C: r.getString('optionC')
      },
      answer: r.getString('answer')
    });
  }
}

// 繪製函式
function drawLoading(p) {
  p.fill(window.COLOR_TEXT);
  p.textSize(28);
  p.text('載入題庫中...', p.width / 2, p.height / 2);
}

function drawError(p) {
  p.fill(255, 100, 100);
  p.textSize(22);
  p.text('錯誤：無法載入題庫，請確認 questions.csv 存在', p.width / 2, p.height / 2);
}

function drawQuiz(p) {
  let q = window.questions[window.currentQuestionIndex];
  p.push();
  p.fill(window.COLOR_PANEL);
  p.rect(60, 40, p.width - 120, p.height - 120, 12);
  p.pop();

  p.push();
  p.fill(window.COLOR_TEXT);
  p.textSize(18);
  p.text(`第 ${window.currentQuestionIndex + 1} / ${window.questions.length}`, 140, 70);
  p.text(`分數: ${window.score}`, p.width - 140, 70);
  p.pop();

  p.push();
  p.fill(window.COLOR_TEXT);
  p.textSize(20);
  p.text(q.question, p.width / 2, 140);
  p.pop();

  const keys = ['A', 'B', 'C'];
  const baseX = 140;
  const w = p.width - 280;
  const h = 72;
  const gap = 20;
  let startY = 210;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const x = baseX;
    const y = startY + i * (h + gap);
    const isHover = p.mouseX > x && p.mouseX < x + w && p.mouseY > y && p.mouseY < y + h;

    let bg = p.lerpColor(p.color('#18303a'), p.color(window.COLOR_PRIMARY), 0.05);
    if (window.selectedOption === key) bg = p.color(window.COLOR_ACCENT);
    else if (isHover) bg = p.lerpColor(p.color(bg), p.color(window.COLOR_PRIMARY), 0.25);

    p.push();
    p.noStroke();
    p.fill(bg);
    let sx = isHover ? 1.01 : 1;
    p.translate(x + w / 2, y + h / 2);
    p.scale(sx);
    p.rect(-w / 2, -h / 2, w, h, 12);
    p.pop();

    p.push();
    p.fill(window.COLOR_TEXT);
    p.textSize(16);
    p.textAlign(p.LEFT, p.CENTER);
    p.text(`${key}. ${q.options[key]}`, x + 24, y + h / 2);
    p.pop();
  }

  drawProgressBar(p);
}

function drawFeedback(p) {
  drawQuiz(p);

  let q = window.questions[window.currentQuestionIndex];
  const keys = ['A', 'B', 'C'];
  const baseX = 140;
  const w = p.width - 280;
  const h = 72;
  const gap = 20;
  let startY = 210;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const y = startY + i * (h + gap);
    if (key === q.answer) {
      p.push();
      p.fill(40, 180, 90, 160);
      p.rect(baseX, y, w, h, 12);
      p.pop();
    } else if (window.selectedOption === key && window.selectedOption !== q.answer) {
      p.push();
      p.fill(220, 80, 80, 160);
      p.rect(baseX, y, w, h, 12);
      p.pop();
    }
  }

  p.push();
  p.fill(window.COLOR_TEXT);
  p.textSize(20);
  let msg = (window.selectedOption === q.answer) ? '答對了！' : '答案是這個～';
  p.text(msg, p.width / 2, p.height - 70);
  p.pop();

  window.feedbackTimer++;
  if (window.feedbackTimer > 60) {
    window.feedbackTimer = 0;
    window.currentQuestionIndex++;
    window.selectedOption = null;

    if (window.currentQuestionIndex >= window.questions.length) {
      window.quizState = 'RESULT';
      let pct = (window.score / window.questions.length) * 100;
      try {
        if (typeof scorm !== 'undefined') {
          scorm.setScore(window.score, window.questions.length);
          if (pct >= 60) scorm.setCompletion('completed');
          else scorm.setCompletion('incomplete');
          scorm.finish();
        }
      } catch (e) {
        console.warn('SCORM save error');
      }
      if (pct >= 80) generateConfetti(120);
    } else {
      window.quizState = 'QUIZ';
    }
  }
}

function drawResult(p) {
  p.push();
  p.fill(window.COLOR_PANEL);
  p.rect(60, 40, p.width - 120, p.height - 120, 12);
  p.pop();

  let pct = p.floor((window.score / window.questions.length) * 100);
  
  // 記錄測驗成績（僅第一次進入結果時）
  if (!window.resultRecorded) {
    recordQuizScore(window.score, window.questions.length);
    window.resultRecorded = true;
  }

  p.push();
  p.fill(window.COLOR_TEXT);
  p.textSize(24);
  p.text(`總分 ${window.score} / ${window.questions.length} (${pct}%)`, p.width / 2, 140);
  p.pop();

  if (pct >= 80) {
    p.push();
    p.fill(window.COLOR_ACCENT);
    p.textSize(22);
    p.text('太棒了！你很棒！', p.width / 2, 200);
    p.pop();
  } else if (pct >= 50) {
    p.push();
    p.fill(window.COLOR_PRIMARY);
    p.textSize(20);
    p.text('不錯喔，繼續加油！', p.width / 2, 200);
    p.pop();
  } else {
    p.push();
    p.fill(255, 120, 120);
    p.textSize(18);
    p.text('別氣餒，多練習就會進步！', p.width / 2, 200);
    p.pop();
  }

  p.push();
  let bx = p.width / 2 - 90;
  let by = p.height - 120;
  let bw = 180;
  let bh = 50;
  p.fill(p.lerpColor(p.color(window.COLOR_PRIMARY), p.color('#08303a'), 0.2));
  p.rect(bx, by, bw, bh, 12);
  p.fill(window.COLOR_TEXT);
  p.textSize(16);
  p.text('重新開始', p.width / 2, by + bh / 2);
  p.pop();

  drawConfetti(p);
}

// ===== 課程內容函式 =====

// 選擇單元
function selectUnit(unitId) {
  const unit = courseData.units.find(u => u.id === unitId);
  if (!unit) return;

  // 更新標籤激活狀態
  document.querySelectorAll('.unit-tab').forEach(tab => {
    tab.classList.toggle('active', parseInt(tab.getAttribute('data-unit')) === unitId);
  });

  // 更新學習目標
  const objectivesList = document.getElementById('unit-objectives');
  objectivesList.innerHTML = unit.objectives.map(obj => `<li>${obj}</li>`).join('');

  // 更新講義
  const lectureBox = document.getElementById('unit-lecture');
  lectureBox.innerHTML = unit.lecture;

  // 更新影片清單
  const videosGrid = document.getElementById('unit-videos');
  videosGrid.innerHTML = unit.videos.map(video => `
    <div class="video-card">
      ${video.url ? `<iframe width="100%" height="200" src="${video.url}" frameborder="0" allowfullscreen></iframe>` : '<div class="video-thumbnail">🎬</div>'}
      <div class="video-card-info">
        <p><strong>${video.title}</strong></p>
        <p>${video.duration}</p>
      </div>
    </div>
  `).join('');

  // 更新練習題
  const exercisesList = document.getElementById('unit-exercises');
  exercisesList.innerHTML = unit.exercises.map((exercise, idx) => `
    <div class="exercise-item">
      <h4>${exercise.question}</h4>
      ${exercise.options.map((option, optIdx) => `
        <div class="option-item">
          <input type="radio" id="exercise-${unitId}-${idx}-${optIdx}" name="exercise-${unitId}-${idx}" data-unit="${unitId}" data-exercise="${idx}" data-option="${optIdx}" data-correct="${exercise.correct === optIdx ? 'true' : 'false'}">
          <label for="exercise-${unitId}-${idx}-${optIdx}">${option}</label>
        </div>
      `).join('')}
    </div>
  `).join('');

  // 綁定練習題單選按鈕事件
  document.querySelectorAll('.exercise-item input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', updateProgressOnExerciseChange);
  });

  // 顯示檢查答案按鈕（如果有練習題）
  const exerciseControls = document.getElementById('exercise-controls');
  exerciseControls.style.display = unit.exercises.length > 0 ? 'block' : 'none';

  // 綁定檢查答案按鈕事件
  const checkButton = document.getElementById('check-answers');
  checkButton.onclick = () => checkExerciseAnswers(unitId);
}

// 練習題變更時更新進度
function updateProgressOnExerciseChange(e) {
  const unitId = parseInt(e.target.getAttribute('data-unit'));
  const exerciseElements = document.querySelectorAll(`.exercise-item input[data-unit="${unitId}"]`);
  
  // 計算正確回答的練習題數量
  const exerciseGroups = {};
  exerciseElements.forEach(radio => {
    const exerciseIdx = radio.getAttribute('data-exercise');
    if (!exerciseGroups[exerciseIdx]) {
      exerciseGroups[exerciseIdx] = [];
    }
    exerciseGroups[exerciseIdx].push(radio);
  });
  
  let correctCount = 0;
  Object.values(exerciseGroups).forEach(group => {
    const checkedRadio = group.find(radio => radio.checked);
    if (checkedRadio && checkedRadio.getAttribute('data-correct') === 'true') {
      correctCount++;
    }
  });
  
  const totalExercises = Object.keys(exerciseGroups).length;
  const progress = Math.round((correctCount / totalExercises) * 100);
  
  learningProgress.unitCompletion[unitId] = progress;
  saveProgressToStorage();
  updateProgressDisplay();
}

// 更新進度顯示
function updateProgressDisplay() {
  // 計算總體進度
  const allProgress = Object.values(learningProgress.unitCompletion);
  const overallProgress = Math.round(allProgress.reduce((a, b) => a + b, 0) / allProgress.length);
  
  const overallBar = document.getElementById('overall-progress');
  const overallText = document.getElementById('overall-text');
  
  overallBar.style.width = overallProgress + '%';
  overallText.textContent = overallProgress + '%';

  // 更新單元進度條
  courseData.units.forEach(unit => {
    const unitItems = document.querySelectorAll('.unit-progress-item');
    const matchingItem = Array.from(unitItems).find(item => 
      item.textContent.includes(`單元 ${unit.id}`)
    );
    
    if (matchingItem) {
      const fillBar = matchingItem.querySelector('.mini-progress-fill');
      const percentSpan = matchingItem.querySelector('.progress-percent');
      const progress = learningProgress.unitCompletion[unit.id];
      
      fillBar.style.width = progress + '%';
      percentSpan.textContent = progress + '%';
    }
  });

  // 更新測驗成績
  const quizStats = document.getElementById('quiz-stats');
  if (window.quizScoresHistory && window.quizScoresHistory.length > 0) {
    const avgScore = Math.round(window.quizScoresHistory.reduce((a, b) => a + b, 0) / window.quizScoresHistory.length);
    const latestScore = window.quizScoresHistory[window.quizScoresHistory.length - 1];
    quizStats.innerHTML = `
      <p><strong>最新分數：</strong> ${latestScore}/100</p>
      <p><strong>平均分數：</strong> ${avgScore}/100</p>
      <p><strong>作答次數：</strong> ${window.quizScoresHistory.length}</p>
    `;
  } else {
    quizStats.innerHTML = '<p>尚未開始測驗</p>';
  }
}

// 儲存進度到 localStorage
function saveProgressToStorage() {
  localStorage.setItem('plantLearningProgress', JSON.stringify(learningProgress));
}

// 從 localStorage 載入進度
function loadProgressFromStorage() {
  const saved = localStorage.getItem('plantLearningProgress');
  if (saved) {
    Object.assign(learningProgress, JSON.parse(saved));
  }
}

// ===== 初始化導覽 =====
function initializeNavigation() {
  // 所有導覽按鈕
  document.querySelectorAll('.nav-btn, [data-goto]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const panelId = e.target.getAttribute('data-goto');
      if (panelId) {
        navigateTo(panelId);
      }
    });
  });
}

function drawProgressBar(p) {
  let x = 140;
  let y = p.height - 80;
  let w = p.width - 280;
  let h = 12;
  p.push();
  p.fill(60);
  p.rect(x, y, w, h, 6);
  p.fill(window.COLOR_ACCENT);
  let frac = window.currentQuestionIndex / window.questions.length;
  p.rect(x, y, w * frac, h, 6);
  p.pop();
}

// 特效函式
function updateCursorTrail(p) {
  if (p.frameCount % 3 === 0) {
    window.cursorTrail.push({ x: p.mouseX, y: p.mouseY, r: 10, a: 200 });
  }
  for (let i = window.cursorTrail.length - 1; i >= 0; i--) {
    let tr = window.cursorTrail[i];
    p.noStroke();
    p.fill(255, 255, 255, tr.a * 0.25);
    p.ellipse(tr.x, tr.y, tr.r);
    tr.r += 0.6;
    tr.a -= 6;
    if (tr.a <= 0) window.cursorTrail.splice(i, 1);
  }
}

function updateOptionRipples(p) {
  for (let i = window.optionRipples.length - 1; i >= 0; i--) {
    let r = window.optionRipples[i];
    p.noFill();
    p.stroke(255, 255, 255, r.a);
    p.strokeWeight(2);
    p.ellipse(r.x, r.y, r.s * 2);
    r.s += 6;
    r.a -= 8;
    if (r.a <= 0) window.optionRipples.splice(i, 1);
  }
}

function generateRippleAt(p, x, y) {
  window.optionRipples.push({ x, y, s: 8, a: 200 });
}

function generateConfetti(n) {
  for (let i = 0; i < n; i++) {
    window.confetti.push({
      x: Math.random() * window.innerWidth,
      y: -10,
      vx: Math.random() * 4 - 2,
      vy: Math.random() * 4 + 1,
      sz: Math.random() * 6 + 6,
      c: [Math.random() * 255, Math.random() * 255, Math.random() * 255]
    });
  }
}

function updateConfetti(p) {
  for (let i = window.confetti.length - 1; i >= 0; i--) {
    let c = window.confetti[i];
    c.x += c.vx;
    c.y += c.vy;
    c.vy += 0.06;
    p.push();
    p.noStroke();
    p.fill(...c.c);
    p.rect(c.x, c.y, c.sz, c.sz, 2);
    p.pop();
    if (c.y > p.height + 20) window.confetti.splice(i, 1);
  }
}

function drawConfetti(p) {
  // confetti 由 updateConfetti 繪製
}

function drawCustomCursor(p) {
  p.push();
  p.noStroke();
  p.fill(255, 255, 255, 180);
  p.ellipse(p.mouseX, p.mouseY, 8);
  p.pop();
  p.push();
  p.noFill();
  p.stroke(255, 255, 255, 80);
  p.strokeWeight(1);
  p.ellipse(p.mouseX, p.mouseY, 26);
  p.pop();
}

// 操作函式
function selectPrev() {
  const keys = ['A', 'B', 'C'];
  let idx = window.selectedOption ? keys.indexOf(window.selectedOption) : -1;
  idx = Math.max(0, idx - 1);
  window.selectedOption = keys[idx];
}

function selectNext() {
  const keys = ['A', 'B', 'C'];
  let idx = window.selectedOption ? keys.indexOf(window.selectedOption) : 0;
  idx = Math.min(keys.length - 1, idx + 1);
  window.selectedOption = keys[idx];
}

function confirmSelection(p) {
  if (window.selectedOption) {
    let q = window.questions[window.currentQuestionIndex];
    if (window.selectedOption === q.answer) window.score++;
    window.quizState = 'FEEDBACK';
    window.feedbackTimer = 0;
  }
}

function quickSelect(p, k) {
  window.selectedOption = k;
  generateRippleAt(p, p.mouseX, p.mouseY);
  let q = window.questions[window.currentQuestionIndex];
  if (window.selectedOption === q.answer) window.score++;
  window.quizState = 'FEEDBACK';
  window.feedbackTimer = 0;
}

function resetQuiz() {
  window.currentQuestionIndex = 0;
  window.score = 0;
  window.selectedOption = null;
  window.resultRecorded = false;
  window.cursorTrail = [];
  window.optionRipples = [];
  window.confetti = [];
  window.quizState = 'QUIZ';
  try {
    if (typeof scorm !== 'undefined') scorm.incrementAttempt();
  } catch (e) {}
}

// 記錄測驗成績
function recordQuizScore(score, total) {
  if (!window.quizScoresHistory) {
    window.quizScoresHistory = [];
  }
  const percentage = Math.round((score / total) * 100);
  window.quizScoresHistory.push(percentage);
  localStorage.setItem('quizScoresHistory', JSON.stringify(window.quizScoresHistory));
}

// 初始化時載入測驗歷史
function loadQuizHistory() {
  const saved = localStorage.getItem('quizScoresHistory');
  window.quizScoresHistory = saved ? JSON.parse(saved) : [];
}

// ===== 遊戲初始化與邏輯 =====

function initializeGames() {
  // 遊戲選擇按鈕
  document.querySelectorAll('.game-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const gameType = btn.getAttribute('data-game');
      switchGame(gameType);
    });
  });

  // 遊戲提交按鈕
  document.querySelectorAll('.game-submit').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const gameBoard = e.target.closest('.game-board');
      const gameId = gameBoard.id.replace('game-', '');
      checkGame(gameId);
    });
  });

  // 遊戲重新開始按鈕
  document.querySelectorAll('.game-reset').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const gameBoard = e.target.closest('.game-board');
      const gameId = gameBoard.id.replace('game-', '');
      resetGame(gameId);
    });
  });

  // 拖曳事件
  setupDragDrop();

  // 初始化排序遊戲的步驟區域
  initSequencingGame();
  initPuzzleGame();
}

function switchGame(gameType) {
  // 更新按鈕狀態
  document.querySelectorAll('.game-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-game') === gameType);
  });

  // 隱藏所有遊戲面板
  document.querySelectorAll('.game-board').forEach(board => {
    board.classList.remove('active');
  });

  // 顯示選擇的遊戲
  const gameBoard = document.getElementById(`game-${gameType}`);
  if (gameBoard) {
    gameBoard.classList.add('active');
  }
}

function setupDragDrop() {
  // 拖曳配對
  document.querySelectorAll('#game-matching .match-item').forEach(item => {
    item.addEventListener('dragstart', (e) => {
      gameState.matching.selected = e.target.getAttribute('data-id');
      e.target.classList.add('dragging');
    });

    item.addEventListener('dragend', (e) => {
      e.target.classList.remove('dragging');
    });
  });

  document.querySelectorAll('#game-matching .match-target').forEach(target => {
    target.addEventListener('dragover', (e) => {
      e.preventDefault();
    });

    target.addEventListener('drop', (e) => {
      e.preventDefault();
      if (gameState.matching.selected) {
        const targetId = e.target.getAttribute('data-target');
        gameState.matching.matches[gameState.matching.selected] = targetId;
        e.target.classList.add('matched');
      }
    });
  });

  // 植物分類
  document.querySelectorAll('#game-sorting .sort-item').forEach(item => {
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', e.target.textContent);
      gameState.sorting.draggedItem = e.target;
    });
  });

  document.querySelectorAll('#game-sorting .bin-items').forEach(bin => {
    bin.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    });

    bin.addEventListener('drop', (e) => {
      e.preventDefault();
      if (gameState.sorting.draggedItem) {
        const category = bin.parentElement.getAttribute('data-category');
        const item = gameState.sorting.items.find(i => i.name === gameState.sorting.draggedItem.textContent);
        
        if (item) {
          gameState.sorting.placed[item.name] = category;
          
          const clone = gameState.sorting.draggedItem.cloneNode(true);
          clone.draggable = false;
          clone.style.cursor = 'default';
          bin.appendChild(clone);
          
          gameState.sorting.draggedItem.classList.add('placed');
        }
      }
    });
  });

  // 排序遊戲 - 改進版
  const sequenceSteps = document.getElementById('sequence-steps');
  const sequenceItems = document.querySelectorAll('#game-sequencing .sequence-item');
  
  sequenceItems.forEach(item => {
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', e.target.textContent);
      gameState.sequencing.draggedItem = e.target;
      e.target.style.opacity = '0.5';
    });
    
    item.addEventListener('dragend', (e) => {
      e.target.style.opacity = '1';
    });
  });
  
  sequenceSteps.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    sequenceSteps.style.borderColor = '#2e7d32';
    sequenceSteps.style.backgroundColor = '#f0f8f5';
  });
  
  sequenceSteps.addEventListener('dragleave', (e) => {
    if (e.target === sequenceSteps) {
      sequenceSteps.style.borderColor = '#2e7d32';
      sequenceSteps.style.backgroundColor = 'transparent';
    }
  });
  
  sequenceSteps.addEventListener('drop', (e) => {
    e.preventDefault();
    sequenceSteps.style.borderColor = '#2e7d32';
    sequenceSteps.style.backgroundColor = 'transparent';
    
    if (gameState.sequencing.draggedItem) {
      const order = gameState.sequencing.draggedItem.getAttribute('data-order');
      const existingItem = document.querySelector(`#sequence-steps [data-order="${order}"]`);
      
      if (!existingItem) {
        const clone = gameState.sequencing.draggedItem.cloneNode(true);
        clone.draggable = false;
        clone.style.cursor = 'default';
        clone.style.opacity = '1';
        clone.classList.add('in-order');
        
        // 清空舊的佔位符
        const placeholder = sequenceSteps.querySelector('.sequence-slot');
        if (placeholder) {
          placeholder.remove();
        }
        
        sequenceSteps.appendChild(clone);
      }
    }
  });
}

function initSequencingGame() {
  const sequenceSteps = document.getElementById('sequence-steps');
  sequenceSteps.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const slot = document.createElement('div');
    slot.className = 'puzzle-piece sequence-slot';
    slot.style.flex = '1';
    slot.textContent = '?';
    sequenceSteps.appendChild(slot);
  }
}

function initPuzzleGame() {
  // 初始化預覽圖片為9宮格
  const puzzleImage = document.querySelector('.puzzle-image');
  puzzleImage.innerHTML = '';
  puzzleImage.className = 'puzzle-image puzzle-preview-grid';
  
  gameState.puzzle.pieces.forEach(piece => {
    const cell = document.createElement('div');
    cell.className = 'puzzle-preview-cell';
    cell.setAttribute('data-row', piece.row);
    cell.setAttribute('data-col', piece.col);
    cell.textContent = piece.content;
    puzzleImage.appendChild(cell);
  });

  // 初始化拼圖板為9宮格
  const puzzleBoard = document.getElementById('puzzle-board');
  puzzleBoard.innerHTML = '';
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const piece = document.createElement('div');
      piece.className = 'puzzle-piece';
      piece.setAttribute('data-row', row);
      piece.setAttribute('data-col', col);
      
      const contentDiv = document.createElement('div');
      contentDiv.className = 'puzzle-piece-content';
      contentDiv.textContent = '?';
      
      piece.appendChild(contentDiv);
      puzzleBoard.appendChild(piece);
    }
  }

  // 初始化碎片為隨機順序
  const puzzlePieces = document.getElementById('puzzle-pieces');
  puzzlePieces.innerHTML = '';
  
  // 創建隨機順序的碎片副本
  const shuffledPieces = [...gameState.puzzle.pieces].sort(() => Math.random() - 0.5);
  
  shuffledPieces.forEach((piece) => {
    const item = document.createElement('div');
    item.className = 'puzzle-piece-item';
    item.setAttribute('draggable', 'true');
    item.setAttribute('data-piece-id', piece.id);
    item.setAttribute('data-row', piece.row);
    item.setAttribute('data-col', piece.col);
    
    const content = document.createElement('div');
    content.className = 'piece-content';
    content.textContent = piece.content;
    
    item.appendChild(content);
    item.title = `${piece.section} - 拖曳至正確位置`;
    puzzlePieces.appendChild(item);
  });
  
  // 重新綁定拖曳事件
  setupPuzzleDragDrop();
}

// 拼圖拖曳初始化
function setupPuzzleDragDrop() {
  const puzzlePieces = document.getElementById('puzzle-pieces');
  const puzzleBoard = document.getElementById('puzzle-board');
  
  // 拼圖碎片拖曳事件
  document.querySelectorAll('#puzzle-pieces .puzzle-piece-item').forEach(piece => {
    piece.addEventListener('dragstart', (e) => {
      e.dataTransfer.effectAllowed = 'move';
      const content = piece.querySelector('.piece-content')?.textContent || piece.textContent;
      e.dataTransfer.setData('text/plain', content);
      piece.style.opacity = '0.5';
      piece.setAttribute('data-dragging', 'true');
      
      // 儲存碎片資訊
      const pieceId = piece.getAttribute('data-piece-id');
      const correctRow = piece.getAttribute('data-row');
      const correctCol = piece.getAttribute('data-col');
      piece.setAttribute('data-correct-row', correctRow);
      piece.setAttribute('data-correct-col', correctCol);
    });
    
    piece.addEventListener('dragend', (e) => {
      piece.style.opacity = '1';
      piece.removeAttribute('data-dragging');
      // 移除所有格子的拖曳視覺反饋
      document.querySelectorAll('#puzzle-board .puzzle-piece').forEach(slot => {
        slot.style.borderColor = '';
        slot.style.backgroundColor = '';
      });
    });
  });
  
  // 拼圖格子拖曳事件
  document.querySelectorAll('#puzzle-board .puzzle-piece').forEach(slot => {
    slot.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      slot.style.borderColor = '#2e7d32';
      slot.style.backgroundColor = '#e8f5e9';
    });
    
    slot.addEventListener('dragleave', (e) => {
      if (e.target === slot) {
        slot.style.borderColor = '';
        slot.style.backgroundColor = '';
      }
    });
    
    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      slot.style.borderColor = '';
      slot.style.backgroundColor = '';
      
      const draggedPiece = document.querySelector('[data-dragging="true"]');
      if (draggedPiece && !slot.classList.contains('placed')) {
        const pieceId = draggedPiece.getAttribute('data-piece-id');
        const correctRow = draggedPiece.getAttribute('data-correct-row');
        const correctCol = draggedPiece.getAttribute('data-correct-col');
        const slotRow = slot.getAttribute('data-row');
        const slotCol = slot.getAttribute('data-col');
        
        // 檢查是否放在正確位置
        const isCorrectPosition = correctRow === slotRow && correctCol === slotCol;
        
        // 放置拼圖碎片 - 取得碎片的實際內容
        const pieceContent = draggedPiece.querySelector('.piece-content')?.textContent || draggedPiece.textContent;
        
        // 清空舊的內容，顯示碎片
        slot.innerHTML = '';
        const contentDiv = document.createElement('div');
        contentDiv.className = 'puzzle-piece-content';
        contentDiv.textContent = pieceContent;
        slot.appendChild(contentDiv);
        
        slot.classList.add('placed');
        slot.setAttribute('data-piece-id', pieceId);
        draggedPiece.classList.add('used');
        draggedPiece.style.opacity = '0.4';
        draggedPiece.style.cursor = 'not-allowed';
        draggedPiece.setAttribute('data-disabled', 'true');
        
        // 添加視覺反饋：正確或錯誤
        if (isCorrectPosition) {
          slot.classList.add('correct-piece');
          slot.style.backgroundColor = '#c8e6c9';
        } else {
          slot.classList.add('wrong-piece');
          slot.style.backgroundColor = '#ffcccc';
        }
        
        // 記錄已放置的拼圖
        gameState.puzzle.placed[pieceId] = {
          row: slotRow,
          col: slotCol,
          correct: isCorrectPosition
        };
      }
    });
  });
}

function checkGame(gameType) {
  let isCorrect = false;
  let feedback = '';

  if (gameType === 'matching') {
    isCorrect = Object.keys(gameState.matching.pairs).every(key => {
      return gameState.matching.matches[key] === gameState.matching.pairs[key];
    });
    feedback = isCorrect ? '✅ 完美配對！所有植物構造與功能都對應正確！' : '❌ 有些配對不正確，請重新檢查。';
  } else if (gameType === 'sorting') {
    isCorrect = gameState.sorting.items.every(item => {
      return gameState.sorting.placed[item.name] === item.type;
    });
    feedback = isCorrect ? '✅ 分類完美！所有植物都分到正確的類別！' : '❌ 有些分類不正確，請檢查每個植物的特性。';
  } else if (gameType === 'sequencing') {
    const steps = Array.from(document.querySelectorAll('#sequence-steps [data-order]'));
    const orders = steps.map(s => parseInt(s.getAttribute('data-order')));
    isCorrect = JSON.stringify(orders) === JSON.stringify([1, 2, 3, 4, 5]);
    feedback = isCorrect ? '✅ 完美排序！植物成長階段按順序排列正確！' : '❌ 順序有誤，請檢查植物的生長階段。';
  } else if (gameType === 'puzzle') {
    // 檢查所有9個碎片是否都放在正確位置
    const allCorrect = Object.values(gameState.puzzle.placed).every(placement => placement.correct === true);
    const allPlaced = Object.keys(gameState.puzzle.placed).length === 9;
    isCorrect = allCorrect && allPlaced;
    feedback = isCorrect ? '✅ 完美拼圖！你成功組成了完整的植物圖片！' : '❌ 拼圖還未完成或有錯誤位置，請檢查所有碎片。';
  }

  const feedbackElement = document.getElementById(`${gameType}-feedback`);
  feedbackElement.classList.add('show');
  feedbackElement.classList.toggle('success', isCorrect);
  feedbackElement.classList.toggle('error', !isCorrect);
  feedbackElement.textContent = feedback;
}

// 重新開始遊戲
function resetGame(gameType) {
  // 清空反饋訊息
  const feedbackElement = document.getElementById(`${gameType}-feedback`);
  feedbackElement.classList.remove('show', 'success', 'error');
  feedbackElement.textContent = '';

  if (gameType === 'matching') {
    // 重置配對狀態
    gameState.matching.selected = null;
    gameState.matching.matches = {};
    
    // 清空視覺效果
    document.querySelectorAll('#game-matching .match-target').forEach(target => {
      target.classList.remove('matched');
    });
  } 
  else if (gameType === 'sorting') {
    // 重置分類狀態
    gameState.sorting.placed = {};
    
    // 清空分類箱
    document.querySelectorAll('#game-sorting .bin-items').forEach(bin => {
      bin.innerHTML = '';
    });
    
    // 重置物品狀態
    document.querySelectorAll('#game-sorting .sort-item').forEach(item => {
      item.classList.remove('placed');
    });
  } 
  else if (gameType === 'sequencing') {
    // 重新初始化排序遊戲
    initSequencingGame();
    
    // 重新綁定拖曳事件
    const sequenceSteps = document.getElementById('sequence-steps');
    const sequenceItems = document.querySelectorAll('#game-sequencing .sequence-item');
    
    sequenceItems.forEach(item => {
      item.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', e.target.textContent);
        gameState.sequencing.draggedItem = e.target;
        e.target.style.opacity = '0.5';
      });
      
      item.addEventListener('dragend', (e) => {
        e.target.style.opacity = '1';
      });
    });

// 檢查練習題答案
function checkExerciseAnswers(unitId) {
  const unit = courseData.units.find(u => u.id === unitId);
  const feedbackDiv = document.getElementById('exercise-feedback');
  let correctCount = 0;
  let totalCount = unit.exercises.length;

  // 清除之前的樣式
  document.querySelectorAll('.option-item').forEach(item => {
    item.classList.remove('correct', 'incorrect');
  });

  unit.exercises.forEach((exercise, exerciseIdx) => {
    const selectedRadio = document.querySelector(`input[name="exercise-${unitId}-${exerciseIdx}"]:checked`);
    
    if (selectedRadio) {
      const selectedOptionIdx = parseInt(selectedRadio.getAttribute('data-option'));
      const optionItem = selectedRadio.closest('.option-item');
      
      if (selectedOptionIdx === exercise.correct) {
        optionItem.classList.add('correct');
        correctCount++;
      } else {
        optionItem.classList.add('incorrect');
        // 同時標記正確答案
        const correctRadio = document.querySelector(`input[name="exercise-${unitId}-${exerciseIdx}"][data-correct="true"]`);
        if (correctRadio) {
          correctRadio.closest('.option-item').classList.add('correct');
        }
      }
    } else {
      // 如果沒有選擇，顯示正確答案
      const correctRadio = document.querySelector(`input[name="exercise-${unitId}-${exerciseIdx}"][data-correct="true"]`);
      if (correctRadio) {
        correctRadio.closest('.option-item').classList.add('correct');
      }
    }
  });

  // 顯示反饋
  const percentage = Math.round((correctCount / totalCount) * 100);
  let feedbackMessage = `答對 ${correctCount}/${totalCount} 題 (${percentage}%)`;
  
  if (percentage === 100) {
    feedbackMessage += ' 🎉 太棒了！全部答對！';
  } else if (percentage >= 70) {
    feedbackMessage += ' 👍 不錯喔！繼續努力！';
  } else {
    feedbackMessage += ' 💪 再接再厲！多看幾遍教材吧！';
  }
  
  feedbackDiv.innerHTML = `<div class="feedback-message">${feedbackMessage}</div>`;
  
  // 重新計算進度
  updateProgressOnExerciseChange({ target: { getAttribute: () => unitId } });
}
  } 
  else if (gameType === 'puzzle') {
    // 重置拼圖狀態
    gameState.puzzle.placed = {};
    // 重新初始化拼圖
    initPuzzleGame();
  }
}