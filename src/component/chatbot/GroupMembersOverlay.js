import React from "react";
import { Button } from "react-bootstrap";
import { FaArrowLeft } from "react-icons/fa";

const GroupMembersOverlay = ({ group, authUser, onClose, onRemove, isRemoveLoading, removeError }) => {
  const filteredMembers = group?.members?.filter(member => member.user_id !== authUser?.id) || [];
  
  return (
    <div className="group-members-overlay p-3" style={{ width: '100%', background: '#fff', minHeight: '100vh', position: 'relative' }}>
      <Button className="backBtn" onClick={onClose} style={{ position: 'absolute', top: 10, left: 10, zIndex: 2, background: 'none', border: 'none', color: '#333', fontSize: 22 }}>
        <FaArrowLeft />
      </Button>
      <div className="mb-3 text-center">
        <h5>Group Members</h5>
        <div className="text-muted small">{group?.name}</div>
      </div>
      {removeError && (
        <div className="alert alert-danger text-center">{removeError}</div>
      )}
      <div className="list-group mb-3">
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <div key={member.user_id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{member.full_name || member.email || `User ${member.user_id}`}</span>
             {/*  <Button
                variant="danger"
                size="sm"
                disabled={isRemoveLoading === member.user_id}
                onClick={() => onRemove(member.user_id)}
              >
                {isRemoveLoading === member.user_id ? (
                  <div className="spinner-border spinner-border-sm" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Remove"
                )}
              </Button> */}
            </div>
          ))
        ) : (
          <div className="text-center text-muted">No members found.</div>
        )}
      </div>
    </div>
  );
};

export default GroupMembersOverlay;