// import React, { useState } from 'react';
// import { MdStar } from 'react-icons/md';

// const DownloadItem = ({ title, license, support, rating, purchaseDate, version }) => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const handleDownloadClick = () => {
//     setIsDropdownOpen(!isDropdownOpen);
//   };

//   return (
//     <div className="mb-4">
//       <div className="flex justify-between items-center border border-gray-200 p-4 rounded">
//         <div className="flex-grow">
//           <h3 className="text-lg font-bold mb-1">{title}</h3>
//           <p className="text-sm text-gray-500 mb-1">{license}</p>
//           <p className="text-sm text-gray-500 mb-1">{support}</p>
//           <div className="text-amber-500 text-base">{rating}</div>
//         </div>
//         <div className="flex gap-2">
//           <div className="relative">
//             <button 
//               className="bg-[#087096] text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none"
//               onClick={handleDownloadClick}
//             >
//               Download ▼
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute right-0 mt-1 bg-white shadow-lg rounded z-10 whitespace-nowrap min-w-[280px]">
//                 <a href="#" className="block px-4 py-3 hover:bg-gray-100 text-left w-full">All files & documentation</a>
//                 <a href="#" className="block px-4 py-3 hover:bg-gray-100 text-left w-full">License certificate & purchase code (PDF)</a>
//                 <a href="#" className="block px-4 py-3 hover:bg-gray-100 text-left w-full">License certificate & purchase code (text)</a>
//               </div>
//             )}
//           </div>
//           <button className="bg-gray-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none flex items-center gap-1">
//             Rating <MdStar className="text-yellow-400" />
//           </button>
//         </div>
//       </div>
//       <div className="flex justify-end mt-1">
//         <div className="text-sm text-gray-500 flex gap-4">
//           <p>Purchased: {purchaseDate}</p>
//           <p>Version: {version}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const Download = () => {
//   return (
//     <div className="max-w-4xl mx-auto p-5">
//       <h1 className="text-2xl font-bold mb-5">Downloads</h1>
      
//       <div className="flex gap-2 mb-5">
//         <input
//           type="text"
//           placeholder="Search your downloads"
//           className="flex-grow px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
//         />
//         <button className="bg-emerald-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none">
//           Search
//         </button>
//       </div>
      
//       <DownloadItem
//         title="AtoZ SEO Tools - Search Engine Optimization Tools"
//         license="Extended License"
//         support="3 months of support remaining. Extend now."
//         rating="★★★★★"
//         purchaseDate="2023-05-15"
//         version="2.5.1"
//       />
//       <DownloadItem
//         title="Sngine - The Ultimate PHP Social Network Platform"
//         license="Extended License"
//         support="3 months of support remaining. Extend now."
//         rating="★★★★★"
//         purchaseDate="2023-06-20"
//         version="3.2.0"
//       />
//       <DownloadItem
//         title="Ultimate Financial Calculator"
//         license="Extended License"
//         support="3 months of support remaining. Extend now."
//         rating="★★★★★"
//         purchaseDate="2023-04-10"
//         version="1.0.3"
//       />
//     </div>
//   );
// };

// export default Download;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import DownloadItem from './DownloadItem';
// import {useParams }from 'react-router-dom';

// const Download = () => {
//   const [downloads, setDownloads] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredDownloads, setFilteredDownloads] = useState([]);

//   const {id }= useParams() 
//   console.log("userId:", id);
//   const userId = id; // Assuming userId is passed as a prop or obtained from context
  

//   useEffect(() => {
//     const fetchDownloads = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3000/api/downloads/getDownload/${userId}`);
//         console.log(res);
        
//         setDownloads(res.data.downloads);
//         setFilteredDownloads(res.data.downloads);
//       } catch (err) {
//         console.error('Failed to fetch downloads', err);
//       }
//     };

//     fetchDownloads();
//   }, [userId]);

//   const handleSearch = () => {
//     const filtered = downloads.filter(item =>
//       item.title.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFilteredDownloads(filtered);
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-5">
//       <h1 className="text-2xl font-bold mb-5">Downloads</h1>
      
//       <div className="flex gap-2 mb-5">
//         <input
//           type="text"
//           placeholder="Search your downloads"
//           value={searchTerm}
//           onChange={e => setSearchTerm(e.target.value)}
//           className="flex-grow px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
//         />
//         <button
//           onClick={handleSearch}
//           className="bg-emerald-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none"
//         >
//           Search
//         </button>
//       </div>

     
//       {Array.isArray(filteredDownloads) && filteredDownloads.length > 0 ? (
//   filteredDownloads.map(item => (
//     <DownloadItem
//       key={item.id}
//       title={item.title}
//       license={item.license}
//       support={item.support_info}
//       rating={item.rating}
//       purchaseDate={item.purchase_date}
//       version={item.version}
//       downloadUrl={item.download_url}
//       pdfUrl={item.pdf_url}
//       textUrl={item.text_url}
//     />
//   ))
// ) : (
//   <p className="text-gray-500">No downloads found.</p>
// )}

//     </div>
//   );
// };

// export default Download;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useParams } from 'react-router-dom';
// import {
//   Container,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Typography,
//   CircularProgress,
//   Alert,
//   Rating,
//   Button
// } from '@mui/material';

// const DownloadsPage = () => {
//   const { userId } = useParams();
//   const [downloads, setDownloads] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchDownloads = async () => {
//       try {
//         const response = await axios.get(`/api/downloads/${userId}`);
//         if (response.data.success) {
//           setDownloads(response.data.downloads);
//         } else {
//           setError('Failed to fetch downloads');
//         }
//       } catch (err) {
//         setError(err.response?.data?.error || 'Failed to fetch downloads');
//         console.error('Error fetching downloads:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDownloads();
//   }, [userId]);

//   const handleDownload = (projectZipFile) => {
//     // Implement download logic
//     window.open(`/downloads/${projectZipFile}`, '_blank');
//   };

//   if (loading) {
//     return (
//       <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
//         <CircularProgress />
//       </Container>
//     );
//   }

//   if (error) {
//     return (
//       <Container maxWidth="lg" sx={{ mt: 4 }}>
//         <Alert severity="error">{error}</Alert>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
//       <Typography variant="h4" component="h1" gutterBottom>
//         My Downloads
//       </Typography>

//       {downloads.length === 0 ? (
//         <Typography variant="body1">You haven't downloaded any products yet.</Typography>
//       ) : (
//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>Product</TableCell>
//                 <TableCell>Purchase Date</TableCell>
//                 <TableCell>License</TableCell>
//                 <TableCell>Rating</TableCell>
//                 <TableCell>Support</TableCell>
//                 <TableCell>Action</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {downloads.map((download) => (
//                 <TableRow key={download.downloadId}>
//                   <TableCell>
//                     <Typography variant="subtitle1">{download.productTitle}</Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {download.productName}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>
//                     {new Date(download.purchase_date).toLocaleDateString()}
//                   </TableCell>
//                   <TableCell>{download.license}</TableCell>
//                   <TableCell>
//                     <Rating
//                       value={download.rating || 0}
//                       precision={0.5}
//                       readOnly
//                     />
//                   </TableCell>
//                   <TableCell>
//                     {download.support_info || 'N/A'}
//                   </TableCell>
//                   <TableCell>
//                     <Button
//                       variant="contained"
//                       color="primary"
//                       onClick={() => handleDownload(download.projectZipFile)}
//                     >
//                       Download
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Container>
//   );
// };

// export default DownloadsPage;


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MdStar } from 'react-icons/md';
import { useParams } from 'react-router-dom';

const DownloadItem = ({ title,name, license, support, rating, purchaseDate, version, downloadUrl }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleDownloadClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center border border-gray-200 p-4 rounded">
        <div className="flex-grow">

          <h3 className="text-lg font-bold mb-1">{title}</h3>
          <div className="text-sm text-gray-500 mb-1">Project Name: {title}</div>
          <h3 className="text-lg font-bold mb-1">{name}</h3>
          <p className="text-sm text-gray-500 mb-1">{license}</p>
          <p className="text-sm text-gray-500 mb-1">{support}</p>
          <div className="text-amber-500 text-base">{rating}</div>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <button
              className="bg-[#087096] text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none"
              onClick={handleDownloadClick}
            >
              Download ▼
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-1 bg-white shadow-lg rounded z-10 whitespace-nowrap min-w-[280px]">
                <a
                  href={downloadUrl}
                  download
                  className="block px-4 py-3 hover:bg-gray-100 text-left w-full"
                >
                 Download Zip File of the Project 
                </a>
                {/* <a href="#" className="block px-4 py-3 hover:bg-gray-100 text-left w-full">
                  License certificate & purchase code (PDF)
                </a>
                <a href="#" className="block px-4 py-3 hover:bg-gray-100 text-left w-full">
                  License certificate & purchase code (text)
                </a> */}
              </div>
            )}
          </div>
          <button className="bg-gray-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none flex items-center gap-1">
            Rating <MdStar className="text-yellow-400" />
          </button>
        </div>
      </div>
      <div className="flex justify-end mt-1">
        <div className="text-sm text-gray-500 flex gap-4">
          <p>Purchased: {purchaseDate}</p>
          <p>Version: {version}</p>
        </div>
      </div>
    </div>
  );
};

const Download = () => {
  const { id } = useParams();
  const [downloads, setDownloads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtered, setFiltered] = useState([]);

  const userId = id;

  useEffect(() => {
    const fetchDownloads = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/download/${userId}`);
        setDownloads(res.data.downloads || []);
        console.log("Fetched Downloads:", res.data.downloads);
        
        setFiltered(res.data.downloads || []);
      } catch (error) {
        console.error("Failed to fetch downloads", error);
      }
    };

    fetchDownloads();
  }, [userId]);

  const handleSearch = () => {
    const search = downloads.filter(item =>
      item.productTitle.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(search);
  };

  return (
    <div className="max-w-4xl mx-auto p-5">
      <h1 className="text-2xl font-bold mb-5">Downloads</h1>

      <div className="flex gap-2 mb-5">
        <input
          type="text"
          placeholder="Search your downloads"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          onClick={handleSearch}
          className="bg-emerald-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none"
        >
          Search
        </button>
      </div>


      {filtered.length > 0 ? (
        filtered.map((item) => (
          <DownloadItem
            key={item.downloadId}
            title={item.productTitle}
            name={item.productName}
            license={item.license}
            support={item.support_info}
            rating={item.rating}
            purchaseDate={item.purchase_date}
            version="1.0"
            downloadUrl={`http://localhost:3000/uploads/${item.projectZipFile}`}
          />
        ))
      ) : (
        <p className="text-gray-500">No downloads available.</p>
      )}
    </div>
  );
};

export default Download;





// import React, {  useEffect, useState } from 'react';
// import axios from 'axios';
// import { MdStar } from 'react-icons/md';
// import { useParams } from 'react-router-dom';

// const DownloadItem = ({ title, license, support, rating, purchaseDate, version, downloadUrl }) => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const handleDownloadClick = () => {
//     setIsDropdownOpen(!isDropdownOpen);

//   };

//   return (
//     <div className="mb-4">
//       <div className="flex justify-between items-center border border-gray-200 p-4 rounded">
//         <div className="flex-grow">
//           <h3 className="text-lg font-bold mb-1">{title}</h3>
//           <p className="text-sm text-gray-500 mb-1">{license}</p>
//           <p className="text-sm text-gray-500 mb-1">{support}</p>
//           <div className="text-amber-500 text-base">{rating}</div>
//         </div>
//         <div className="flex gap-2">
//           <div className="relative">
//             <button
//               className="bg-[#087096] text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none"
//               onClick={handleDownloadClick}
//             >
//               Download ▼
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute right-0 mt-1 bg-white shadow-lg rounded z-10 whitespace-nowrap min-w-[280px]">
//                 <a href={downloadUrl} className="block px-4 py-3 hover:bg-gray-100 text-left w-full" download>
//                   All files & documentation
//                 </a>
//                 <a href="#" className="block px-4 py-3 hover:bg-gray-100 text-left w-full">
//                   License certificate & purchase code (PDF)
//                 </a>
//                 <a href="#" className="block px-4 py-3 hover:bg-gray-100 text-left w-full">
//                   License certificate & purchase code (text)
//                 </a>
//               </div>
//             )}
//           </div>
//           <button className="bg-gray-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none flex items-center gap-1">
//             Rating <MdStar className="text-yellow-400" />
//           </button>
//         </div>
//       </div>
//       <div className="flex justify-end mt-1">
//         <div className="text-sm text-gray-500 flex gap-4">
//           <p>Purchased: {purchaseDate}</p>
//           <p>Version: {version}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const Download = () => {
//   const {id }= useParams();
//   const [downloads, setDownloads] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filtered, setFiltered] = useState([]);
// console.log(id);
// const userId = id
// console.log("userId:", userId);
//   useEffect(() => {
//     const fetchDownloads = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3000/api/download/${userId}`);
//         setDownloads(res.data.downloads || []);
//         setFiltered(res.data.downloads || []);
//       } catch (error) {
//         console.error("Failed to fetch downloads", error);
//       }
//     };

//     fetchDownloads();
//   }, [userId]);

//   const handleSearch = () => {
//     const search = downloads.filter(item =>
//       item.productTitle.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFiltered(search);
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-5">
//       <h1 className="text-2xl font-bold mb-5">Downloads</h1>

//       <div className="flex gap-2 mb-5">
//         <input
//           type="text"
//           placeholder="Search your downloads"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="flex-grow px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
//         />
//         <button
//           onClick={handleSearch}
//           className="bg-emerald-500 text-white px-4 py-2 rounded hover:opacity-90 focus:outline-none"
//         >
//           Search
//         </button>
//       </div>

//       {filtered.length > 0 ? (
//         filtered.map((item) => (
//           <DownloadItem
//             key={item.downloadId}
//             title={item.productTitle}
//             license={item.license}
//             support={item.support_info}
//             rating={item.rating}
//             purchaseDate={item.purchase_date}
//             version="1.0"
//             downloadUrl={`http://localhost:3000/uploads/${item.projectZipFile}`}
//           />
//         ))
//       ) : (
//         <p className="text-gray-500">No downloads available.</p>
//       )}
//     </div>
//   );
// };

// export default Download;
