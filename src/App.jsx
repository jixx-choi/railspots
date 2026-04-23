import NaverMap from './components/NaverMap';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-group">
          <span className="brand-badge">RailSpot</span>
          <div className="brand-info">
            <strong>철도 사진 스팟</strong>
            <span>지도 기반 추천 포트폴리오 앱</span>
          </div>
        </div>

        <div className="search-bar">
          <input type="text" placeholder="역 이름 또는 스팟 검색" />
          <button type="button">검색</button>
        </div>
      </header>

      <main className="app-main">
        <aside className="sidebar-panel">
          <div className="panel-card panel-summary">
            <div className="panel-label">추천 스팟</div>
            <h2>오늘의 철도 포인트</h2>
            <p>인기 있는 철도 사진 촬영지를 한눈에 확인하세요.</p>
          </div>

          <div className="panel-card panel-filters">
            <div className="panel-label">필터</div>
            <div className="chip-list">
              <button type="button" className="chip active">도보 가능</button>
              <button type="button" className="chip">일몰</button>
              <button type="button" className="chip">철교</button>
              <button type="button" className="chip">역 근처</button>
            </div>
          </div>

          <div className="panel-card panel-spots">
            <div className="spot-item">
              <div>
                <h3>청량리역 철교</h3>
                <p>도심 속 철도와 일몰을 함께 담을 수 있는 포인트</p>
              </div>
              <span>2.3km</span>
            </div>
            <div className="spot-item">
              <div>
                <h3>춘천역 플랫폼</h3>
                <p>기차 출발과 도착 장면을 담기 좋은 장소</p>
              </div>
              <span>5.8km</span>
            </div>
            <div className="spot-item">
              <div>
                <h3>광운대역 선로</h3>
                <p>산책로와 철길이 어우러진 조용한 촬영지</p>
              </div>
              <span>8.1km</span>
            </div>
          </div>
        </aside>

        <section className="map-panel">
          <div className="map-toolbar">
            <div className="toolbar-label">지도</div>
            <div className="toolbar-actions">
              <button type="button">전체 보기</button>
              <button type="button">출발지 설정</button>
            </div>
          </div>
          <div className="map-card">
            <NaverMap />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
