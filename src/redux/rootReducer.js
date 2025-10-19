import { combineReducers } from "redux";
import vehicle from "./reducer/vehicleReducer";
import school from "./reducer/schoolReducer";
import vendor from "./reducer/vendorReducer";
import driver from "./reducer/driverReducer";
import login from "./reducer/loginReducer";
import parent from "./reducer/parentReducer";

const rootReducer = combineReducers({
  vehicle,
  school,
  vendor,
  driver,
  login,
  parent
});

export default rootReducer;
