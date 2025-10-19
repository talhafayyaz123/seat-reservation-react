import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import "./App.scss";
import "./assets/css/style.scss";
import ScrollToTop from "./scrollToTop";
import Login from "./pages/Login";
import SchoolRegistration from "./pages/SchoolRegistration";

import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import AddVehicle from "./pages/AddVehicle";
import EditVehicle from "./pages/EditVehicle";
import VehicleDetail from "./pages/VehicleDetail";
import Drivers from "./pages/Drivers";
import AddDriver from "./pages/AddDriver";
import EditDriver from "./pages/EditDriver";
import BankDetails from "./pages/BankDetails";
import Transactions from "./pages/Transactions";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import SchoolDashboard from "./pages/SchoolDashboard/SchoolDashboard";
import Vendors from "./pages/SchoolDashboard/Vendors";
import SchoolSettings from "./pages/SchoolDashboard/SchoolSettings";
import SchoolProfile from "./pages/SchoolDashboard/SchoolProfile";
import RegisteredVehicles from "./pages/SchoolDashboard/RegisteredVehicles";
import PaymentHistory from "./pages/SchoolDashboard/PaymentHistory";
import BookVendor from "./pages/SchoolDashboard/BookVendor";
import ResetPassword from "./pages/ResetPassword";
import Mybooking from "./pages/vender/Mybooking";
import Mybookingschool from "./pages/SchoolDashboard/Mybookingschool";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./ProtectedRoutes";
import ProtectedRouteSchool from "./ProtectedRoutesSchool";
import Header from "./component/Header";
import SideNavigation from "./component/SideNavigation";
import _404 from "./pages/_404";
import Parents from "./pages/SchoolDashboard/Parents";
import AddParent from "./pages/SchoolDashboard/AddParent";
import EditParent from "./pages/SchoolDashboard/EditParent";
import ReportingandAnalytics from "./pages/SchoolDashboard/ReportingandAnalytics";
import BillingandPayment from "./pages/SchoolDashboard/BillingandPayment";
import RouteSchedule from "./pages/vender/RouteSchedule";
import SeatAvailability from "./pages/vender/SeatAvailability";
import VerificationLogs from "./pages/vender/VerificationLogs";
import RegulatoryCompliance from "./pages/vender/RegulatoryCompliance";
import MaintenanceInspection from "./pages/vender/MaintenanceInspection";
import AddRouteSchedule from "./pages/vender/AddRouteSchedule";
import AddSeatAvailability from "./pages/vender/AddSeatAvailability";
import AddMaintenanceInspection from "./pages/vender/AddMaintenanceInspection";
import AddRegulatoryCompliance from "./pages/vender/AddRegulatoryCompliance";
import ReportingAnalytics from "./pages/vender/ReportingAnalytics";
import Reviews from "./pages/vender/Reviews";
import UserCommunication from "./pages/vender/UserCommunication";
import SendUserCommunication from "./pages/vender/SendUserCommunication";

import AdminLogin from "./pages/admin/login/Login";
import AdminDashbord from "./pages/admin/dashbord/Dashbord";
import VendorPage from "./pages/admin/MyVenders/MyVenders";
import SchoolPage from "./pages/admin/MySchools/MySchools";
import BookingPage from "./pages/admin/MyBookings/MyBookings";
import DriversPage from "./pages/admin/MyDrivers/MyDrivers";
import ParentsPage from "./pages/admin/Parents/Parents";
import VendorSchoolsPage from "./pages/admin/ManageVendors&Schools/Vendors-Schools";
import PlansPayments from "./pages/admin/PlansPayments";
import SystemConfig from "./pages/admin/SystemConfig/SystemConfig";
import Support from "./pages/admin/support/Support";
import UserActivityLogs from "./pages/admin/UserActivityLogs";
import SystemHealth from "./pages/admin/SystemHealth/SystemHealth";

import UserForm from "./pages/admin/UserForm/UserForm";

import ProtectedRoutesAdmin from "./ProtectedRoutesAdmin";

export const server = process.env.REACT_APP_SERVER_URL;

function App() {
  return (
    <Router>
      <ToastContainer />
      <ScrollToTop />
      <Header />
      <SideNavigation />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register-school" element={<SchoolRegistration />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        {/* -----------Vendors Routes---------------*/}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute userType="vendor">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles"
          element={
            <ProtectedRoute userType="vendor">
              <Vehicles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/route-and-schedule"
          element={
            <ProtectedRoute userType="vendor">
              <RouteSchedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/route-and-schedule/add"
          element={
            <ProtectedRoute userType="vendor">
              <AddRouteSchedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/route-and-schedule/edit/:id"
          element={
            <ProtectedRoute userType="vendor">
              <AddRouteSchedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seat-availability"
          element={
            <ProtectedRoute userType="vendor">
              <SeatAvailability />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seat-availability/add"
          element={
            <ProtectedRoute userType="vendor">
              <AddSeatAvailability />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seat-availability/edit/:id"
          element={
            <ProtectedRoute userType="vendor">
              <AddSeatAvailability />
            </ProtectedRoute>
          }
        />
        <Route
          path="/regulatory-compliance"
          element={
            <ProtectedRoute userType="vendor">
              <RegulatoryCompliance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/regulatory-compliance/add"
          element={
            <ProtectedRoute userType="vendor">
              <AddRegulatoryCompliance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/regulatory-compliance/edit/:id"
          element={
            <ProtectedRoute userType="vendor">
              <AddRegulatoryCompliance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/verification-logs"
          element={
            <ProtectedRoute userType="vendor">
              <VerificationLogs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-and-inspection"
          element={
            <ProtectedRoute userType="vendor">
              <MaintenanceInspection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-and-inspection/add"
          element={
            <ProtectedRoute userType="vendor">
              <AddMaintenanceInspection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-and-inspection/edit/:id"
          element={
            <ProtectedRoute userType="vendor">
              <AddMaintenanceInspection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles/add-vehicles"
          element={
            <ProtectedRoute userType="vendor">
              <AddVehicle redirect="/vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles/edit-vehicles"
          element={
            <ProtectedRoute userType="vendor">
              <EditVehicle redirect="/vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles/vehicles-detail"
          element={
            <ProtectedRoute userType="vendor">
              <VehicleDetail />
            </ProtectedRoute>
          }
        />{" "}
        <Route
          path="/reporting-and-analytics"
          element={
            <ProtectedRoute userType="vendor">
              <ReportingAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/drivers"
          element={
            <ProtectedRoute userType="vendor">
              <Drivers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/drivers/add-driver"
          element={
            <ProtectedRoute userType="vendor">
              <AddDriver />
            </ProtectedRoute>
          }
        />
        <Route
          path="/drivers/edit-driver"
          element={
            <ProtectedRoute userType="vendor">
              <EditDriver />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bank-details"
          element={
            <ProtectedRoute userType="vendor">
              <BankDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transactions"
          element={
            <ProtectedRoute userType="vendor">
              <Transactions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ratings-and-reviews"
          element={
            <ProtectedRoute userType="vendor">
              <Reviews />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute userType="vendor">
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute userType="vendor">
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-communication"
          element={
            <ProtectedRoute userType="vendor">
              <UserCommunication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/communicate"
          element={
            <ProtectedRoute userType="vendor">
              <SendUserCommunication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reservations"
          element={
            <ProtectedRoute userType="vendor">
              <Mybooking />
            </ProtectedRoute>
          }
        />
        {/* ----------school routes--------------*/}
        <Route
          path="/school-dashboard"
          element={
            <ProtectedRouteSchool userType="school">
              <SchoolDashboard />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/vendors"
          element={
            <ProtectedRouteSchool userType="school">
              <Vendors />
            </ProtectedRouteSchool>
          }
        />{" "}
        <Route
          path="/vendors/book-vendor"
          element={
            <ProtectedRouteSchool userType="school">
              <BookVendor />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/my-school-reservations"
          element={
            <ProtectedRouteSchool userType="school">
              <Mybookingschool />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/payment-history"
          element={
            <ProtectedRouteSchool userType="school">
              <PaymentHistory />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRouteSchool userType="school">
              <BillingandPayment />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/parents"
          element={
            <ProtectedRouteSchool userType="school">
              <Parents />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/parents/add-parent"
          element={
            <ProtectedRouteSchool userType="school">
              <AddParent />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/parents/edit-parent"
          element={
            <ProtectedRouteSchool userType="school">
              <EditParent />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/school-settings"
          element={
            <ProtectedRouteSchool userType="school">
              <SchoolSettings />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/school-profile"
          element={
            <ProtectedRouteSchool userType="school">
              <SchoolProfile />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/registered-vehicles"
          element={
            <ProtectedRouteSchool userType="school">
              <RegisteredVehicles />
            </ProtectedRouteSchool>
          }
        />
        <Route
          path="/registered-vehicles/add-vehicles"
          element={
            <ProtectedRoute userType="school">
              <AddVehicle redirect="/registered-vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/registered-vehicles/edit-vehicles"
          element={
            <ProtectedRoute userType="school">
              <EditVehicle redirect="/registered-vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/registered-vehicles/vehicles-detail"
          element={
            <ProtectedRoute userType="school">
              <VehicleDetail />
            </ProtectedRoute>
          }
        />{" "}
        <Route
          path="/reporting-analytics"
          element={
            <ProtectedRouteSchool userType="school">
              <ReportingandAnalytics />
            </ProtectedRouteSchool>
          }
        />
        {/* ----------admin routes--------------*/}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <AdminDashbord />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/vendors"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <VendorPage />
            </ProtectedRoutesAdmin>
          }
        />
        ,
        <Route
          path="admin/schools"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <SchoolPage />
            </ProtectedRoutesAdmin>
          }
        />
        ,
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <BookingPage />
            </ProtectedRoutesAdmin>
          }
        />
        ,
        <Route
          path="/admin/drivers"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <DriversPage />
            </ProtectedRoutesAdmin>
          }
        />
        ,
        <Route
          path="/admin/parents"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <ParentsPage />
            </ProtectedRoutesAdmin>
          }
        />
        ,
        <Route
          path="/admin/user-management"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <VendorSchoolsPage />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/user-management/add"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <UserForm />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/user-management/edit/:id"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <UserForm />
            </ProtectedRoutesAdmin>
          }
        />
        ,
        <Route
          path="/admin/vehicles"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <Vehicles />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <Profile />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/plans-&-payment"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <PlansPayments />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/system-config"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <SystemConfig />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/support"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <Support />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/user-activity-logs"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <UserActivityLogs />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/system-health"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <SystemHealth />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/reporting-analytics"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <ReportingandAnalytics />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/user-communication"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <UserCommunication />
            </ProtectedRoutesAdmin>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoutesAdmin userType="super_admin">
              <Settings />
            </ProtectedRoutesAdmin>
          }
        />
        <Route path="*" element={<_404 />} />
      </Routes>
    </Router>
  );
}

export default App;
