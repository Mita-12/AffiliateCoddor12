// import React, { useState } from 'react';
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const ListDomain = () => {
//   const [domainName, setDomainName] = useState('');
//   const [reserveRange, setReserveRange] = useState('');
//   const [traffic, setTraffic] = useState('');
//   const [timeLeft, setTimeLeft] = useState('');
//   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!domainName) return alert("Domain name is required");

// //     try {
// //       const res = await axios.post('http://localhost:3000/api/domains', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({
// //           domain_name: domainName,
// //           reserve_range: reserveRange,
// //           traffic,
// //           time_left: timeLeft,
// //         })
// //       });

// //       const result = await res.json();
// //       if (result.success) {
// //         alert("Domain listed successfully!");
// //         navigate("/domaindashboard?section=domain-auction");
// //       } else {
// //         alert("Failed to list domain");
// //       }
// //     } catch (err) {
// //       console.error("Error listing domain:", err);
// //     }
// //   };

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   if (!domainName) return alert("Domain name is required");

//   try {
//     const res = await axios.post('http://localhost:3000/api/domains/createDomain', {
//       domain_name: domainName,
//       reserve_range: reserveRange,
//       traffic,
//       time_left: timeLeft,
//     });

//     if (res.data.success) {
//       alert("Domain listed successfully!");
//       navigate("/domaindashboard?section=domain-auction");
//     } else {
//       alert("Failed to list domain");
//     }
//   } catch (err) {
//     console.error("Error listing domain:", err);
//     alert("Server error while listing domain");
//   }
// };

//   return (
//     <div className="p-8 max-w-xl mx-auto">
//       <h2 className="text-2xl font-bold mb-6">List a Domain for Auction</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700">Domain Name</label>
//           <Input value={domainName} onChange={(e) => setDomainName(e.target.value)} placeholder="e.g. mydomain.com" />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700">Reserve Range</label>
//           <Input value={reserveRange} onChange={(e) => setReserveRange(e.target.value)} placeholder="e.g. 1000 - 2000 USD" />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700">Traffic</label>
//           <Input value={traffic} onChange={(e) => setTraffic(e.target.value)} placeholder="e.g. 120" />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700">Time Left</label>
//           <Input value={timeLeft} onChange={(e) => setTimeLeft(e.target.value)} placeholder="e.g. 7d or 48h" />
//         </div>

//          <div>
//           <label className="block text-sm font-medium text-gray-700">IP ADDRESS </label>
//           <Input value={domainName} onChange={(e) => setDomainName(e.target.value)} placeholder="e.g. mydomain.com" />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700">A Record</label>
//           <Input value={reserveRange} onChange={(e) => setReserveRange(e.target.value)} placeholder="e.g. 1000 - 2000 USD" />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700">C nameRecord </label>
//           <Input value={traffic} onChange={(e) => setTraffic(e.target.value)} placeholder="e.g. 120" />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700">ExpiryDate</label>
//           <Input value={timeLeft} onChange={(e) => setTimeLeft(e.target.value)} placeholder="e.g. 7d or 48h" />
//         </div>
//          <div>
//           <label className="block text-sm font-medium text-gray-700">Name Server</label>
//           <Input value={timeLeft} onChange={(e) => setTimeLeft(e.target.value)} placeholder="e.g. 7d or 48h" />

//                     <Input value={timeLeft} onChange={(e) => setTimeLeft(e.target.value)} placeholder="e.g. 7d or 48h" />

//           <Input value={timeLeft} onChange={(e) => setTimeLeft(e.target.value)} placeholder="e.g. 7d or 48h" />

//           <Input value={timeLeft} onChange={(e) => setTimeLeft(e.target.value)} placeholder="e.g. 7d or 48h" />

//         </div>
//         <Button type="submit" className="mt-4">Submit Domain</Button>
//       </form>
//     </div>
//   );
// };

// export default ListDomain;



import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ListDomain = () => {
  const [domainName, setDomainName] = useState('');
  const [reserveRange, setReserveRange] = useState('');
  const [traffic, setTraffic] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [aRecord, setARecord] = useState('');
  const [cnameRecord, setCnameRecord] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [nameServers, setNameServers] = useState(['', '', '', '']);
  const navigate = useNavigate();

  const handleNameServerChange = (index, value) => {
    const newNameServers = [...nameServers];
    newNameServers[index] = value;
    setNameServers(newNameServers);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!domainName) return alert("Domain name is required");

    try {
      const res = await axios.post('http://localhost:3000/api/domains/createDomain', {
        domain_name: domainName,
        reserve_range: reserveRange,
        traffic,
        time_left: timeLeft,
        ip_address: ipAddress,
        a_record: aRecord,
        cname_record: cnameRecord,
        expiry_date: expiryDate,
        name_servers: nameServers.filter(ns => ns !== '')
      });

      if (res.data.success) {
        alert("Domain listed successfully!");
        navigate("/domaindashboard?section=domain-auction");
      } else {
        alert("Failed to list domain");
      }
    } catch (err) {
      console.error("Error listing domain:", err);
      alert("Server error while listing domain");
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">List a Domain for Auction</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Domain Information Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Domain Name*</label>
              <Input 
                value={domainName} 
                onChange={(e) => setDomainName(e.target.value)} 
                placeholder="e.g. mydomain.com" 
                className="focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reserve Range</label>
              <Input 
                value={reserveRange} 
                onChange={(e) => setReserveRange(e.target.value)} 
                placeholder="e.g. 10" 
                className="focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Traffic</label>
              <Input 
                value={traffic} 
                onChange={(e) => setTraffic(e.target.value)} 
                placeholder="e.g. 120 visitors" 
                type="number"
                className="focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Auction Duration</label>
              <Input 
                value={timeLeft} 
                onChange={(e) => setTimeLeft(e.target.value)} 
                placeholder="e.g. 7 days or 48 hours" 
                className="focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* DNS Information Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email registered  with Domain</label>
              <Input 
                value={ipAddress} 
                onChange={(e) => setIpAddress(e.target.value)} 
                placeholder="e.g. 192.168.1.1" 
                className="focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">A Record</label>
              <Input 
                value={aRecord} 
                onChange={(e) => setARecord(e.target.value)} 
                placeholder="e.g. 203.0.113.45" 
                className="focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CNAME Record</label>
              <Input 
                value={cnameRecord} 
                onChange={(e) => setCnameRecord(e.target.value)} 
                placeholder="e.g. www.example.com" 
                className="focus:ring-2 focus:ring-indigo-500"
              />
            </div> */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
              <Input 
                value={expiryDate} 
                onChange={(e) => setExpiryDate(e.target.value)} 
                placeholder="e.g. 2025-12-31" 
                type="date"
                className="focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Name Servers Section */}
        {/* <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">Name Servers</label>
          {nameServers.map((ns, index) => (
            <Input
              key={index}
              value={ns}
              onChange={(e) => handleNameServerChange(index, e.target.value)}
              placeholder={`Name Server ${index + 1} (e.g. ns1.example.com)`}
              className="focus:ring-2 focus:ring-indigo-500 mb-2"
            />
          ))}
        </div> */}

        <div className="flex justify-center pt-4">
          <Button 
            type="submit" 
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md shadow-sm transition-colors duration-200 transform hover:scale-105"
          >
            Submit Domain
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ListDomain;
