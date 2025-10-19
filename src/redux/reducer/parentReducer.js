import { parentAction } from "../actionType";

const initialState = {
  loader: false,
  parentList: [],
  parentDetail: {},
  studentList:[]
};
export default function parent(state = initialState, { type, payload }) {
  switch (type) {
    case parentAction.GET_PARENT_INITIATE: {
      return {
        ...state,
        loader: true,
        parentList: [],
      };
    }
    case parentAction.GET_PARENT_SUCCESS: {
      return {
        ...state,
        loader: false,
        parentList: payload,
      };
    }
    case parentAction.GET_PARENT_FAILURE: {
      return {
        ...state,
        loader: false,
        parentList: [],
      };
    }

    case parentAction.PARENT_DETAIL_INITIATE: {
      return {
        ...state,
        loader: true,
        parentDetail: {},
      };
    }
    case parentAction.PARENT_DETAIL_SUCCESS: {
      return {
        ...state,
        loader: false,
        parentDetail: payload,
      };
    }
    case parentAction.PARENT_DETAIL_FAILURE: {
      return {
        ...state,
        loader: false,
        parentDetail: {},
      };
    }

    case parentAction.PARENT_STUDENT_DETAIL_INITIATE: {
      return {
        ...state,
        loader: true,
        studentList: [],
      };
    }
    case parentAction.PARENT_STUDENT_DETAIL_SUCCESS: {
      return {
        ...state,
        loader: false,
        studentList: payload,
      };
    }
    case parentAction.PARENT_STUDENT_DETAIL_FAILURE: {
      return {
        ...state,
        loader: false,
        studentList: [],
      };
    }

    default:
      return state;
  }
}
