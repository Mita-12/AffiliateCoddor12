// // AffiliateWallet.jsx
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
// import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { DollarSign, CreditCard, Banknote, ArrowUpDown, Check, Clock, X, Plus, Loader2 } from 'lucide-react';
// import { Badge } from '@/components/ui/badge';
// import { Progress } from '@/components/ui/progress';
// import { toast } from 'sonner';
// import axios from 'axios';

// const AffiliateWallet = () => {
//   const [wallet, setWallet] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [transactions, setTransactions] = useState([]);
//   const [loadingTransactions, setLoadingTransactions] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchWalletData = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem('token');
//         const userId = localStorage.getItem('userId');

//         if (!token || !userId) {
//           navigate('/affiliate/login');
//           return;
//         }

//         const [walletRes, transactionsRes] = await Promise.all([
//           axios.get('http://localhost:3000/api/affiliate/wallet/balance', {
//             headers: { Authorization: `Bearer ${token}` },
//             params: { userId }
//           }),
//           axios.get('http://localhost:3000/api/affiliate/wallet/transactions', {
//             headers: { Authorization: `Bearer ${token}` },
//             params: { userId, limit: 5 }
//           })
//         ]);

//         setWallet(walletRes.data.wallet);
//         setTransactions(transactionsRes.data.transactions || []);
//       } catch (error) {
//         console.error('Error fetching wallet data:', error);
//         toast.error('Failed to load wallet data');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWalletData();
//   }, [navigate]);

//   if (loading) {
//     return (
//       <div className="max-w-6xl mx-auto p-6 flex items-center justify-center h-64">
//         <Loader2 className="w-8 h-8 animate-spin" />
//       </div>
//     );
//   }

//   if (!wallet) {
//     return (
//       <div className="max-w-6xl mx-auto p-6 text-center py-10">
//         <p className="text-gray-600">Unable to load wallet data</p>
//         <Button
//           variant="outline"
//           className="mt-4"
//           onClick={() => window.location.reload()}
//         >
//           Retry
//         </Button>
//       </div>
//     );
//   }

//   const progressValue = (wallet.pending / wallet.payoutThreshold) * 100;

//   return (
//     <div className="max-w-6xl mx-auto p-6 space-y-6">
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-gray-800">Wallet</h1>
//         <div className="flex gap-4">
//           <Button
//             variant="outline"
//             onClick={() => navigate('/affiliate/wallet/transactions')}
//           >
//             <ArrowUpDown className="w-4 h-4 mr-2" />
//             Transaction History
//           </Button>
//           <Button
//             variant="default"
//             onClick={() => navigate('/affiliate/addmoney')}
//             className="bg-green-600 hover:bg-green-700"
//           >
//             <Plus className="w-4 h-4 mr-2" />
//             Add Money
//           </Button>
//           <Button
//             variant="default"
//             onClick={() => navigate('/affiliate/withdraw')}
//             className="bg-blue-600 hover:bg-blue-700"
//           >
//             <ArrowUpDown className="w-4 h-4 mr-2" />
//             Withdraw Funds
//           </Button>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         {/* Balance Card */}
//         <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-0 shadow-sm">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-lg text-blue-800">Available Balance</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-end gap-2">
//               <DollarSign className="w-4 h-4 text-blue-600" />
//               <span className="text-3xl font-bold text-blue-900">
//                 ${wallet.balance}
//               </span>
//             </div>
//             <p className="text-sm text-blue-700 mt-2">Ready for withdrawal</p>
//           </CardContent>
//         </Card>

//         {/* Pending Earnings Card */}
//         <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-0 shadow-sm">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-lg text-purple-800">Pending Earnings</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-end gap-2">
//               <Clock className="w-6 h-6 text-purple-600" />
//               <span className="text-3xl font-bold text-purple-900">
//                 ${wallet.pending}
//               </span>
//             </div>
//             <div className="mt-2">
//               <div className="flex justify-between text-xs text-purple-700 mb-1">
//                 <span>Next payout: {wallet.nextPayoutDate}</span>
//                 <span>${(wallet.payoutThreshold - wallet.pending)} to threshold</span>
//               </div>
//               <Progress value={progressValue} className="h-2 bg-purple-200" />
//             </div>
//           </CardContent>
//         </Card>

//         {/* Lifetime Earnings Card */}
//         <Card className="bg-gradient-to-br from-green-50 to-green-100 border-0 shadow-sm">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-lg text-green-800">Withdraw</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-end gap-2">
//               <Banknote className="w-6 h-6 text-green-600" />
//               <span className="text-3xl font-bold text-green-900">
//                 ${wallet.Withdrawl}
//               </span>
//             </div>
//             <p className="text-sm text-green-700 mt-2">Total withdraw since joining</p>
//           </CardContent>
//         </Card>

//         {/* Add Money Card */}
//         <Card className="bg-gradient-to-br from-green-50 to-green-100 border-0 shadow-sm">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-lg text-green-800">Add Money</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-end gap-2">
//               <Banknote className="w-6 h-6 text-green-600" />
//               <span className="text-3xl font-bold text-green-900">
//                 ${wallet.addmoney}
//               </span>
//             </div>
//             <p className="text-sm text-green-700 mt-2">Total earnings since joining</p>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Transaction History */}
//       <Card className="shadow-sm">
//         <CardHeader>
//           <CardTitle>Recent Transactions</CardTitle>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <div className="flex justify-center py-6">
//               <Loader2 className="w-6 h-6 animate-spin" />
//             </div>
//           ) : (
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>Date</TableHead>
//                   <TableHead>Type</TableHead>
//                   <TableHead>Method</TableHead>
//                   <TableHead className="text-right">Amount</TableHead>
//                   <TableHead>Status</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {transactions.length > 0 ? (
//                   transactions.map((transaction) => (
//                     <TableRow key={transaction.id}>
//                       <TableCell>
//                         {transaction.date || 'N/A'}
//                       </TableCell>
//                       <TableCell className="capitalize">
//                         {transaction.type || 'withdrawal'}
//                       </TableCell>
//                       <TableCell>
//                         {transaction.method === 'paypal' ? 'PayPal' :
//                           transaction.method === 'bank_transfer' ? 'Bank Transfer' :
//                             transaction.method || 'System'}
//                       </TableCell>
//                       <TableCell className="text-right font-medium">
//                         ${transaction.amount}
//                       </TableCell>
//                       <TableCell>
//                         <Badge
//                           variant={
//                             transaction.status === 'completed' ? 'default' :
//                               transaction.status === 'failed' ? 'destructive' : 'secondary'
//                           }
//                           className="capitalize"
//                         >
//                           {transaction.status === 'completed' ? (
//                             <Check className="w-3 h-3 mr-1" />
//                           ) : transaction.status === 'failed' ? (
//                             <X className="w-3 h-3 mr-1" />
//                           ) : (
//                             <Clock className="w-3 h-3 mr-1" />
//                           )}
//                           {transaction.status || 'pending'}
//                         </Badge>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 ) : (
//                   <TableRow>
//                     <TableCell colSpan={5} className="text-center py-6 text-gray-500">
//                       No transactions found
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default AffiliateWallet;
// AffiliateWallet.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, CreditCard, Banknote, ArrowUpDown, Check, Clock, X, Plus, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import axios from 'axios';

const AffiliateWallet = () => {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWalletData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const userId = localStorage.getItem('userId');

        if (!token || !userId) {
          navigate('/affiliate/login');
          return;
        }

        const [walletRes, transactionsRes] = await Promise.all([
          axios.get('http://localhost:3000/api/affiliate/wallet/balance', {
            headers: { Authorization: `Bearer ${token}` },
            params: { userId }
          }),
          axios.get('http://localhost:3000/api/affiliate/wallet/transactions', {
            headers: { Authorization: `Bearer ${token}` },
            params: { userId, limit: 5 }
          })
        ]);

        setWallet(walletRes.data.wallet);
        setTransactions(transactionsRes.data.transactions || []);
      } catch (error) {
        console.error('Error fetching wallet data:', error);
        toast.error('Failed to load wallet data');
      } finally {
        setLoading(false);
      }
    };

    fetchWalletData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6 flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!wallet) {
    return (
      <div className="max-w-6xl mx-auto p-6 text-center py-10">
        <p className="text-gray-600">Unable to load wallet data</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => window.location.reload()}
        >
          Retry
        </Button>
      </div>
    );
  }

  const progressValue = (wallet.pending / wallet.payoutThreshold) * 100;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Affiliate Wallet</h1>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/affiliate/wallet/transactions')}
          >
            <ArrowUpDown className="w-4 h-4 mr-2" />
            Transactions
          </Button>
          <Button
            onClick={() => navigate('/affiliate/addmoney')}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Money
          </Button>
          <Button
            onClick={() => navigate('/affiliate/withdraw')}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <ArrowUpDown className="w-4 h-4 mr-2" />
            Withdraw
          </Button>
        </div>
      </div>

      {/* Wallet Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Balance */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-0 shadow-md hover:shadow-lg transition">
          <CardHeader className="pb-1">
            <CardTitle className="text-blue-800 text-lg">Available Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
              <span className="text-3xl font-bold text-blue-900">
                ${wallet.balance}
              </span>
            </div>
            <p className="text-sm text-blue-700 mt-1">Ready for withdrawal</p>
          </CardContent>
        </Card>

        {/* Pending */}
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-0 shadow-md hover:shadow-lg transition">
          <CardHeader className="pb-1">
            <CardTitle className="text-purple-800 text-lg">Pending Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <Clock className="w-6 h-6 text-purple-600" />
              <span className="text-3xl font-bold text-purple-900">
                ${wallet.pending}
              </span>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-purple-700 mb-1">
                <span>Next payout: {wallet.nextPayoutDate}</span>
                <span>${wallet.payoutThreshold - wallet.pending} left</span>
              </div>
              <Progress value={progressValue} className="h-2 bg-purple-200" />
            </div>
          </CardContent>
        </Card>

        {/* Withdrawn */}
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-0 shadow-md hover:shadow-lg transition">
          <CardHeader className="pb-1">
            <CardTitle className="text-green-800 text-lg">Total Withdrawn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <Banknote className="w-6 h-6 text-green-600" />
              <span className="text-3xl font-bold text-green-900">
                ${wallet.Withdrawl}
              </span>
            </div>
            <p className="text-sm text-green-700 mt-1">Since you joined</p>
          </CardContent>
        </Card>

        {/* Added Money */}
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-0 shadow-md hover:shadow-lg transition">
          <CardHeader className="pb-1">
            <CardTitle className="text-yellow-800 text-lg">Added Money</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <CreditCard className="w-6 h-6 text-yellow-600" />
              <span className="text-3xl font-bold text-yellow-900">
                ${wallet.addmoney}
              </span>
            </div>
            <p className="text-sm text-yellow-700 mt-1">Deposits to wallet</p>
          </CardContent>
        </Card>
      </div>

      {/* Transactions */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-6">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.length > 0 ? (
                  transactions.map((transaction) => (
                    <TableRow key={transaction.id} className="hover:bg-gray-50">
                      <TableCell>{transaction.date || 'N/A'}</TableCell>
                      <TableCell className="capitalize">{transaction.type || 'withdrawal'}</TableCell>
                      <TableCell>
                        {transaction.method === 'paypal'
                          ? 'PayPal'
                          : transaction.method === 'bank_transfer'
                            ? 'Bank Transfer'
                            : transaction.method || 'System'}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ${transaction.amount}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            transaction.status === 'completed'
                              ? 'default'
                              : transaction.status === 'failed'
                                ? 'destructive'
                                : 'secondary'
                          }
                          className="capitalize flex items-center gap-1"
                        >
                          {transaction.status === 'completed' ? (
                            <Check className="w-3 h-3" />
                          ) : transaction.status === 'failed' ? (
                            <X className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          {transaction.status || 'pending'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-6 text-gray-500">
                      No transactions found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AffiliateWallet;
