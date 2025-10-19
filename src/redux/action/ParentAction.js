import { parentAction } from "../actionType";
import config from "../../config/config";
import axios from "axios";

//-----------------------------------Get Parents ---------------------------------------//

export const getParentInitiate = () => ({
  type: parentAction.GET_PARENT_INITIATE,
});

export const getParentSuccess = (data) => ({
  type: parentAction.GET_PARENT_SUCCESS,
  payload: data,
});

export const getParentFailure = () => ({
  type: parentAction.GET_PARENT_FAILURE,
});

export function getParents(obj) {
  return (dispatch) => {
    dispatch(getParentInitiate());
    const { page, search } = obj
    return new Promise((resolve, reject) =>
      axios
        .get(`${config.Url}school/parents-list?page=${page}`, {
          headers: {
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
        })
        .then((response) => {
          const data = response.data;
          if (response.status && response.status == 200) {
            dispatch(getParentSuccess(data));
          } else {
            dispatch(getParentFailure(data));
          }
          resolve(data);
        })
        .catch((err) => {
          dispatch(getParentFailure(err));
          // reject(err);
        })
    );
  };
}

//-----------------------------------Delete Parent---------------------------------------//

export const deleteParentInitiate = () => ({
  type: parentAction.DELETE_PARENT_INITIATE,
});

export const deleteParentSuccess = (data) => ({
  type: parentAction.DELETE_PARENT_SUCCESS,
  payload: data,
});

export const deleteParentFailure = () => ({
  type: parentAction.DELETE_PARENT_FAILURE,
});

export function deleteParent(payload) {
  return (dispatch) => {
    dispatch(deleteParentInitiate());

    return new Promise((resolve, reject) =>
      axios
        .delete(`${config.Url}school/parents-list`, {
          headers: { Authorization: `Token ${localStorage.getItem("token")}` },
          data: payload,
        })
        .then((response) => {
          const data = response.data;
          if (data.code && data.code == 200) {
            dispatch(deleteParentSuccess(data));
          } else {
            dispatch(deleteParentFailure(data));
          }
          resolve(data);
        })
        .catch((err) => {
          dispatch(deleteParentFailure(err));
          reject(err);
        })
    );
  };
}



// //-----------------------------------Parent Details ---------------------------------------//

export const parentDetailInitiate = () => ({
  type: parentAction.PARENT_DETAIL_INITIATE,
});

export const parentDetailSuccess = (data) => ({
  type: parentAction.PARENT_DETAIL_SUCCESS,
  payload: data,
});

export const parentDetailFailure = () => ({
  type: parentAction.PARENT_DETAIL_FAILURE,
});

export function parentDetails(id) {
  return (dispatch) => {
    dispatch(parentDetailInitiate());
    return new Promise((resolve, reject) =>
      axios
        .get(`${config.Url}school/parent-detail/${id}/`, {
          headers: { Authorization: `Token ${localStorage.getItem("token")}` },
        })
        .then((response) => {
          const data = response.data;
          if (response.status && response.status == 200) {
            dispatch(parentDetailSuccess(data));
          } else {
            dispatch(parentDetailFailure());
          }
          resolve(data);
        })
        .catch((err) => {
          dispatch(parentDetailFailure());
          reject(err);
        })
    );
  };
}


//-----------------------------------Edit Driver---------------------------------------//

export const editParentInitiate = () => ({
  type: parentAction.EDIT_PARENT_INITIATE,
});

export const editParentSuccess = (data) => ({
  type: parentAction.EDIT_PARENT_SUCCESS,
  payload: data,
});

export const editParentFailure = () => ({
  type: parentAction.EDIT_PARENT_FAILURE,
});

export function editParent(payload) {
  return (dispatch) => {
    dispatch(editParentInitiate());
    return new Promise((resolve, reject) =>
      axios
        .patch(`${config.Url}school/parents-list`, payload, {
          headers: {
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
        })
        .then((response) => {
          const data = response.data;
          if (data.code && data.code == 200) {
            dispatch(editParentSuccess(data));
          } else {
            dispatch(editParentFailure(data));
          }
          resolve(data);
        })
        .catch((err) => {
          dispatch(editParentFailure(err));
          reject(err);
        })
    );
  };
}

//----------------------------------- Get Student Data ---------------------------------------//

export const parentStudentDetailInitiate = () => ({
  type: parentAction.PARENT_STUDENT_DETAIL_INITIATE,
});

export const parentStudentDetailSuccess = (data) => ({
  type: parentAction.PARENT_STUDENT_DETAIL_SUCCESS,
  payload: data,
});

export const parentStudentDetailFailure = () => ({
  type: parentAction.PARENT_STUDENT_DETAIL_FAILURE,
});

export function parentStudentDetails(id) {
  return (dispatch) => {
    dispatch(parentStudentDetailInitiate());
    return new Promise((resolve, reject) =>
      axios
        .get(`${config.Url}school/parent/students/${id}/`, {
          headers: { Authorization: `Token ${localStorage.getItem("token")}` },
        })
        .then((response) => {
          const data = response.data;
          if (response.status && response.status == 200) {
            dispatch(parentStudentDetailSuccess(data));
          } else {
            dispatch(parentStudentDetailFailure());
          }
          resolve(data);
        })
        .catch((err) => {
          dispatch(parentStudentDetailFailure());
          reject(err);
        })
    );
  };
}


//-----------------------------------Delete student---------------------------------------//

export const deleteStudentInitiate = () => ({
  type: parentAction.DELETE_STUDENT_INITIATE,
});

export const deleteStudentSuccess = (data) => ({
  type: parentAction.DELETE_STUDENT_SUCCESS,
  payload: data,
});

export const deleteStudentFailure = () => ({
  type: parentAction.DELETE_STUDENT_FAILURE,
});

export function deleteStudent(id, payload) {
  return (dispatch) => {
    dispatch(deleteStudentInitiate());

    return new Promise((resolve, reject) =>
      axios
        .delete(`${config.Url}school/parent/students/${id}/`, {
          headers: { Authorization: `Token ${localStorage.getItem("token")}` },
          data: payload,
        })
        .then((response) => {
          const data = response.data;
          if (data.code && data.code == 200) {
            dispatch(deleteStudentSuccess(data));
          } else {
            dispatch(deleteStudentFailure(data));
          }
          resolve(data);
        })
        .catch((err) => {
          dispatch(deleteStudentFailure(err));
          reject(err);
        })
    );
  };
}

//-----------------------------------Get State ---------------------------------------//


// export const getStateInitiate = () => ({
//   type: driverAction.GET_STATE_INITIATE,
// });
// export const getStateSuccess = (data) => ({
//   type: driverAction.GET_STATE_SUCCESS,
//   payload: data,
// });

// export const getStateFailure = () => ({
//   type: driverAction.GET_STATE_FAILURE,
// });

// export function getStates(id) {
//   return (dispatch) => {
//     dispatch(getStateInitiate());
//     return new Promise((resolve, reject) =>
//       axios
//         .get(`${config.Url}vendor/get-state/${id}`, {
//           headers: {},
//         })
//         .then((response) => {
//           const data = response.data;
//           if (response.status && response.status == 200) {
//             dispatch(getStateSuccess(data));
//           } else {
//             dispatch(getStateFailure(data));
//           }
//           resolve(data);
//         })
//         .catch((err) => {
//           dispatch(getStateFailure(err));
//           reject(err);
//         })
//     );
//   };
// }

// //-----------------------------------vehicle Information ---------------------------------------//

// export const vehicleInformationInitiate = () => ({
//   type: driverAction.VEHICLE_INFORMATION_INITIATE,
// });

// export const vehicleInformationSuccess = (data) => ({
//   type: driverAction.VEHICLE_INFORMATION_SUCCESS,
//   payload: data,
// });

// export const vehicleInformationFailure = () => ({
//   type: driverAction.VEHICLE_INFORMATION_FAILURE,
// });

// export function vehicleInformation(vehicle_status) {
//   return (dispatch) => {
//     dispatch(vehicleInformationInitiate());
//     return new Promise((resolve, reject) =>
//       axios
//         .get(
//           `${config.Url}vendor/vehicle-information?vehicle_status=${vehicle_status}&page=1`,
//           {
//             headers: {
//               Authorization: `Token ${localStorage.getItem("token")}`,
//             },
//           }
//         )
//         .then((response) => {
//           const data = response.data;
//           if (response.status && response.status == 200) {
//             dispatch(vehicleInformationSuccess(data));
//           } else {
//             dispatch(vehicleInformationFailure(data));
//           }
//           resolve(data);
//         })
//         .catch((err) => {
//           dispatch(vehicleInformationFailure(err));
//           reject(err);
//         })
//     );
//   };
// }

// //-----------------------------------vehicle Information ---------------------------------------//

// export const vehicleDropDownInitiate = () => ({
//   type: driverAction.VEHICLE_DROPDOWN_INITIATE,
// });

// export const vehicleDropDownSuccess = (data) => ({
//   type: driverAction.VEHICLE_DROPDOWN_SUCCESS,
//   payload: data,
// });

// export const vehicleDropDownFailure = () => ({
//   type: driverAction.VEHICLE_DROPDOWN_FAILURE,
// });

// export function vehicleDropDown(vehicle_status) {
//   return (dispatch) => {
//     dispatch(vehicleDropDownInitiate());
//     return new Promise((resolve, reject) =>
//       axios
//         .get(
//           `${config.Url}vendor/vehicle-dropdown-data?vehicle_status=${vehicle_status}`,
//           {
//             headers: {
//               Authorization: `Token ${localStorage.getItem("token")}`,
//             },
//           }
//         )
//         .then((response) => {
//           const data = response.data;
//           if (response.status && response.status == 200) {
//             dispatch(vehicleDropDownSuccess(data));
//           } else {
//             dispatch(vehicleDropDownFailure(data));
//           }
//           resolve(data);
//         })
//         .catch((err) => {
//           dispatch(vehicleDropDownFailure(err));
//           reject(err);
//         })
//     );
//   };
// }

// //-----------------------------------Add Driver---------------------------------------//

// export const addDriverInitiate = () => ({
//   type: driverAction.ADD_DRIVER_INITIATE,
// });

// export const addDriverSuccess = (data) => ({
//   type: driverAction.ADD_DRIVER_SUCCESS,
//   payload: data,
// });

// export const addDriverFailure = () => ({
//   type: driverAction.ADD_DRIVER_FAILURE,
// });

// export function addDrivers(payload) {
//   return (dispatch) => {
//     dispatch(addDriverInitiate());
//     return new Promise((resolve, reject) =>
//       axios
//         .post(`${config.Url}vendor/get-create-driver`, payload, {
//           headers: { Authorization: `Token ${localStorage.getItem("token")}` },
//         })
//         .then((response) => {
//           const data = response.data;
//           if (data.code && data.code == 200) {
//             dispatch(addDriverSuccess(data));
//           } else {
//             dispatch(addDriverFailure(data));
//           }
//           resolve(data);
//         })
//         .catch((err) => {
//           dispatch(addDriverFailure(err));
//           reject(err);
//         })
//     );
//   };
// }

// //----------------------------------- Driver List ---------------------------------------//

// export const driverListInitiate = () => ({
//   type: driverAction.DRIVER_LIST_INITIATE,
// });

// export const driverListSuccess = (data) => ({
//   type: driverAction.DRIVER_LIST_SUCCESS,
//   payload: data,
// });

// export const driverListFailure = () => ({
//   type: driverAction.DRIVER_LIST_FAILURE,
// });

// export function driverLists(payload) {
//   return (dispatch) => {
//     dispatch(driverListInitiate());
//     return new Promise((resolve, reject) =>
//       axios
//         .get(
//           `${config.Url}vendor/get-create-driver?search=${payload.search ? payload.search : ""
//           }&shift_type=${payload.shift_type ? payload.shift_type : ""
//           }&duty_status=${payload.duty_status ? payload.duty_status : ""
//           }&page=${payload.page ? payload.page : 1}`,
//           {
//             headers: {
//               Authorization: `Token ${localStorage.getItem("token")}`,
//             },
//           }
//         )
//         .then((response) => {
//           const data = response.data;
//           if (response.status && response.status == 200) {
//             dispatch(driverListSuccess(data));
//           } else {
//             dispatch(driverListFailure(data));
//           }
//           resolve(data);
//         })
//         .catch((err) => {
//           dispatch(driverListFailure(err));
//           reject(err);
//         })
//     );
//   };
// }






