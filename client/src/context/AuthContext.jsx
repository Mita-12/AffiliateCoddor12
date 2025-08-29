// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import AuthContext from './AuthContext';

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   const fetchUser = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/auth/me', { withCredentials: true });
//       setUser(res.data.user);
//     } catch {
//       setUser(null);
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user, fetchUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // useAuth hook moved to separate file: useAuth.js
