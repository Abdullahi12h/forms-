import { Users, DollarSign, Clock, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import QuickActions from '@/components/dashboard/QuickActions';
import schoolHeroImage from '@/assets/school-hero.jpg';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [fee, setFee] = useState([]);
  const [studentsWithPendingFees, setStudentsWithPendingFees] = useState([]);
  const [totalCollectedFees, setTotalCollectedFees] = useState(0);

  // Read all data
  function handleRead() {
    axios.get("http://localhost:5000/read/student").then((res) => {
      setData(res.data);
    });
  }

  function handlereadFee() {
    axios.get("http://localhost:5000/read/fee").then((res) => {
      setFee(res.data);
      calculateTotalFees(res.data);
      calculatePendingStudents(res.data);
    });
  }

  // Calculate total collected fees
  const calculateTotalFees = (feeData) => {
    const collected = feeData.reduce((total, feeRecord) => total + (feeRecord.amount || 0), 0);
    setTotalCollectedFees(collected);
  };

  // Calculate students with pending fees
  const calculatePendingStudents = (feeData) => {
    // Get current month
    const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });
    
    // Find students who have paid fees for current month
    const paidStudentIds = new Set(
      feeData
        .filter(fee => fee.month === currentMonth)
        .map(fee => fee.name?._id)
        .filter(id => id)
    );

    // Students with pending fees = student page ku jira - fee page ku jira (current month)
    const pendingStudents = data.filter(student => !paidStudentIds.has(student._id));
    setStudentsWithPendingFees(pendingStudents);
  };

  useEffect(() => {
    handleRead();
    handlereadFee();
  }, []);

  // Update when data changes
  useEffect(() => {
    if (fee.length > 0 && data.length > 0) {
      calculatePendingStudents(fee);
    }
  }, [fee, data]);


  return (
    <div className="space-y-6">
      {/* Welcome Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 text-white shadow-elevated">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold font-heading mb-2">
            Welcome to KidsSchool Management! 🎉
          </h1>
          <p className="text-primary-foreground/90 text-lg">
            Manage your school with joy and efficiency. Let's make education delightful!
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
          <img 
            src={schoolHeroImage} 
            alt="Happy school children" 
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard
          title="Total Students"
          value={data.length}
          icon={<Users className="w-6 h-6" />}
          gradient="primary"
          trend={{ value: 12, label: 'this month' }}
        />
        
        <StatsCard
          title="Total Fees Collected"
          value={`$${totalCollectedFees.toLocaleString()}`}
          icon={<DollarSign className="w-6 h-6" />}
          gradient="mint"
          trend={{ value: 15, label: 'this month' }}
        />
        
        <StatsCard
          title="Students with Pending Fees"
          value={data.length-fee.length}
          icon={<AlertTriangle className="w-6 h-6" />}
          gradient="coral"
          trend={{ value: studentsWithPendingFees.length, label: 'need payment' }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Quick Actions */}
        <div className="bg-card rounded-xl p-6 shadow-card">
          <QuickActions />
        </div>
      </div>

      {/* Fee Collection Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fee Collection Overview */}
        <div className="bg-card rounded-xl p-6 shadow-card">
          <h3 className="text-lg font-heading font-semibold mb-4 text-foreground">
            Fee Collection Overview
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium">Paid Students</span>
              </div>
              <span className="font-bold text-green-700">
               {`${fee.length} / ${data.length}`}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="font-medium">Pending Students</span>
              </div>
              <span className="font-bold text-red-700">
                {`${data.length - fee.length} /${data.length}`}
              </span>
            </div>
            
      

            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <span className="font-medium">Total Collected</span>
              </div>
              <span className="font-bold text-purple-700">${totalCollectedFees.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Recent Fee Payments */}
        <div className="bg-card rounded-xl p-6 shadow-card">
          <h3 className="text-lg font-heading font-semibold mb-4 text-foreground">
            students paid  Fee 
          </h3>
          {fee.length > 0 ? (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {fee.slice(-5).reverse().map((payment) => (
                <div 
                  key={payment._id} 
                  className="flex items-center justify-between p-3 border border-green-200 bg-green-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {payment.name?.name?.charAt(0) || 'P'}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{payment.name?.name}</p>
                      <p className="text-xs text-gray-600">{payment.month} • {payment.section}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-700">${payment.amount}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(payment.paidDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <DollarSign className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No fee payments recorded yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}