import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import "./App.scss";
import "./assets/css/style.scss";
import Login from "./pages/Login";
import SchoolRegistration from "./pages/SchoolRegistration";
import ScrollToTop from "./scrollToTop";

import { ToastContainer } from "react-toastify";
import Header from "./component/Header";
import SideNavigation from "./component/SideNavigation";
import _404 from "./pages/_404";
import AddDriver from "./pages/AddDriver";
import AddVehicle from "./pages/AddVehicle";
import BankDetails from "./pages/BankDetails";
import Dashboard from "./pages/Dashboard";
import Drivers from "./pages/Drivers";
import EditDriver from "./pages/EditDriver";
import EditVehicle from "./pages/EditVehicle";
import Mybooking from "./pages/vender/Mybooking";
import Profile from "./pages/Profile";
import ResetPassword from "./pages/ResetPassword";
import AddParent from "./pages/SchoolDashboard/AddParent";
import BillingandPayment from "./pages/SchoolDashboard/BillingandPayment";
import BookVendor from "./pages/SchoolDashboard/BookVendor";
import EditParent from "./pages/SchoolDashboard/EditParent";
import Mybookingschool from "./pages/SchoolDashboard/Mybookingschool";
import Parents from "./pages/SchoolDashboard/Parents";
import PaymentHistory from "./pages/SchoolDashboard/PaymentHistory";
import RegisteredVehicles from "./pages/SchoolDashboard/RegisteredVehicles";
import ReportingandAnalytics from "./pages/SchoolDashboard/ReportingandAnalytics";
import SchoolDashboard from "./pages/SchoolDashboard/SchoolDashboard";
import SchoolSettings from "./pages/SchoolDashboard/SchoolSettings";
import Vendors from "./pages/SchoolDashboard/Vendors";
import Settings from "./pages/Settings";
import Transactions from "./pages/Transactions";
import VehicleDetail from "./pages/VehicleDetail";
import Vehicles from "./pages/Vehicles";
import AddMaintenanceInspection from "./pages/vender/AddMaintenanceInspection";
import AddRegulatoryCompliance from "./pages/vender/AddRegulatoryCompliance";
import AddRouteSchedule from "./pages/vender/AddRouteSchedule";
import AddSeatAvailability from "./pages/vender/AddSeatAvailability";
import MaintenanceInspection from "./pages/vender/MaintenanceInspection";
import RegulatoryCompliance from "./pages/vender/RegulatoryCompliance";
import ReportingAnalytics from "./pages/vender/ReportingAnalytics";
import Reviews from "./pages/vender/Reviews";
import RouteSchedule from "./pages/vender/RouteSchedule";
import SeatAvailability from "./pages/vender/SeatAvailability";
import SendUserCommunication from "./pages/vender/SendUserCommunication";
import UserCommunication from "./pages/vender/UserCommunication";
import VerificationLogs from "./pages/vender/VerificationLogs";

import AdminDashbord from "./pages/admin/dashbord/Dashbord";
import AdminLogin from "./pages/admin/login/Login";
import VendorSchoolsPage from "./pages/admin/ManageVendors&Schools/Vendors-Schools";
import BookingPage from "./pages/admin/MyBookings/MyBookings";
import DriversPage from "./pages/admin/MyDrivers/MyDrivers";
import SchoolPage from "./pages/admin/MySchools/MySchools";
import VendorPage from "./pages/admin/MyVenders/MyVenders";
import ParentsPage from "./pages/admin/Parents/Parents";
import PlansPayments from "./pages/admin/PlansPayments";
import Support from "./pages/admin/support/Support";
import SystemConfig from "./pages/admin/SystemConfig/SystemConfig";
// import SystemHealth from "./pages/admin/SystemHealth/SystemHealth";
import UserActivityLogs from "./pages/admin/UserActivityLogs";

import UserForm from "./pages/admin/UserForm/UserForm";
import ProtectedRoute from "./ProtectedRoutes";
import Make from "./pages/admin/Configuration/VehicleMake";
import Type from "./pages/admin/Configuration/VehicleType";
import Year from "./pages/admin/Configuration/VehicleYear";
import Color from "./pages/admin/Configuration/VehicleColor";
import ModalPage from "./pages/admin/Configuration/VehicleModal";
import Country from "./pages/admin/Configuration/Country";
import State from "./pages/admin/Configuration/States";
import VehicleDocument from "./pages/admin/Configuration/VehicleDocument";
import AdminRegulatoryCompliance from "./pages/admin/AdminRegulatoryCompliance";
import BusFee from "./pages/admin/Configuration/BusFee";
import Mybookingstudent from "./pages/SchoolDashboard/Mybookingstudent";
import MyStudentbooking from "./pages/vender/MyStudentbooking";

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
            <ProtectedRoute userType={["vendor"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <Vehicles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/route-and-schedule"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <RouteSchedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/route-and-schedule/add"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddRouteSchedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/route-and-schedule/edit/:id"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddRouteSchedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seat-availability"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <SeatAvailability />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seat-availability/add"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddSeatAvailability />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seat-availability/edit/:id"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddSeatAvailability />
            </ProtectedRoute>
          }
        />
        <Route
          path="/regulatory-compliance"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <RegulatoryCompliance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/regulatory-compliance/add"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddRegulatoryCompliance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/regulatory-compliance/edit/:id"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddRegulatoryCompliance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/verification-logs"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <VerificationLogs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-and-inspection"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <MaintenanceInspection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-and-inspection/add"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddMaintenanceInspection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-and-inspection/edit/:id"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddMaintenanceInspection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles/add-vehicles"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddVehicle redirect="/vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles/edit/:id"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddVehicle redirect="/vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles/:id"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <VehicleDetail />
            </ProtectedRoute>
          }
        />{" "}
        <Route
          path="/reporting-and-analytics"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <ReportingAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/drivers"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <Drivers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/drivers/add-driver"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddDriver />
            </ProtectedRoute>
          }
        />
        <Route
          path="/drivers/:id"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <AddDriver />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bank-details"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <BankDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transactions"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <Transactions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ratings-and-reviews"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <Reviews />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-communication"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <UserCommunication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/communicate"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <SendUserCommunication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles-reservations"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <Mybooking />
            </ProtectedRoute>
          }
        />
        <Route
          path="/students-reservations"
          element={
            <ProtectedRoute userType={["vendor"]}>
              <MyStudentbooking />
            </ProtectedRoute>
          }
        />
        {/* ----------school routes--------------*/}
        <Route
          path="/school-dashboard"
          element={
            <ProtectedRoute userType={["school"]}>
              <SchoolDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vendors"
          element={
            <ProtectedRoute userType={["school"]}>
              <Vendors />
            </ProtectedRoute>
          }
        />{" "}
        <Route
          path="/vendors/book-vendor/:id"
          element={
            <ProtectedRoute userType={["school"]}>
              <BookVendor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-vehicle-reservations"
          element={
            <ProtectedRoute userType={["school"]}>
              <Mybookingschool />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-student-reservations"
          element={
            <ProtectedRoute userType={["school"]}>
              <Mybookingstudent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment-history"
          element={
            <ProtectedRoute userType={["school"]}>
              <PaymentHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRoute userType={["school"]}>
              <BillingandPayment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parents"
          element={
            <ProtectedRoute userType={["school", "vendor"]}>
              <Parents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parents/add-parent"
          element={
            <ProtectedRoute userType={["school", "vendor"]}>
              <AddParent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parents/edit-parent/:id"
          element={
            <ProtectedRoute userType={["school", "vendor"]}>
              <EditParent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/school-settings"
          element={
            <ProtectedRoute userType={["school"]}>
              <SchoolSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/school-profile"
          element={
            <ProtectedRoute userType={["school"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/school-communication"
          element={
            <ProtectedRoute userType={["school"]}>
              <UserCommunication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/registered-vehicles"
          element={
            <ProtectedRoute userType={["school"]}>
              <RegisteredVehicles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/registered-vehicles/add-vehicles"
          element={
            <ProtectedRoute userType={["school"]}>
              <AddVehicle redirect="/registered-vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/registered-vehicles/edit-vehicles"
          element={
            <ProtectedRoute userType={["school"]}>
              <EditVehicle redirect="/registered-vehicles" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/registered-vehicles/vehicles-detail"
          element={
            <ProtectedRoute userType={["school"]}>
              <VehicleDetail />
            </ProtectedRoute>
          }
        />{" "}
        <Route
          path="/reporting-analytics"
          element={
            <ProtectedRoute userType={["school"]}>
              <ReportingandAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/support"
          element={
            <ProtectedRoute userType={["school", "vendor"]}>
              <Support />
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/manage-bus-fee"
          element={
            <ProtectedRoute userType={["school"]}>
              <BusFee />
            </ProtectedRoute>
          }
        /> */}
        {/* ----------admin routes--------------*/}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <AdminDashbord />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/vendors"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <VendorPage />
            </ProtectedRoute>
          }
        />
        ,
        <Route
          path="admin/schools"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <SchoolPage />
            </ProtectedRoute>
          }
        />
        ,
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <BookingPage />
            </ProtectedRoute>
          }
        />
        ,
        <Route
          path="/admin/drivers"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <DriversPage />
            </ProtectedRoute>
          }
        />
        ,
        <Route
          path="/admin/parents"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <ParentsPage />
            </ProtectedRoute>
          }
        />
        ,
        <Route
          path="/admin/user-management"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <VendorSchoolsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/user-management/add"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <UserForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/user-management/edit/:id"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <UserForm />
            </ProtectedRoute>
          }
        />
        ,
        <Route
          path="/admin/regulatory-compliance"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <AdminRegulatoryCompliance />
            </ProtectedRoute>
          }
        />
        ,
        <Route
          path="/admin/vehicles"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Vehicles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicle-document"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <VehicleDocument />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicle-make"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Make />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicle-type"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Type />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicle-year"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Year />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicle-color"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Color />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicle-model"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <ModalPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/country"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Country />
            </ProtectedRoute>
          }
        />
        <Route
          path="/state"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <State />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-bus-fee"
          element={
            <ProtectedRoute userType={["super_admin", "school"]}>
              <BusFee />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/plans-&-payment"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <PlansPayments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/system-config"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <SystemConfig />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/user-activity-logs"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <UserActivityLogs />
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/admin/system-health"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <SystemHealth />
            </ProtectedRoute>
          }
        /> */}
        <Route
          path="/admin/reporting-analytics"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <ReportingandAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/user-communication"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <UserCommunication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute userType={["super_admin"]}>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<_404 />} />
      </Routes>
    </Router>
  );
}

export default App;
