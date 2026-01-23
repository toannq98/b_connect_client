// import { useState, useEffect, useCallback } from "react";

// interface UseProfileResult {
//   profile: any | null;
//   loading: boolean;
//   error: string | null;
//   refetch: () => void;
// }

// export const useProfile = (): UseProfileResult => {
//   const [profile, setProfile] = useState<any | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   const fetchProfile = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       // const { data } = await authService.getMe();
//       // console.log("data", data);

//       setProfile(data.data);
//     } catch (err: any) {
//       setError(
//         err?.response?.data?.message || err.message || "Something went wrong"
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   return {
//     profile,
//     loading,
//     error,
//     refetch: fetchProfile,
//   };
// };
