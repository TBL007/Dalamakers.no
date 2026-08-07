"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

interface ContactMapProps {
  className?: string;
}

export default function ContactMap({ className }: ContactMapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mapElement = mapRef.current;
    if (!mapElement) return;

    let mapInstance: any = null;
    let isMounted = true;

    const initializeMap = async () => {
      const L = (await import("leaflet")).default;

      // Stop if component unmounted while dynamic import was pending
      // or if container is already initialized by Leaflet
      if (!isMounted || (mapElement as any)._leaflet_id) {
        return;
      }

      mapInstance = L.map(mapElement).setView(
        [60.88207196105784, 10.939036292154745],
        17,
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapInstance);

      const markerIcon = L.icon({
        iconUrl: "/images/icon.webp",
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -32],
      });

      const marker = L.marker([60.88207196105784, 10.939036292154745], {
        icon: markerIcon,
      }).addTo(mapInstance);

      marker
        .bindPopup("<b>DalaMakers</b><br>Nygata 12, 2380 Brumunddal.")
        .openPopup();

      setTimeout(() => mapInstance?.invalidateSize(), 0);
    };

    initializeMap();

    return () => {
      isMounted = false;
      if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
      }
    };
  }, []);

  return <div ref={mapRef} id="contact-map" className={className} />;
}
