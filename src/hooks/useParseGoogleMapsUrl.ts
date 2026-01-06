import { useState } from "react";

export interface LocationResult {
  lat?: string;
  lng?: string;
  address?: string;
}

/**
 * Parse lat/lng/address từ Google Maps full URL
 */
function parseGoogleMapsUrl(url: string): LocationResult {
  let lat: string | undefined;
  let lng: string | undefined;
  let address: string | undefined;

  // Case 1: @lat,lng
  const atMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (atMatch) {
    lat = atMatch[1];
    lng = atMatch[2];
  }

  // Case 2: !3dLAT!4dLNG
  const dMatch = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (dMatch) {
    lat = lat ?? dMatch[1];
    lng = lng ?? dMatch[2];
  }

  // Lấy address trong /place/.../
  const addrMatch = url.match(/\/maps\/place\/([^/]+)/);
  if (addrMatch) {
    address = decodeURIComponent(addrMatch[1].replace(/\+/g, " "));
  }

  return { lat, lng, address };
}

/**
 * Hook: parse short/full Google Maps URL
 */
export function useParseGoogleMapsUrl() {
  const [loading, setLoading] = useState<boolean>(false);

  async function parseUrl(inputUrl: string): Promise<LocationResult> {
    setLoading(true);
    try {
      let finalUrl = inputUrl;

      // Nếu là link rút gọn → follow redirect bằng fetch
      if (inputUrl.includes("maps.app.goo.gl")) {
        const res = await fetch(inputUrl, { redirect: "follow" });
        finalUrl = res.url;
      }

      return parseGoogleMapsUrl(finalUrl);
    } catch (err) {
      console.error("Parse error:", err);
      return {};
    } finally {
      setLoading(false);
    }
  }

  return { parseUrl, loading };
}


// cach dùng
// import { useState } from "react";
// import { useParseGoogleMapsUrl, LocationResult } from "./useParseGoogleMapsUrl";

// export default function Demo() {
//   const [url, setUrl] = useState<string>("");
//   const [result, setResult] = useState<LocationResult | null>(null);
//   const { parseUrl, loading } = useParseGoogleMapsUrl();

//   async function handleCheck() {
//     const data = await parseUrl(url);
//     setResult(data);
//   }

//   return (
//     <div className="p-4 space-y-4">
//       <input
//         type="text"
//         value={url}
//         onChange={(e) => setUrl(e.target.value)}
//         placeholder="Nhập link Google Maps..."
//         className="border rounded p-2 w-full"
//       />
//       <button
//         onClick={handleCheck}
//         disabled={loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         {loading ? "Đang xử lý..." : "Lấy tọa độ & địa chỉ"}
//       </button>

//       {result && (
//         <pre className="bg-gray-100 p-2 rounded">
//           {JSON.stringify(result, null, 2)}
//         </pre>
//       )}
//     </div>
//   );
// }
