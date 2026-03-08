import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import locationIcon from "../public/images/icon-location.svg";

import IPField from "./controls/IPField";
import IPDetails from "./IPDetails";

import { useEffect, useState } from "react";

function App() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [domainData, setDomainData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const fectchIPDetails = async (urlSuffix = "") => {
    setErrorMessage("");

    try {
      const res = await fetch(
        `https://geo.ipify.org/api/v2/country,city?apiKey=${import.meta.env.VITE_IPIFY_API_KEY}${urlSuffix}`,
      );

      const data = await res.json();

      if (!res.ok) {
        const errorMsg = data.messages;
        throw new Error(errorMsg);
      }
      setDomainData(data);

      // clear any error messages
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(
        error.message || "Could not resolve IP or Domain. Please try again.",
      );
    }
  };

  useEffect(() => {
    fectchIPDetails();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1440);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // This helper component handles moving the map when coordinates change
  function ChangeView({ center }) {
    const map = useMap();
    map.setView(center, 13);
    return null;
  }

  function MapView({ data }) {
    // If we don't have data yet, show a loading message or empty div
    if (!data) return <div className="h-full bg-gray-200 animate-pulse"></div>;

    const position = [data.location.lat, data.location.lng];

    const customIcon = L.divIcon({
      html: `<img src="${locationIcon}" style="width: 46px; height: 56px;" />`,
      iconSize: [46, 56],
      iconAnchor: [13],
      className: "", // Remove default styling
    });

    return (
      <MapContainer
        center={position}
        zoom={16}
        minZoom={13}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={customIcon} />
        {/* This invisible component listens for 'position' changes and moves the camera */}
        <ChangeView center={position} />
      </MapContainer>
    );
  }

  const bgClass = isDesktop
    ? "bg-[url('/images/pattern-bg-desktop.png')]"
    : "bg-[url('/images/pattern-bg-mobile.png')]";

  return (
    <>
      <div className="h-dvh text-center font-[Rubik] font-medium relative flex flex-col">
        <div className={`${bgClass} bg-cover bg-no-repeat pt-5 pb-40 h-[35%]`}>
          <p className="text-white font-medium">IP Address Tracker</p>
          <IPField
            onSearch={(domain) => fectchIPDetails(`&domain=${domain}`)}
            error={errorMessage}
          ></IPField>
          <IPDetails details={domainData}></IPDetails>
        </div>
        <div className="grow z-0">
          <MapView data={domainData} />
        </div>
      </div>
    </>
  );
}

export default App;
