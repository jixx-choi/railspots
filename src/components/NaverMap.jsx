import { useEffect, useRef, useState } from 'react';

const SCRIPT_ID = 'naver-map-sdk';

const loadNaverMapScript = (clientId) => {
  return new Promise((resolve, reject) => {
    if (document.getElementById(SCRIPT_ID)) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${clientId}`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('네이버 지도 SDK 로드에 실패했습니다.'));
    document.head.appendChild(script);
  });
};

function NaverMap() {
  const mapRef = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const clientId = import.meta.env.VITE_NAVER_MAP_CLIENT_ID;
    if (!clientId) {
      setError('VITE_NAVER_MAP_CLIENT_ID가 .env에 설정되어 있지 않습니다.');
      return;
    }

    loadNaverMapScript(clientId)
      .then(() => {
        if (!window.naver || !mapRef.current) {
          setError('네이버 지도 SDK를 찾을 수 없습니다.');
          return;
        }

        new window.naver.maps.Map(mapRef.current, {
          center: new window.naver.maps.LatLng(37.5656, 126.9769),
          zoom: 12,
          mapTypeControl: true,
          zoomControl: true,
        });
      })
      .catch((loadError) => {
        setError(loadError.message);
      });
  }, []);

  return (
    <div className="naver-map-container">
      {error ? <div className="map-error">{error}</div> : <div className="naver-map" ref={mapRef} />}
    </div>
  );
}

export default NaverMap;
