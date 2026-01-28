
import './App.css'
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation, Navigate } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Apartment from './pages/apartment'
import Property from './pages/property'
import Dashboard from './pages/dashboard'
import Calculator from './pages/calculator'
import Login from './pages/authpages/Login'
import Step1IndividualSignup from './pages/authpages/Step1IndividualSignup'

import Step1JointOwner from './pages/authpages/Step1JointOwner'

import Step1AgentSignup from './pages/authpages/Step1AgentSignup'

import Step1corporatesignup from './pages/authpages/Step1corporatesignup'
import Sidebar from './components/Sidebar'
import Footer from './components/footer'
import Navbar from './components/Navbar'
import SignUpLayout from './pages/SignupLayout'
import UserCalculatorPage from './pages/userCalculator'
import PaymentsPage from './pages/payments'
import FinancingOptionPage from './pages/financing'
import ProfilePage from './pages/profile'
import ApartmentType from './components/register/questionaire/ApartmentType'
import ViewSelection from './components/register/questionaire/ViewSelection'
import EquityContribution from './components/register/questionaire/Equity'
import Milestone from './components/register/questionaire/Milestone'
import FlexPayment from './components/register/questionaire/FlexPayment'
import OftenPay from './components/register/questionaire/OftenPay'
import WhenPay from './components/register/questionaire/WhenPay'
import ComfortablePay from './components/register/questionaire/ComfortablePay'
import SoonPurchase from './components/register/questionaire/SoonPurchase'
import SpeakMortgage from './components/register/questionaire/SpeakMortgage'
import AdminApartments from './pages/adminPages/ApartmentsPage'
import MoreDetails from './components/adminComponents/modals/MoreDetails'
import UserNav from './components/UserNav'
import UserApartment from './pages/userApartment'

const PublicLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
  </>
)

const AuthLayout = () => (
  <div>
    <Outlet />
  </div>
)

const DashboardLayout = () => {
  const { pathname } = useLocation()
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 min-h-screen overflow-auto">
        <UserNav />
        <Outlet key={pathname} />
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Apartment />} />
          <Route path="/property/:id" element={<Property />} />
          <Route path="/calculator" element={<Calculator />} />
        </Route>

        {/* Auth / Signup routes use a different layout (no global navbar/footer) */}
        <Route element={<AuthLayout />}>
        
          <Route path="/login" element={<Login />} />
          
            <Route path="/signup" element={<SignUpLayout />}>
            {/* Redirect /signup to /signup/step1 by default */}
            <Route index element={<Navigate to="/signup/step1" replace />} />
            
            {/* Individual Signup route (multi-step inside component) */}
            <Route path="step1" element={<Step1IndividualSignup />} />
            <Route path="step2" element={<Step1IndividualSignup />} />

            {/* Joint Owner Signup route (multi-step inside component) */}
            <Route path="joint-owner" element={<Step1JointOwner />} />

            {/* Agent Signup routes */}
            <Route path="agent/step1" element={<Step1AgentSignup />} />

            {/* Corporate Signup routes (merged component) */}
            <Route path="corporate/step1" element={<Step1corporatesignup />} />
          </Route>
        </Route>

        <Route path="/apartment-type" element={<ApartmentType />} />
        <Route path="/view-selection" element={<ViewSelection />} />
        <Route path="/equity-contribution" element={<EquityContribution />} />
        <Route path="/milestone" element={<Milestone />} />
        <Route path="/flex-payment" element={<FlexPayment />} />
        <Route path="/often-pay" element={<OftenPay />} />
        <Route path="/when-pay" element={<WhenPay />} />
        <Route path="/comfortable-pay" element={<ComfortablePay />} />
        <Route path="/soon-purchase" element={<SoonPurchase />} />
        <Route path="/speak-mortgage" element={<SpeakMortgage />} />
        <Route path="/admin/apartments" element={<AdminApartments />} />
        <Route path="/apartments/details" element={<MoreDetails />} />

        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/apartments" element={<UserApartment />} />
          <Route path="/usercalculator" element={<UserCalculatorPage />} />
          <Route path="/payments" element={<PaymentsPage />} /> 
          <Route path="/financing" element={<FinancingOptionPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
