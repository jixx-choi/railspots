import { useEffect, useRef, useState } from 'react';

const SCRIPT_ID = 'google-map-sdk';

const loadGoogleMapScript = (apiKey) => {
  return new Promise((resolve, reject) => {
    if (document.getElementById(SCRIPT_ID)) {
      if (window.google && window.google.maps) {
        resolve();
      } else {
        // Wait for it to load
        const checkGoogle = () => {
          if (window.google && window.google.maps) {
            resolve();
          } else {
            setTimeout(checkGoogle, 100);
          }
        };
        checkGoogle();
      }
      return;
    }

    const callbackName = 'googleMapsCallback';
    window[callbackName] = () => {
      resolve();
    };

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=${callbackName}`;
    script.onload = () => {
      // Fallback in case callback doesn't fire
      if (window.google && window.google.maps) {
        resolve();
      }
    };
    script.onerror = () => reject(new Error('Google Maps SDKのロードに失敗しました。'));
    document.head.appendChild(script);
  });
};

function GoogleMap({ spots = [], center }) {
  const mapRef = useRef(null);
  const [error, setError] = useState(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
    if (!apiKey) {
      setError('VITE_GOOGLE_MAP_API_KEYが.envに設定されていません。');
      return;
    }

    loadGoogleMapScript(apiKey)
      .then(() => {
        if (!window.google || !mapRef.current) {
          setError('Google Maps SDKが見つかりません。');
          return;
        }

        const map = new window.google.maps.Map(mapRef.current, {
          center: { lat: 37.5656, lng: 126.9769 },
          zoom: 7,
          mapTypeControl: true,
          zoomControl: true,
          scaleControl: true,
          streetViewControl: false,
          fullscreenControl: false,
        });

        mapInstance.current = map;

        // Add markers for spots
        spots.forEach((spot) => {
          const marker = new window.google.maps.Marker({
            position: { lat: spot.lat, lng: spot.lng },
            map: map,
            title: spot.name,
          });

          const infoWindow = new window.google.maps.InfoWindow({
            content: `<div style="padding:8px;"><strong>${spot.name}</strong><br>${spot.desc}</div>`,
          });

          marker.addListener('click', () => {
            infoWindow.open(map, marker);
          });
        });
      })
      .catch((loadError) => {
        setError(loadError.message);
      });
  }, [spots]);

  useEffect(() => {
    if (mapInstance.current && center) {
      mapInstance.current.setCenter(center);
      mapInstance.current.setZoom(12); // Zoom in when centering
    }
  }, [center]);

  return (
    <div className="google-map-container">
      {error ? <div className="map-error">{error}</div> : <div className="google-map" ref={mapRef} />}
    </div>
  );
}

export default GoogleMap;