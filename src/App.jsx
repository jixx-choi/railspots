import React, { useState } from 'react';
import GoogleMap from './components/GoogleMap';
import './App.css';

// 일본 철도 출사지 데이터 (オタチダイ 10선)
const railwaySpots = [
  // ==========================================
  // 新幹線 (Shinkansen) - 20スポット
  // ==========================================
  
  // 関東 (Kanto)
  { id: 1, type: "新幹線", region: "関東", name: "田端運転所周辺", desc: "新幹線と在来線が一望できる都心の車両基地", lat: 35.7381, lng: 139.7548, tags: ["車両基地", "都心"] },
  { id: 2, type: "新幹線", region: "関東", name: "飛鳥山公園", desc: "公園の展望台から東北・北陸新幹線を見下ろす", lat: 35.7505, lng: 139.7375, tags: ["俯瞰", "公園"] },
  { id: 3, type: "新幹線", region: "関東", name: "東京交通会館テラス", desc: "有楽町駅前、東海道新幹線がビル群を抜ける姿", lat: 35.6750, lng: 139.7644, tags: ["テラス", "駅近"] },
  { id: 4, type: "新幹線", region: "関東", name: "大宮駅 13・14番線", desc: "東北・上越新幹線の高速通過や分岐を撮影", lat: 35.9063, lng: 139.6239, tags: ["駅撮り", "分岐"] },
  { id: 5, type: "新幹線", region: "関東", name: "多摩川橋梁", desc: "武蔵小杉〜品川間、川を渡る東海道新幹線", lat: 35.5804, lng: 139.6641, tags: ["鉄橋", "水鏡"] },
  { id: 6, type: "新幹線", region: "関東", name: "小田原駅", desc: "カーブを曲がりながら通過する大迫力の構図", lat: 35.2561, lng: 139.1553, tags: ["通過", "カーブ"] },

  // 中部 (Chubu)
  { id: 7, type: "新幹線", region: "中部", name: "富士川橋梁", desc: "富士山をバックに新幹線が走る日本を代表する景観", lat: 35.1408, lng: 138.6186, tags: ["富士山", "鉄橋"] },
  { id: 8, type: "新幹線", region: "中部", name: "浜名湖橋梁", desc: "湖畔を横断する新幹線の美しい編成写真", lat: 34.6983, lng: 137.6044, tags: ["湖", "編成"] },
  { id: 9, type: "新幹線", region: "中部", name: "菊川カーブ", desc: "茶畑を背景に車体を傾ける東海道新幹線", lat: 34.7642, lng: 138.0855, tags: ["茶畑", "カーブ"] },
  { id: 10, type: "新幹線", region: "中部", name: "新富士駅周辺", desc: "田園風景と富士山、そして新幹線のコントラスト", lat: 35.1422, lng: 138.6631, tags: ["富士山", "田園"] },
  { id: 11, type: "新幹線", region: "中部", name: "関ヶ原付近", desc: "冬場は雪景色と新幹線の組み合わせが狙える名所", lat: 35.3620, lng: 136.4628, tags: ["雪景色", "山間部"] },
  { id: 12, type: "新幹線", region: "中部", name: "軽井沢〜佐久平", desc: "北陸新幹線が浅間山を背景に駆け抜ける", lat: 36.3421, lng: 138.6360, tags: ["浅間山", "高架"] },

  // 関西 (Kansai)
  { id: 13, type: "新幹線", region: "関西", name: "淀川橋梁", desc: "新大阪駅へアプローチする新幹線を河川敷から", lat: 34.7291, lng: 135.5012, tags: ["鉄橋", "河川敷"] },
  { id: 14, type: "新幹線", region: "関西", name: "東寺の五重塔バック", desc: "京都駅からすぐ、歴史的建造物と最新車両の融合", lat: 34.9810, lng: 135.7476, tags: ["寺院", "京都"] },
  { id: 15, type: "新幹線", region: "関西", name: "六甲山トンネル西口", desc: "新神戸駅付近、トンネルから飛び出す瞬間", lat: 34.7058, lng: 135.1955, tags: ["トンネル", "迫力"] },
  { id: 16, type: "新幹線", region: "関西", name: "姫路駅", desc: "日本最速クラス、300km/hでの直線通過をホームから", lat: 34.8278, lng: 134.6905, tags: ["超高速通過", "直線"] },
  { id: 17, type: "新幹線", region: "関西", name: "西明石駅", desc: "長い直線を走ってくる編成を綺麗に収められる", lat: 34.6658, lng: 134.9602, tags: ["駅撮り", "編成"] },

  // 中国・九州 (Chugoku / Kyushu)
  { id: 18, type: "新幹線", region: "中国", name: "吉井川橋梁", desc: "山陽新幹線の名撮影地、川面を入れたダイナミックな構図", lat: 34.6766, lng: 134.0735, tags: ["山陽新幹線", "鉄橋"] },
  { id: 19, type: "新幹線", region: "中国", name: "徳山駅", desc: "海沿いの工業地帯と急カーブを曲がる新幹線", lat: 34.0515, lng: 131.8038, tags: ["急カーブ", "工場夜景"] },
  { id: 20, type: "新幹線", region: "九州", name: "博多総合車両所周辺", desc: "九州・山陽新幹線の多様な車両が並ぶ姿", lat: 33.4912, lng: 130.4355, tags: ["車両基地", "九州新幹線"] },


  // ==========================================
  // 在来線 (Zairaisen) - 20スポット
  // ==========================================

  // 関東 (Kanto)
  { id: 21, type: "在来線", region: "関東", name: "ヒガハス", desc: "宇都宮線 東大宮〜蓮田区間、関東最高の聖地", lat: 35.9691, lng: 139.6465, tags: ["徒歩圏内", "平野"] },
  { id: 22, type: "在来線", region: "関東", name: "モノサク", desc: "総武本線 物井〜佐倉区間、雄大なカーブと広い空", lat: 35.6983, lng: 140.1872, tags: ["カーブ", "N'EX"] },
  { id: 23, type: "在来線", region: "関東", name: "ヒガジュウ", desc: "東十条駅付近、立体的な列車構図", lat: 35.7629, lng: 139.7269, tags: ["駅近", "都心"] },
  { id: 24, type: "在来線", region: "関東", name: "根府川鉄橋", desc: "東海道本線、青い海と赤い鉄橋を渡る列車", lat: 35.1297, lng: 139.1286, tags: ["海", "鉄橋"] },
  { id: 25, type: "在来線", region: "関東", name: "聖橋", desc: "御茶ノ水、中央線・総武線・丸ノ内線の3路線交差", lat: 35.6997, lng: 139.7661, tags: ["立体交差", "都心"] },
  { id: 26, type: "在来線", region: "関東", name: "荒川橋梁", desc: "京成線・常磐線、夕焼けシルエットの定番", lat: 35.7411, lng: 139.8228, tags: ["夕日", "シルエット"] },
  { id: 27, type: "在来線", region: "関東", name: "鎌倉高校前", desc: "江ノ電と湘南の海、アニメの舞台としても有名", lat: 35.3065, lng: 139.5020, tags: ["海", "江ノ電"] },

  // 関西 (Kansai)
  { id: 28, type: "在来線", region: "関西", name: "サントリーカーブ", desc: "JR京都線 山崎駅付近、車体を傾けて走る列車の躍動感", lat: 34.8921, lng: 135.6798, tags: ["関西の聖地", "カーブ"] },
  { id: 29, type: "在来線", region: "関西", name: "スマシオ", desc: "JR神戸線 須磨〜塩屋区間、瀬戸内海を背景にした海岸沿い", lat: 34.6369, lng: 135.0934, tags: ["海", "夕日"] },
  { id: 30, type: "在来線", region: "関西", name: "瀬田川橋梁", desc: "琵琶湖線、湖から流れ出る川を渡る長編成", lat: 34.9667, lng: 135.9083, tags: ["鉄橋", "琵琶湖"] },
  { id: 31, type: "在来線", region: "関西", name: "浅香駅", desc: "阪和線、大和川橋梁へ向かう美しいS字カーブ", lat: 34.5826, lng: 135.4952, tags: ["S字カーブ", "駅撮り"] },
  { id: 32, type: "在来線", region: "関西", name: "保津峡駅", desc: "山陰本線、渓谷美の中を走る列車とトロッコ", lat: 35.0181, lng: 135.6375, tags: ["渓谷", "秘境駅"] },
  { id: 33, type: "在来線", region: "関西", name: "大和川橋梁", desc: "南海本線、夕暮れ時の重厚なトラス鉄橋", lat: 34.5950, lng: 135.4788, tags: ["私鉄", "夕日"] },

  // 中部 (Chubu)
  { id: 34, type: "在来線", region: "中部", name: "鳩原ループ線", desc: "北陸本線、山を登る螺旋状の線路の絶景", lat: 35.6188, lng: 136.0812, tags: ["ループ線", "土木"] },
  { id: 35, type: "在来線", region: "中部", name: "姨捨駅周辺", desc: "篠ノ井線、スイッチバックと善光寺平の絶景", lat: 36.5008, lng: 138.0902, tags: ["スイッチバック", "夜景"] },
  { id: 36, type: "在来線", region: "中部", name: "第一橋梁", desc: "大井川鐵道、雄大な蒸気と共に川を渡るSL撮影地", lat: 34.9812, lng: 138.0772, tags: ["蒸気機関車", "鉄橋"] },

  // 九州 (Kyushu)
  { id: 37, type: "在来線", region: "九州", name: "テンハル", desc: "鹿児島本線 天拝山〜原田区間、九州特急のメッカ", lat: 33.4560, lng: 130.5404, tags: ["九州", "カーブ"] },
  { id: 38, type: "在来線", region: "九州", name: "多々良川橋梁", desc: "福岡市内の川を渡る長編成の貨物列車ポイント", lat: 33.6335, lng: 130.4285, tags: ["鉄橋", "貨物"] },
  { id: 39, type: "在来線", region: "九州", name: "千綿駅", desc: "大村線、ホームの目の前に大村湾が広がる絶景", lat: 33.0336, lng: 129.9366, tags: ["海沿い", "レトロ駅舎"] },
  { id: 40, type: "在来線", region: "九州", name: "立野スイッチバック", desc: "豊肥本線、阿蘇のカルデラを登る三段式スイッチバック", lat: 32.8761, lng: 130.9822, tags: ["スイッチバック", "阿蘇"] }
];

// 노선별 다음 열차 정보 (시뮬레이션 데이터)
const getNextTrains = (lineName) => {
  const trainData = {
    "宇都宮線": [
      { time: "14:35", destination: "黒磯", type: "快速", cars: "10両" },
      { time: "14:47", destination: "宇都宮", type: "普通", cars: "8両" }
    ],
    "総武快速線": [
      { time: "14:32", destination: "成田エクスプレス", type: "特急", cars: "10両" },
      { time: "14:44", destination: "銚子", type: "快速", cars: "10両" }
    ],
    "山手線": [
      { time: "14:31", destination: "新宿", type: "普通", cars: "10両" },
      { time: "14:39", destination: "東京", type: "普通", cars: "10両" }
    ],
    "JR京都線": [
      { time: "14:28", destination: "大阪", type: "快速", cars: "8両" },
      { time: "14:41", destination: "京都", type: "普通", cars: "8両" }
    ],
    "JR神戸線": [
      { time: "14:30", destination: "神戸", type: "特急", cars: "9両" },
      { time: "14:43", destination: "尼崎", type: "快速", cars: "8両" }
    ],
    "鹿児島本線": [
      { time: "14:25", destination: "熊本", type: "特急", cars: "9両" },
      { time: "14:38", destination: "福岡", type: "快速", cars: "9両" }
    ],
    "北陸本線": [
      { time: "14:29", destination: "金沢", type: "特急", cars: "8両" },
      { time: "14:42", destination: "福井", type: "普通", cars: "7両" }
    ],
    "東海道本線": [
      { time: "14:33", destination: "静岡", type: "快速", cars: "10両" },
      { time: "14:46", destination: "横浜", type: "普通", cars: "10両" }
    ],
    "大井川鐵道": [
      { time: "14:30", destination: "千頭", type: "普通", cars: "5両" },
      { time: "15:15", destination: "新金谷", type: "普通", cars: "5両" }
    ]
  };
  
  return trainData[lineName] || [
    { time: "--:--", destination: "情報なし", type: "-", cars: "-" },
    { time: "--:--", destination: "情報なし", type: "-", cars: "-" }
  ];
};

function App() {
  const [mapCenter, setMapCenter] = useState({ lat: 37.5656, lng: 126.9769 });
  const [selectedFilter, setSelectedFilter] = useState('すべて');
  const [expandedSpotId, setExpandedSpotId] = useState(null);

  const handleMapLinkClick = (lat, lng) => {
    setMapCenter({ lat, lng });
  };

  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
  };

  const handleSpotClick = (spotId) => {
    setExpandedSpotId(expandedSpotId === spotId ? null : spotId);
  };

  const handleTwitterSearch = (spotName) => {
    const query = encodeURIComponent(spotName);
    window.open(`https://twitter.com/search?q=${query}+鉄道+&f=media`, '_blank');
  };

  const filterMap = {
    'カーブ': 'カーブ',
    '鉄橋': '鉄橋',
    '海': '海',
    'SL/蒸気': '蒸気機関車'
  };

  const filteredSpots = selectedFilter === 'すべて' 
    ? railwaySpots 
    : railwaySpots.filter(spot => spot.tags.includes(filterMap[selectedFilter] || selectedFilter));

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-group">
          <span className="brand-badge">RailSpot JP</span>
          <div className="brand-info">
            <strong>日本の鉄道写真スポット</strong>
            <span>マップベースの推奨ポートフォリオアプリ</span>
          </div>
        </div>

        <div className="search-bar">
          <input type="text" placeholder="駅名またはスポット検索" />
          <button type="button">検索</button>
        </div>
      </header>

      <main className="app-main">
        <aside className="sidebar-panel">
          <div className="panel-card panel-summary">
            <div className="panel-label">おすすめスポット</div>
            <h2>日本の「オタチダイ」10選</h2>
            <p>地元の鉄道写真家が選んだ最高の撮影地を確認してください。</p>
          </div>

          <div className="panel-card panel-filters">
            <div className="panel-label">フィルター</div>
            <div className="chip-list">
              <button type="button" className={`chip ${selectedFilter === 'すべて' ? 'active' : ''}`} onClick={() => handleFilterClick('すべて')}>すべて</button>
              <button type="button" className={`chip ${selectedFilter === 'カーブ' ? 'active' : ''}`} onClick={() => handleFilterClick('カーブ')}>カーブ</button>
              <button type="button" className={`chip ${selectedFilter === '鉄橋' ? 'active' : ''}`} onClick={() => handleFilterClick('鉄橋')}>鉄橋</button>
              <button type="button" className={`chip ${selectedFilter === '海' ? 'active' : ''}`} onClick={() => handleFilterClick('海')}>海</button>
              <button type="button" className={`chip ${selectedFilter === 'SL/蒸気' ? 'active' : ''}`} onClick={() => handleFilterClick('SL/蒸気')}>SL/蒸気</button>
            </div>
          </div>

          <div className="panel-card panel-spots">
            {filteredSpots.map((spot) => (
              <div key={spot.id} className={`spot-item ${expandedSpotId === spot.id ? 'expanded' : ''}`}>
                <div className="spot-header" onClick={() => handleSpotClick(spot.id)}>
                  <div className="spot-header-content">
                    <h3>{spot.name}</h3>
                    {spot.line && <span className="tag line-tag" style={{ backgroundColor: spot.lineColor, color: '#fff', borderColor: spot.lineColor }}>{spot.line}</span>}
                  </div>
                  <div className="expand-icon">{expandedSpotId === spot.id ? '▼' : '▶'}</div>
                </div>
                
                {expandedSpotId === spot.id && (
                  <div className="spot-details">
                    {spot.section && <div className="section-info"><strong>区間:</strong> <span className="tag section-tag">{spot.section}</span></div>}
                    <p className="spot-desc">{spot.desc}</p>
                    <div className="spot-actions">
                      <button 
                        type="button"
                        onClick={() => handleMapLinkClick(spot.lat, spot.lng)}
                        className="map-link google"
                      >
                        Google Maps
                      </button>
                      {spot.section && (
                        <button 
                          type="button"
                          onClick={() => handleTwitterSearch(spot.name)}
                          className="map-link twitter"
                        >
                          Twitterで検索
                        </button>
                      )}
                      
                    </div>
                    <div className="spot-tags">
                      {spot.tags.map(tag => <span key={tag} className="mini-tag">#{tag}</span>)}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        <section className="map-panel">
          <div className="map-toolbar">
            <div className="toolbar-label">位置確認</div>
            <div className="toolbar-actions">
              <button type="button">全体表示</button>
              <button type="button">現在位置</button>
            </div>
          </div>
          <div className="map-card">
            <GoogleMap spots={filteredSpots} center={mapCenter} />
            
            {expandedSpotId && (
              <div className="train-info-panel">
                {(() => {
                  const selectedSpot = railwaySpots.find(spot => spot.id === expandedSpotId);
                  const trains = getNextTrains(selectedSpot.line);
                  return (
                    <div>
                      <div className="train-info-header">
                        <h4>{selectedSpot.line}</h4>
                        <p className="next-trains-label">次の列車</p>
                      </div>
                      <div className="trains-list">
                        {trains.slice(0, 2).map((train, idx) => (
                          <div key={idx} className="train-item">
                            <div className="train-time">{train.time}</div>
                            <div className="train-details">
                              <div className="train-destination">{train.destination}</div>
                              <div className="train-meta">{train.type} • {train.cars}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;