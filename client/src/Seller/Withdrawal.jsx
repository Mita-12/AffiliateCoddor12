// // import React, { useState, useEffect } from 'react';
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
// // import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// // import { IndianRupee } from 'lucide-react';
// // import Navbar from '../pages/Navbar';
// // import Footer from '../pages/Footer';

// // const WithdrawalPage = () => {
// //   const [amount, setAmount] = useState('');
// //   const [savedAccounts, setSavedAccounts] = useState([]);
  
// //   // Bank account form state
// //   const [bankForm, setBankForm] = useState({
// //     accountHolder: '',
// //     accountNumber: '',
// //     bankName: '',
// //     ifsc: '',
// //     accountType: 'savings'
// //   });
  
// //   // UPI form state
// //   const [upiForm, setUpiForm] = useState({
// //     upiId: '',
// //     upiApp: 'any'
// //   });

// //   // Load demo accounts on first render
// //   useEffect(() => {
// //     const demoAccounts = [
// //       {
// //         type: 'bank',
// //         id: 'bank-demo1',
// //         accountHolder: 'John Doe',
// //         accountNumber: '••••5678',
// //         fullAccountNumber: '12345678',
// //         bankName: 'State Bank of India',
// //         ifsc: 'SBIN0001234',
// //         accountType: 'savings',
// //         selected: false
// //       },
// //       {
// //         type: 'upi',
// //         id: 'upi-demo1',
// //         upiId: 'jo••••@ybl',
// //         fullUpiId: 'john@ybl',
// //         upiApp: 'gpay',
// //         selected: false
// //       }
// //     ];
// //     setSavedAccounts(demoAccounts);
// //   }, []);

// //   // Helper functions
// //   const maskAccountNumber = (number) => '••••' + number.slice(-4);
// //   const maskUpiId = (upiId) => {
// //     const parts = upiId.split('@');
// //     return parts.length === 2 ? parts[0].slice(0, 2) + '••••@' + parts[1] : upiId;
// //   };

// //   // Form handlers
// //   const handleBankInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setBankForm(prev => ({ ...prev, [name]: value }));
// //   };

// //   const handleUpiInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setUpiForm(prev => ({ ...prev, [name]: value }));
// //   };

// //   // Account management functions
// //   const addBankAccount = () => {
// //     const { accountHolder, accountNumber, bankName, ifsc, accountType } = bankForm;
    
// //     if (!accountHolder || !accountNumber || !bankName || !ifsc) {
// //       alert('Please fill all bank account details');
// //       return;
// //     }
    
// //     const newAccount = {
// //       type: 'bank',
// //       id: 'bank-' + Date.now(),
// //       accountHolder,
// //       accountNumber: maskAccountNumber(accountNumber),
// //       fullAccountNumber: accountNumber,
// //       bankName,
// //       ifsc,
// //       accountType,
// //       selected: false
// //     };
    
// //     setSavedAccounts(prev => [...prev, newAccount]);
// //     setBankForm({
// //       accountHolder: '',
// //       accountNumber: '',
// //       bankName: '',
// //       ifsc: '',
// //       accountType: 'savings'
// //     });
// //   };

// //   const addUpiId = () => {
// //     const { upiId, upiApp } = upiForm;
    
// //     if (!upiId) {
// //       alert('Please enter your UPI ID');
// //       return;
// //     }
    
// //     if (!upiId.includes('@')) {
// //       alert('Please enter a valid UPI ID (e.g., yourname@upi)');
// //       return;
// //     }
    
// //     const newAccount = {
// //       type: 'upi',
// //       id: 'upi-' + Date.now(),
// //       upiId: maskUpiId(upiId),
// //       fullUpiId: upiId,
// //       upiApp,
// //       selected: false
// //     };
    
// //     setSavedAccounts(prev => [...prev, newAccount]);
// //     setUpiForm({
// //       upiId: '',
// //       upiApp: 'any'
// //     });
// //   };

// //   const selectAccount = (accountId) => {
// //     setSavedAccounts(prev => 
// //       prev.map(account => ({
// //         ...account,
// //         selected: account.id === accountId
// //       }))
// //     );
// //   };

// //   const deleteAccount = (accountId) => {
// //     if (window.confirm('Are you sure you want to delete this account?')) {
// //       setSavedAccounts(prev => prev.filter(account => account.id !== accountId));
// //     }
// //   };

// //   const editAccount = (accountId) => {
// //     const account = savedAccounts.find(acc => acc.id === accountId);
// //     if (!account) return;
    
// //     if (window.confirm(`Edit ${account.type === 'bank' ? 'bank account' : 'UPI ID'}?`)) {
// //       if (account.type === 'bank') {
// //         setBankForm({
// //           accountHolder: account.accountHolder,
// //           accountNumber: account.fullAccountNumber,
// //           bankName: account.bankName,
// //           ifsc: account.ifsc,
// //           accountType: account.accountType
// //         });
// //       } else {
// //         setUpiForm({
// //           upiId: account.fullUpiId,
// //           upiApp: account.upiApp
// //         });
// //       }
      
// //       // Remove the old account
// //       setSavedAccounts(prev => prev.filter(acc => acc.id !== accountId));
// //     }
// //   };

// //   const initiateWithdrawal = () => {
// //     const withdrawalAmount = parseFloat(amount);
    
// //     if (!withdrawalAmount || withdrawalAmount <= 0) {
// //       alert('Please enter a valid amount');
// //       return;
// //     }
    
// //     const selectedAccount = savedAccounts.find(account => account.selected);
    
// //     if (!selectedAccount) {
// //       alert('Please select an account for withdrawal');
// //       return;
// //     }
    
// //     let accountInfo;
// //     if (selectedAccount.type === 'bank') {
// //       accountInfo = `${selectedAccount.bankName} account ending with ${selectedAccount.accountNumber.slice(-4)}`;
// //     } else {
// //       accountInfo = `UPI ID ${selectedAccount.upiId}`;
// //     }
    
// //     alert(`Withdrawal request for ₹${withdrawalAmount.toFixed(2)} to ${accountInfo} has been submitted.`);
    
// //     // Reset form
// //     setAmount('');
// //     setSavedAccounts(prev => 
// //       prev.map(account => ({ ...account, selected: false }))
// //     );
// //   };

// //   return (
// //     <>
// //     <Navbar  />
// //     <div className="max-w-3xl mt-[78px] mx-auto p-6">
// //       <h1 className="text-2xl text-center font-bold mb-6">Withdraw Funds</h1>
      
// //       <div className="mb-8">
// //         <Label htmlFor="amount" className="block mb-2">Amount to Withdraw</Label>
// //         <div className="flex items-center">
// //           <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-sm">
// //             <IndianRupee className="h-9 w-4 text-bold text-blue-950" />
// //           </span>
// //           <Input
// //             type="number"
// //             id="amount"
// //             placeholder="Enter amount"
// //             min="1"
// //             value={amount}
// //             onChange={(e) => setAmount(e.target.value)}
// //             className="rounded-l-none"
// //           />
// //         </div>
// //       </div>
      
// //       <Tabs defaultValue="bank" className="mb-8">
// //         <TabsList className="grid w-full grid-cols-2">
// //           <TabsTrigger  className="bg-emerald-500 cursor-pointer hover:scale-105 text-white" value="bank">Bank Account</TabsTrigger>
// //           <TabsTrigger  className="bg-emerald-500 cursor-pointer hover:scale-105 text-white" value="upi">UPI ID</TabsTrigger>
// //         </TabsList>
        
// //         <TabsContent value="bank">
// //           <Card>
// //             <CardHeader>
// //               <CardTitle >Add Bank Account</CardTitle>
// //             </CardHeader>
// //             <CardContent className="space-y-4">
// //               <div className="space-y-2">
// //                 <Label htmlFor="accountHolder">Account Holder Name</Label>
// //                 <Input
// //                   id="accountHolder"
// //                   name="accountHolder"
// //                   placeholder="As per bank records"
// //                   value={bankForm.accountHolder}
// //                   onChange={handleBankInputChange}
// //                 />
// //               </div>
// //               <div className="space-y-2">
// //                 <Label htmlFor="accountNumber">Account Number</Label>
// //                 <Input
// //                   id="accountNumber"
// //                   name="accountNumber"
// //                   placeholder="Enter account number"
// //                   value={bankForm.accountNumber}
// //                   onChange={handleBankInputChange}
// //                 />
// //               </div>
// //               <div className="space-y-2">
// //                 <Label htmlFor="bankName">Bank Name</Label>
// //                 <Input
// //                   id="bankName"
// //                   name="bankName"
// //                   placeholder="Enter bank name"
// //                   value={bankForm.bankName}
// //                   onChange={handleBankInputChange}
// //                 />
// //               </div>
// //               <div className="space-y-2">
// //                 <Label htmlFor="ifsc">IFSC Code</Label>
// //                 <Input
// //                   id="ifsc"
// //                   name="ifsc"
// //                   placeholder="Enter IFSC code"
// //                   value={bankForm.ifsc}
// //                   onChange={handleBankInputChange}
// //                 />
// //               </div>
// //               <div className="space-y-2">
// //                 <Label htmlFor="accountType">Account Type</Label>
// //                 <Select
// //                   name="accountType"
// //                   value={bankForm.accountType}
// //                   onValueChange={(value) => setBankForm({...bankForm, accountType: value})}
// //                 >
// //                   <SelectTrigger>
// //                     <SelectValue placeholder="Select account type" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     <SelectItem value="savings">Savings</SelectItem>
// //                     <SelectItem value="current">Current</SelectItem>
// //                   </SelectContent>
// //                 </Select>
// //               </div>
// //             </CardContent>
// //             <CardFooter>
// //               <Button  className="bg-[#087096] text-white hover:scale-110
// //                cursor-pointer text-center ml-60" onClick={addBankAccount}>Add Bank Account</Button>
// //             </CardFooter>
// //           </Card>
// //         </TabsContent>
        
// //         <TabsContent value="upi">
// //           <Card>
// //             <CardHeader>
// //               <CardTitle>Add UPI ID</CardTitle>
// //             </CardHeader>
// //             <CardContent className="space-y-4">
// //               <div className="space-y-2">
// //                 <Label htmlFor="upiId">UPI ID</Label>
// //                 <Input
// //                   id="upiId"
// //                   name="upiId"
// //                   placeholder="yourname@upi"
// //                   value={upiForm.upiId}
// //                   onChange={handleUpiInputChange}
// //                 />
// //               </div>
// //               <div className="space-y-2">
// //                 <Label htmlFor="upiApp">Preferred UPI App</Label>
// //                 <Select
// //                   name="upiApp"
// //                   value={upiForm.upiApp}
// //                   onValueChange={(value) => setUpiForm({...upiForm, upiApp: value})}
// //                 >
// //                   <SelectTrigger>
// //                     <SelectValue placeholder="Select UPI app" />
// //                   </SelectTrigger>
// //                   <SelectContent className="bg-white text-gray-900">
// //                     <SelectItem value="any">Any</SelectItem>
// //                     <SelectItem value="gpay">Google Pay</SelectItem>
// //                     <SelectItem value="paytm">Paytm</SelectItem>
// //                     <SelectItem value="phonepe">PhonePe</SelectItem>
// //                     <SelectItem value="amazonpay">Amazon Pay</SelectItem>
// //                   </SelectContent>
// //                 </Select>
// //               </div>
// //             </CardContent>
// //             <CardFooter>
// //               <Button className="hover:scale-110 bg-[#087096] text-white cursor-pointer ml-70" onClick={addUpiId}>Add UPI ID</Button>
// //             </CardFooter>
// //           </Card>
// //         </TabsContent>
// //       </Tabs>
      
// //       <div className="mb-8">
// //         <h2 className="text-xl font-semibold mb-4">Your Saved Accounts</h2>
        
// //         {savedAccounts.length === 0 ? (
// //           <Alert>
// //             <AlertTitle>No accounts found</AlertTitle>
// //             <AlertDescription>
// //               Please add a bank account or UPI ID above.
// //             </AlertDescription>
// //           </Alert>
// //         ) : (
// //           <RadioGroup className="space-y-4">
// //             {savedAccounts.map(account => (
// //               <Card key={account.id} className={account.selected ? "border-primary" : ""}>
// //                 <CardContent className="p-4">
// //                   <div className="flex items-start gap-4">
// //                     <RadioGroupItem 
// //                       value={account.id} 
// //                       id={account.id}
// //                       checked={account.selected}
// //                       onClick={() => selectAccount(account.id)}
// //                       className="mt-1"
// //                     />
// //                     <div className="flex-1">
// //                       {account.type === 'bank' ? (
// //                         <>
// //                           <h3 className="font-medium">{account.bankName} <span className="text-muted-foreground text-sm">({account.accountType})</span></h3>
// //                           <p className="text-sm text-muted-foreground">Account Holder: {account.accountHolder}</p>
// //                           <p className="text-sm text-muted-foreground">Account Number: {account.accountNumber}</p>
// //                           <p className="text-sm text-muted-foreground">IFSC: {account.ifsc}</p>
// //                         </>
// //                       ) : (
// //                         <>
// //                           <h3 className="font-medium">UPI ID <span className="text-muted-foreground text-sm">({account.upiApp})</span></h3>
// //                           <p className="text-sm text-muted-foreground">{account.upiId}</p>
// //                         </>
// //                       )}
// //                     </div>
// //                     <div className="flex gap-2">
// //                       <Button 
// //                         variant="outline" 
// //                         size="sm"
// //                         onClick={() => editAccount(account.id)}
// //                          className="hover:scale-105 text-white cursor-pointer bg-[#087096]"
// //                       >
// //                         Edit
// //                       </Button>
// //                       <Button 
// //                         variant="outline" 
// //                         size="sm"
// //                         onClick={() => deleteAccount(account.id)}
// //                         className="hover:scale-105 text-white cursor-pointer bg-red-600"
// //                       >
// //                         Delete
// //                       </Button>
// //                     </div>
// //                   </div>
// //                 </CardContent>
// //               </Card>
// //             ))}
// //           </RadioGroup>
// //         )}
// //       </div>
      
// //       <Button 
// //         className="w-full py-6 text-lg hover:scale-110 bg-[#087096] text-white cursor-pointer"
// //         onClick={initiateWithdrawal}
// //       >
// //         Withdraw Funds
// //       </Button>
// //     </div>
// //     <Footer />
// //       </>
// //   );
// // };

// // export default WithdrawalPage;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// import { IndianRupee } from 'lucide-react';
// import Navbar from '../pages/Navbar';
// import Footer from '../pages/Footer';
// import { useParams } from 'react-router-dom';

// const WithdrawalPage = () => {
//   const {userId} = useParams()
//   const [amount, setAmount] = useState('');
//   const [savedAccounts, setSavedAccounts] = useState([]);
  
//   const [bankForm, setBankForm] = useState({
//     accountHolder: '',
//     accountNumber: '',
//     bankName: '',
//     ifsc: '',
//     accountType: 'savings'
//   });

//   const [upiForm, setUpiForm] = useState({
//     upiId: '',
//     upiApp: 'any'
//   });

//   // Fetch saved accounts on mount
//   useEffect(() => {
//     fetchSavedAccounts();
//   }, []);
     
     
//   const fetchSavedAccounts = async () => {
//     try {
//       const res = await axios.get(`http://localhost:3000/api/bank/${userId}`);
//       if (res.data.success) {
//         const formatted = res.data.details.map(account => ({
//           ...account,
//           type: account.upi_id ? 'upi' : 'bank',
//           id: 'acc-' + account.id,
//           selected: false,
//           accountNumber: '••••' + account.account_number.slice(-4),
//           upiId: account.upi_id ? maskUpiId(account.upi_id) : ''
//         }));
//         setSavedAccounts(formatted);
//       }
//     } catch (error) {
//       console.error('Failed to load accounts:', error);
//     }
//   };

//   const handleBankInputChange = (e) => {
//     const { name, value } = e.target;
//     setBankForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleUpiInputChange = (e) => {
//     const { name, value } = e.target;
//     setUpiForm(prev => ({ ...prev, [name]: value }));
//   };

//   const maskUpiId = (upiId) => {
//     const parts = upiId.split('@');
//     return parts.length === 2 ? parts[0].slice(0, 2) + '••••@' + parts[1] : upiId;
//   };

//   const addBankAccount = async () => {
//     const { accountHolder, accountNumber, bankName, ifsc, accountType } = bankForm;
//     if (!accountHolder || !accountNumber || !bankName || !ifsc) {
//       alert('Please fill all bank account details');
//       return;
//     }

//     try {
//       await axios.post('http://localhost:3000/api/bank', {
//         user_id: userId,
//         account_holder_name: accountHolder,
//         account_number: accountNumber,
//         bank_name: bankName,
//         ifsc_code: ifsc,
//         account_type: accountType,
//         upi_id: null,
//         is_default: false
//       });

//       alert('Bank account added successfully');
//       setBankForm({ accountHolder: '', accountNumber: '', bankName: '', ifsc: '', accountType: 'savings' });
//       fetchSavedAccounts();
//     } catch (error) {
//       console.error(error);
//       alert('Failed to add bank account');
//     }
//   };

//   const addUpiId = async () => {
//     const { upiId, upiApp } = upiForm;
//     if (!upiId.includes('@')) {
//       alert('Invalid UPI ID format');
//       return;
//     }

//     try {
//       await axios.post('http://localhost:3000/api/bank', {
//         user_id: userId,
//         account_holder_name: 'UPI Account',
//         account_number: '0',
//         bank_name: 'UPI',
//         ifsc_code: 'UPI000000',
//         account_type: 'upi',
//         upi_id: upiId,
//         is_default: false
//       });

//       alert('UPI ID added successfully');
//       setUpiForm({ upiId: '', upiApp: 'any' });
//       fetchSavedAccounts();
//     } catch (error) {
//       console.error(error);
//       alert('Failed to add UPI ID');
//     }
//   };

//   const selectAccount = (accountId) => {
//     setSavedAccounts(prev =>
//       prev.map(account => ({ ...account, selected: account.id === accountId }))
//     );
//   };

//   const initiateWithdrawal = async () => {
//     const withdrawalAmount = parseFloat(amount);
//     if (!withdrawalAmount || withdrawalAmount <= 0) {
//       alert('Enter valid amount');
//       return;
//     }

//     const selected = savedAccounts.find(acc => acc.selected);
//     if (!selected) {
//       alert('Please select an account to withdraw');
//       return;
//     }

//     try {
//       const res = await axios.post('http://localhost:3000/api/withdraw', {
//         userId,
//         amount: withdrawalAmount,
//         method: selected.type,
//         destination: selected.type === 'bank' ? selected.account_number : selected.fullUpiId
//       });

//       if (res.data.success) {
//         alert(`₹${withdrawalAmount} withdrawn successfully`);
//         setAmount('');
//         setSavedAccounts(prev => prev.map(acc => ({ ...acc, selected: false })));
//       } else {
//         alert(res.data.message || 'Withdrawal failed');
//       }
//     } catch (error) {
//       console.error(error);
//       alert('Withdrawal failed');
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-3xl mt-[78px] mx-auto p-6">
//         <h1 className="text-2xl text-center font-bold mb-6">Withdraw Funds</h1>

//         <div className="mb-8">
//           <Label htmlFor="amount">Amount to Withdraw</Label>
//           <div className="flex items-center">
//             <span className="inline-flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-sm">
//               <IndianRupee className="h-5 w-4 text-blue-950" />
//             </span>
//             <Input
//               type="number"
//               id="amount"
//               placeholder="Enter amount"
//               min="1"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               className="rounded-l-none"
//             />
//           </div>
//         </div>

//         <Tabs defaultValue="bank" className="mb-8">
//           <TabsList className="grid w-full grid-cols-2">
//             <TabsTrigger value="bank" className="bg-emerald-500 text-white">Bank Account</TabsTrigger>
//             <TabsTrigger value="upi" className="bg-emerald-500 text-white">UPI ID</TabsTrigger>
//           </TabsList>

//           <TabsContent value="bank">
//             <Card>
//               <CardHeader><CardTitle>Add Bank Account</CardTitle></CardHeader>
//               <CardContent className="space-y-4">
//                 {["accountHolder", "accountNumber", "bankName", "ifsc"].map((field, idx) => (
//                   <div key={idx} className="space-y-2">
//                     <Label htmlFor={field}>{field.replace(/([A-Z])/g, ' $1')}</Label>
//                     <Input
//                       id={field}
//                       name={field}
//                       placeholder={`Enter ${field}`}
//                       value={bankForm[field]}
//                       onChange={handleBankInputChange}
//                     />
//                   </div>
//                 ))}
//                 <div className="space-y-2">
//                   <Label>Account Type</Label>
//                   <Select
//                     value={bankForm.accountType}
//                     onValueChange={(val) => setBankForm({ ...bankForm, accountType: val })}
//                   >
//                     <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="savings">Savings</SelectItem>
//                       <SelectItem value="current">Current</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </CardContent>
//               <CardFooter>
//                 <Button onClick={addBankAccount} className="ml-auto bg-[#087096] text-white">Add Bank Account</Button>
//               </CardFooter>
//             </Card>
//           </TabsContent>

//           <TabsContent value="upi">
//             <Card>
//               <CardHeader><CardTitle>Add UPI ID</CardTitle></CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="upiId">UPI ID</Label>
//                   <Input
//                     id="upiId"
//                     name="upiId"
//                     placeholder="yourname@upi"
//                     value={upiForm.upiId}
//                     onChange={handleUpiInputChange}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>UPI App</Label>
//                   <Select
//                     value={upiForm.upiApp}
//                     onValueChange={(val) => setUpiForm({ ...upiForm, upiApp: val })}
//                   >
//                     <SelectTrigger><SelectValue placeholder="Select UPI app" /></SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="any">Any</SelectItem>
//                       <SelectItem value="gpay">Google Pay</SelectItem>
//                       <SelectItem value="paytm">Paytm</SelectItem>
//                       <SelectItem value="phonepe">PhonePe</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </CardContent>
//               <CardFooter>
//                 <Button onClick={addUpiId} className="ml-auto bg-[#087096] text-white">Add UPI ID</Button>
//               </CardFooter>
//             </Card>
//           </TabsContent>
//         </Tabs>

//         <div className="mb-8">
//           <h2 className="text-xl font-semibold mb-4">Your Saved Accounts</h2>
//           {savedAccounts.length === 0 ? (
//             <Alert>
//               <AlertTitle>No accounts found</AlertTitle>
//               <AlertDescription>Add a bank account or UPI ID above.</AlertDescription>
//             </Alert>
//           ) : (
//             <RadioGroup className="space-y-4">
//               {savedAccounts.map(account => (
//                 <Card key={account.id} className={account.selected ? "border-primary" : ""}>
//                   <CardContent className="p-4">
//                     <div className="flex items-start gap-4">
//                       <RadioGroupItem
//                         value={account.id}
//                         checked={account.selected}
//                         onClick={() => selectAccount(account.id)}
//                         className="mt-1"
//                       />
//                       <div className="flex-1">
//                         {account.type === 'bank' ? (
//                           <>
//                             <h3 className="font-medium">{account.bank_name} <span className="text-sm">({account.account_type})</span></h3>
//                             <p className="text-sm">Account Holder: {account.account_holder_name}</p>
//                             <p className="text-sm">Account Number: {account.accountNumber}</p>
//                             <p className="text-sm">IFSC: {account.ifsc_code}</p>
//                           </>
//                         ) : (
//                           <>
//                             <h3 className="font-medium">UPI ID <span className="text-sm">({account.upiApp})</span></h3>
//                             <p className="text-sm">{account.upiId}</p>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </RadioGroup>
//           )}
//         </div>

//         <Button className="w-full py-6 bg-[#087096] text-white" onClick={initiateWithdrawal}>
//           Withdraw Funds
//         </Button>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default WithdrawalPage;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// import { IndianRupee } from 'lucide-react';
// import Navbar from '../pages/Navbar';
// import Footer from '../pages/Footer';
// import { useParams } from 'react-router-dom';

// const WithdrawalPage = () => {
//  const {id} = useParams()
//   const userId = id || localStorage.getItem("userId"); // Fallback to localStorage

//   const [amount, setAmount] = useState('');
//   const [savedAccounts, setSavedAccounts] = useState([]);
  
//   const [bankForm, setBankForm] = useState({
//     accountHolder: '',
//     accountNumber: '',
//     bankName: '',
//     ifsc: '',
//     accountType: 'savings'
//   });

//   const [upiForm, setUpiForm] = useState({
//     upiId: '',
//     upiApp: 'any'
//   });

//   useEffect(() => {
//     console.log("Using userId:", userId);
//     fetchSavedAccounts();
//   }, [userId]);

//   const fetchSavedAccounts = async () => {
//     try {
//       const res = await axios.get(`http://localhost:3000/api/bank/${userId}`);
//       if (res.data.success) {
//         const formatted = res.data.details.map(account => ({
//           ...account,
//           type: account.upi_id ? 'upi' : 'bank',
//           id: 'acc-' + account.id,
//           selected: false,
//           accountNumber: '••••' + account.account_number.slice(-4),
//           upiId: account.upi_id ? maskUpiId(account.upi_id) : '',
//           fullUpiId: account.upi_id || ''
//         }));
//         setSavedAccounts(formatted);
//       }
//     } catch (error) {
//       console.error('Failed to load accounts:', error);
//     }
//   };

//   const handleBankInputChange = (e) => {
//     const { name, value } = e.target;
//     setBankForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleUpiInputChange = (e) => {
//     const { name, value } = e.target;
//     setUpiForm(prev => ({ ...prev, [name]: value }));
//   };

//   const maskUpiId = (upiId) => {
//     const parts = upiId.split('@');
//     return parts.length === 2 ? parts[0].slice(0, 2) + '••••@' + parts[1] : upiId;
//   };

//   const addBankAccount = async () => {
//     const { accountHolder, accountNumber, bankName, ifsc, accountType } = bankForm;
//     if (!accountHolder || !accountNumber || !bankName || !ifsc) {
//       alert('Please fill all bank account details');
//       return;
//     }

//     try {
//       await axios.post('http://localhost:3000/api/bank', {
//         user_id: userId,
//         account_holder_name: accountHolder,
//         account_number: accountNumber,
//         bank_name: bankName,
//         ifsc_code: ifsc,
//         account_type: accountType,
//         upi_id: null,
//         is_default: false
//       });

//       alert('Bank account added successfully');
//       setBankForm({ accountHolder: '', accountNumber: '', bankName: '', ifsc: '', accountType: 'savings' });
//       fetchSavedAccounts();
//     } catch (error) {
//       console.error(error);
//       alert('Failed to add bank account');
//     }
//   };

//   const addUpiId = async () => {
//     const { upiId, upiApp } = upiForm;
//     if (!upiId.includes('@')) {
//       alert('Invalid UPI ID format');
//       return;
//     }

//     try {
//       await axios.post('http://localhost:3000/api/bank', {
//         user_id: userId,
//         account_holder_name: 'UPI Account',
//         account_number: '0',
//         bank_name: 'UPI',
//         ifsc_code: 'UPI000000',
//         account_type: 'upi',
//         upi_id: upiId,
//         is_default: false
//       });

//       alert('UPI ID added successfully');
//       setUpiForm({ upiId: '', upiApp: 'any' });
//       fetchSavedAccounts();
//     } catch (error) {
//       console.error(error);
//       alert('Failed to add UPI ID');
//     }
//   };

//   const selectAccount = (accountId) => {
//     setSavedAccounts(prev =>
//       prev.map(account => ({ ...account, selected: account.id === accountId }))
//     );
//   };

//   const initiateWithdrawal = async () => {
//     const withdrawalAmount = parseFloat(amount);
//     if (!withdrawalAmount || withdrawalAmount <= 0) {
//       alert('Enter valid amount');
//       return;
//     }

//     const selected = savedAccounts.find(acc => acc.selected);
//     if (!selected) {
//       alert('Please select an account to withdraw');
//       return;
//     }

//     try {
//       const res = await axios.post('http://localhost:3000/api/withdraw', {
//         userId,
//         amount: withdrawalAmount,
//         method: selected.type,
//         destination: selected.type === 'bank' ? selected.account_number : selected.fullUpiId
//       });

//       if (res.data.success) {
//         alert(`₹${withdrawalAmount} withdrawn successfully`);
//         setAmount('');
//         setSavedAccounts(prev => prev.map(acc => ({ ...acc, selected: false })));
//       } else {
//         alert(res.data.message || 'Withdrawal failed');
//       }
//     } catch (error) {
//       console.error(error);
//       alert('Withdrawal failed');
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-3xl mt-[78px] mx-auto p-6">
//         <h1 className="text-2xl text-center font-bold mb-6">Withdraw Funds</h1>

//         {/* Withdrawal Amount */}
//         <div className="mb-8">
//           <Label htmlFor="amount">Amount to Withdraw</Label>
//           <div className="flex items-center">
//             <span className="inline-flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-sm">
//               <IndianRupee className="h-5 w-4 text-blue-950" />
//             </span>
//             <Input
//               type="number"
//               id="amount"
//               placeholder="Enter amount"
//               min="1"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               className="rounded-l-none"
//             />
//           </div>
//         </div>

//         {/* Add Accounts */}
//         <Tabs defaultValue="bank" className="mb-8">
//           <TabsList className="grid w-full grid-cols-2">
//             <TabsTrigger value="bank" className="bg-emerald-500 text-white">Bank Account</TabsTrigger>
//             <TabsTrigger value="upi" className="bg-emerald-500 text-white">UPI ID</TabsTrigger>
//           </TabsList>

//           <TabsContent value="bank">
//             <Card>
//               <CardHeader><CardTitle>Add Bank Account</CardTitle></CardHeader>
//               <CardContent className="space-y-4">
//                 {["accountHolder", "accountNumber", "bankName", "ifsc"].map((field, idx) => (
//                   <div key={idx} className="space-y-2">
//                     <Label htmlFor={field}>{field.replace(/([A-Z])/g, ' $1')}</Label>
//                     <Input
//                       id={field}
//                       name={field}
//                       placeholder={`Enter ${field}`}
//                       value={bankForm[field]}
//                       onChange={handleBankInputChange}
//                     />
//                   </div>
//                 ))}
//                 <div className="space-y-2">
//                   <Label>Account Type</Label>
//                   <Select
//                     value={bankForm.accountType}
//                     onValueChange={(val) => setBankForm({ ...bankForm, accountType: val })}
//                   >
//                     <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="savings">Savings</SelectItem>
//                       <SelectItem value="current">Current</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </CardContent>
//               <CardFooter>
//                 <Button onClick={addBankAccount} className="ml-auto bg-[#087096] text-white">Add Bank Account</Button>
//               </CardFooter>
//             </Card>
//           </TabsContent>

//           <TabsContent value="upi">
//             <Card>
//               <CardHeader><CardTitle>Add UPI ID</CardTitle></CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="upiId">UPI ID</Label>
//                   <Input
//                     id="upiId"
//                     name="upiId"
//                     placeholder="yourname@upi"
//                     value={upiForm.upiId}
//                     onChange={handleUpiInputChange}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>UPI App</Label>
//                   <Select
//                     value={upiForm.upiApp}
//                     onValueChange={(val) => setUpiForm({ ...upiForm, upiApp: val })}
//                   >
//                     <SelectTrigger><SelectValue placeholder="Select UPI app" /></SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="any">Any</SelectItem>
//                       <SelectItem value="gpay">Google Pay</SelectItem>
//                       <SelectItem value="paytm">Paytm</SelectItem>
//                       <SelectItem value="phonepe">PhonePe</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </CardContent>
//               <CardFooter>
//                 <Button onClick={addUpiId} className="ml-auto bg-[#087096] text-white">Add UPI ID</Button>
//               </CardFooter>
//             </Card>
//           </TabsContent>
//         </Tabs>

//         {/* Saved Accounts */}
//         <div className="mb-8">
//           <h2 className="text-xl font-semibold mb-4">Your Saved Accounts</h2>
//           {savedAccounts.length === 0 ? (
//             <Alert>
//               <AlertTitle>No accounts found</AlertTitle>
//               <AlertDescription>Add a bank account or UPI ID above.</AlertDescription>
//             </Alert>
//           ) : (
//             <RadioGroup className="space-y-4">
//               {savedAccounts.map(account => (
//                 <Card key={account.id} className={account.selected ? "border-primary" : ""}>
//                   <CardContent className="p-4">
//                     <div className="flex items-start gap-4">
//                       <RadioGroupItem
//                         value={account.id}
//                         checked={account.selected}
//                         onClick={() => selectAccount(account.id)}
//                         className="mt-1"
//                       />
//                       <div className="flex-1">
//                         {account.type === 'bank' ? (
//                           <>
//                             <h3 className="font-medium">{account.bank_name} <span className="text-sm">({account.account_type})</span></h3>
//                             <p className="text-sm">Account Holder: {account.account_holder_name}</p>
//                             <p className="text-sm">Account Number: {account.accountNumber}</p>
//                             <p className="text-sm">IFSC: {account.ifsc_code}</p>
//                           </>
//                         ) : (
//                           <>
//                             <h3 className="font-medium">UPI ID <span className="text-sm">({account.upiApp})</span></h3>
//                             <p className="text-sm">{account.upiId}</p>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </RadioGroup>
//           )}
//         </div>

//         {/* Withdraw Button */}
//         <Button className="w-full py-6 bg-[#087096] text-white" onClick={initiateWithdrawal}>
//           Withdraw Funds
//         </Button>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default WithdrawalPage;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { IndianRupee } from 'lucide-react';
import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer';
import { useParams } from 'react-router-dom';

const WithdrawalPage = () => {
  const { userId } = useParams();
  console.log(userId);
  

  const [amount, setAmount] = useState('');
  const [savedAccounts, setSavedAccounts] = useState([]);

  const [bankForm, setBankForm] = useState({
    accountHolder: '',
    accountNumber: '',
    bankName: '',
    ifsc: '',
    accountType: 'savings',
  });

  const [upiForm, setUpiForm] = useState({
    upiId: '',
    upiApp: 'any',
  });

  useEffect(() => {
    if (userId) fetchSavedAccounts();
  }, [userId]);

  const fetchSavedAccounts = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/bank/${userId}`);
      if (res.data.success) {
        const formatted = res.data.details.map(account => ({
          ...account,
          type: account.upi_id ? 'upi' : 'bank',
          id: 'acc-' + account.id,
          selected: false,
          accountNumber: '••••' + account.account_number.slice(-4),
          fullAccountNumber: account.account_number,
          upiId: account.upi_id ? maskUpiId(account.upi_id) : '',
          fullUpiId: account.upi_id || '',
          upiApp: account.account_type === 'upi' ? 'any' : '',
        }));
        setSavedAccounts(formatted);
      }
    } catch (error) {
      console.error('Failed to load accounts:', error);
    }
  };

  const handleBankInputChange = (e) => {
    const { name, value } = e.target;
    setBankForm(prev => ({ ...prev, [name]: value }));
  };

  const handleUpiInputChange = (e) => {
    const { name, value } = e.target;
    setUpiForm(prev => ({ ...prev, [name]: value }));
  };

  const maskUpiId = (upiId) => {
    const parts = upiId.split('@');
    return parts.length === 2 ? parts[0].slice(0, 2) + '••••@' + parts[1] : upiId;
  };

  const addBankAccount = async () => {
    const { accountHolder, accountNumber, bankName, ifsc, accountType } = bankForm;
    if (!accountHolder || !accountNumber || !bankName || !ifsc) {
      alert('Please fill all bank account details');
      return;
    }

    try {
      await axios.post('http://localhost:3000/api/bank', {
         user_id: userId,
        account_holder_name: accountHolder.trim(),
        account_number: accountNumber.trim(),
        bank_name: bankName.trim(),
        ifsc_code: ifsc.trim(),
        account_type: accountType,
        upi_id: null,
        is_default: false,
      });

      alert('Bank account added successfully');
      setBankForm({ accountHolder: '', accountNumber: '', bankName: '', ifsc: '', accountType: 'savings' });
      fetchSavedAccounts();
    } catch (error) {
      console.error(error);
      alert('Failed to add bank account');
    }
  };

  const addUpiId = async () => {
    const { upiId, upiApp } = upiForm;
    if (!upiId.includes('@')) {
      alert('Invalid UPI ID format');
      return;
    }

    try {
      await axios.post('http://localhost:3000/api/bank', {
        user_id: userId,
        account_holder_name: 'UPI Account',
        account_number: '0',
        bank_name: 'UPI',
        ifsc_code: 'UPI000000',
        account_type: 'upi',
        upi_id: upiId.trim(),
        is_default: false,
      });

      alert('UPI ID added successfully');
      setUpiForm({ upiId: '', upiApp: 'any' });
      fetchSavedAccounts();
    } catch (error) {
      console.error(error);
      alert('Failed to add UPI ID');
    }
  };

  const selectAccount = (accountId) => {
    setSavedAccounts(prev =>
      prev.map(account => ({ ...account, selected: account.id === accountId }))
    );
  };

  const initiateWithdrawal = async () => {
    const withdrawalAmount = parseFloat(amount);
    if (!withdrawalAmount || withdrawalAmount <= 0) {
      alert('Enter valid amount');
      return;
    }

    const selected = savedAccounts.find(acc => acc.selected);
    if (!selected) {
      alert('Please select an account to withdraw');
      return;
    }

    try {
      const res = await axios.post(`http://localhost:3000/api/withdraw/${userId}`, {
        userId,
        amount: withdrawalAmount,
        method: selected.type,
        destination: selected.type === 'bank' ? selected.fullAccountNumber : selected.fullUpiId,
      });

      if (res.data.success) {
        alert(`₹${withdrawalAmount} withdrawn successfully`);
        setAmount('');
        setSavedAccounts(prev => prev.map(acc => ({ ...acc, selected: false })));
      } else {
        alert(res.data.message || 'Withdrawal failed');
      }
    } catch (error) {
      console.error(error);
      alert('Withdrawal failed');
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mt-[78px] mx-auto p-6">
        <h1 className="text-2xl text-center font-bold mb-6">Withdraw Funds</h1>

        <div className="mb-8">
          <Label htmlFor="amount">Amount to Withdraw</Label>
          <div className="flex items-center">
            <span className="inline-flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-sm">
              <IndianRupee className="h-5 w-4 text-blue-950" />
            </span>
            <Input
              type="number"
              id="amount"
              placeholder="Enter amount"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="rounded-l-none"
            />
          </div>
        </div>

        <Tabs defaultValue="bank" className="mb-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="bank" className="bg-emerald-500 text-white">Bank Account</TabsTrigger>
            <TabsTrigger value="upi" className="bg-emerald-500 text-white">UPI ID</TabsTrigger>
          </TabsList>

          <TabsContent value="bank">
            <Card>
              <CardHeader><CardTitle>Add Bank Account</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {["accountHolder", "accountNumber", "bankName", "ifsc"].map((field, idx) => (
                  <div key={idx} className="space-y-2">
                    <Label htmlFor={field}>{field.replace(/([A-Z])/g, ' $1')}</Label>
                    <Input
                      id={field}
                      name={field}
                      placeholder={`Enter ${field}`}
                      value={bankForm[field]}
                      onChange={handleBankInputChange}
                    />
                  </div>
                ))}
                <div className="space-y-2">
                  <Label>Account Type</Label>
                  <Select
                    value={bankForm.accountType}
                    onValueChange={(val) => setBankForm({ ...bankForm, accountType: val })}
                  >
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="savings">Savings</SelectItem>
                      <SelectItem value="current">Current</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={addBankAccount} className="ml-auto bg-[#087096] text-white">Add Bank Account</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="upi">
            <Card>
              <CardHeader><CardTitle>Add UPI ID</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="upiId">UPI ID</Label>
                  <Input
                    id="upiId"
                    name="upiId"
                    placeholder="yourname@upi"
                    value={upiForm.upiId}
                    onChange={handleUpiInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label>UPI App</Label>
                  <Select
                    value={upiForm.upiApp}
                    onValueChange={(val) => setUpiForm({ ...upiForm, upiApp: val })}
                  >
                    <SelectTrigger><SelectValue placeholder="Select UPI app" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="gpay">Google Pay</SelectItem>
                      <SelectItem value="paytm">Paytm</SelectItem>
                      <SelectItem value="phonepe">PhonePe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={addUpiId} className="ml-auto bg-[#087096] text-white">Add UPI ID</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Your Saved Accounts</h2>
          {savedAccounts.length === 0 ? (
            <Alert>
              <AlertTitle>No accounts found</AlertTitle>
              <AlertDescription>Add a bank account or UPI ID above.</AlertDescription>
            </Alert>
          ) : (
            <RadioGroup className="space-y-4">
              {savedAccounts.map(account => (
                <Card key={account.id} className={account.selected ? "border-primary" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <RadioGroupItem
                        value={account.id}
                        checked={account.selected}
                        onClick={() => selectAccount(account.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        {account.type === 'bank' ? (
                          <>
                            <h3 className="font-medium">{account.bank_name} <span className="text-sm">({account.account_type})</span></h3>
                            <p className="text-sm">Account Holder: {account.account_holder_name}</p>
                            <p className="text-sm">Account Number: {account.accountNumber}</p>
                            <p className="text-sm">IFSC: {account.ifsc_code}</p>
                          </>
                        ) : (
                          <>
                            <h3 className="font-medium">UPI ID <span className="text-sm">({account.upiApp})</span></h3>
                            <p className="text-sm">{account.upiId}</p>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </RadioGroup>
          )}
        </div>

        <Button className="w-full py-6 bg-[#087096] text-white" onClick={initiateWithdrawal}>
          Withdraw Funds
        </Button>
      </div>
      <Footer />
    </>
  );
};

export default WithdrawalPage;
