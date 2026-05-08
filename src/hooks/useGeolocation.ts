import { useState, useEffect } from 'react';

export interface GeolocationState {
  lat: number | null;
  lng: number | null;
  error: string | null;
  loading: boolean;
  permissionStatus: PermissionState | 'initial';
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    lat: null,
    lng: null,
    error: null,
    loading: false,
    permissionStatus: 'initial'
  });

  const fetchLocation = (onSuccess?: (coords: { lat: number, lng: number }) => void) => {
    if (!navigator.geolocation) {
      setState(prev => ({ ...prev, error: "Geolocation is not supported", loading: false }));
      return;
    }

    setState(prev => ({ ...prev, loading: true }));
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setState({
          ...coords,
          error: null,
          loading: false,
          permissionStatus: 'granted'
        });
        if (onSuccess) onSuccess(coords);
      },
      (error) => {
        let errorMsg = "Permission denied";
        if (error.code === error.TIMEOUT) errorMsg = "Request timed out";
        if (error.code === error.POSITION_UNAVAILABLE) errorMsg = "Location unavailable";
        
        setState({
          lat: null,
          lng: null,
          error: errorMsg,
          loading: false,
          permissionStatus: 'denied'
        });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        setState(prev => ({ ...prev, permissionStatus: result.state }));
      });
    }
  }, []);

  return { ...state, request: fetchLocation };
}
