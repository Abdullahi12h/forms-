import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Fees from "./pages/Fees";
import { ToastContainer } from "react-toastify";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";
import UpdateStudents from "./pages/updateStudents"
import Teachers from "./pages/Teachers";
import Expense from "./pages/expense";
import Periods from "./pages/periods";
import Attendence from "./pages/attendence";
import AttendanceReport from "./pages/AttendaceReport";   // 👈 halkan ayaan ku darnay
import SignUpForm from "./pages/singup";
import Login from "./pages/Login";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>

        <Routes>
          
        <Route path="/" element={<SignUpForm />} />

        <Route path="/login" element={<Login />} />


          <Route path="/Dashboard" element={<Layout title="Dashboard" subtitle="Welcome back! Here's what's happening at your school today." />}>
            <Route index element={<Dashboard />} />
          </Route>

          <Route path="/students" element={<Layout title="Students" subtitle="Manage student profiles and information" />}>
            <Route index element={<Students />} />
          </Route>

          <Route path="/fees" element={<Layout title="Fee Management" subtitle="Track payments and manage school fees" />}>
            <Route index element={<Fees />} />
          </Route>

          <Route path="/teachers" element={<Layout title="Teachers" subtitle="Manage teaching staff and assignments" />}>
            <Route index element={<Teachers />} />
          </Route>

          <Route path="/reports" element={<Layout title="Reports & Analytics" subtitle="Generate reports and track performance" />}>
            <Route index element={<Reports />} />
          </Route>

          <Route path="/expenses" element={<Layout title="School Expenses" subtitle="Generate expenses and track performance" />}>
            <Route index element={<Expense />} />
          </Route>

          <Route path="/periods" element={<Layout title="Periods" subtitle="Manage class periods and schedules" />}>
            <Route index element={<Periods />} />
          </Route>

          <Route path="/attendence" element={<Layout title="Attendance" subtitle="Manage and track attendance" />}>
            <Route index element={<Attendence />} />
          </Route>

          {/* ✅ AttendanceReport route */}
          <Route path="/attendance-report" element={<Layout title="Attendance Report" subtitle="View and analyze attendance records" />}>
            <Route index element={<AttendanceReport />} />
          </Route>

          <Route path="/update/:id" element={<UpdateStudents />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    <ToastContainer />
  </QueryClientProvider>
);

export default App;
