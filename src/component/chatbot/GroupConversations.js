import React from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

const GroupConversations = ({ allGroups, activeConversation, setSelectedUser, handleConversationClick, onDeleteGroup, isDeletingGroup, authUser, leaveGroup, refetchGroups, onLeaveGroupClick, onDeleteGroupClick, onEditGroup, onShowMembers }) => (
  <div className="conversation-list">
    {allGroups.length === 0 ? (
      <div className="empty-state">
        <p>No groups yet</p>
        <small>Start a group to see it here</small>
      </div>
    ) : (
      allGroups.map((group) => {
        const isUserDeleted = group.members?.some(m => m.user_id === authUser?.id && m.is_delete === 1);
        const isActive = activeConversation === group.id;
        return (
          <div
            key={group.id}
            className={`conversation ${isActive ? "active" : ""}`}
          >
            <div 
              className="conversation-content"
              onClick={() => {
                setSelectedUser({ id: group.id, full_name: group.name });
                handleConversationClick(group.id);
              }}
            >
              <div className="avatar">{group.avatar}</div>
              <div className="conversation-info">
                <div className="name-status d-flex align-items-center justify-content-between">
                  <span>
                    <h4>{group.name}</h4>
                    {group.online && <span className="online-dot"></span>}
                  </span>
                  {group.created_by === authUser?.id && (
                    <FaEdit
                      style={{ cursor: 'pointer', marginLeft: 8 }}
                      title="Edit Group"
                      onClick={e => {
                        e.stopPropagation();
                        onEditGroup(group);
                      }}
                    />
                  )}
                </div>
              
                <p className="last-message">
                  {group.lastMessageFromMe ? "You: " : ""}
                  {group.lastMessage}
                </p>
              </div>
              <div className="message-meta">
                <span className="time">{group.time}</span>
                {group.unread > 0 && (
                  <span className="unread-count">{group.unread}</span>
                )}
              </div>
            </div>
            {isUserDeleted ? (
              <div className="group-actions">
                <button
                  className="delete-group-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLeaveGroupClick(group.id);
                  }}
                  title="Leave Group"
                >
                  Leave Group
                </button>
              </div>
            ) : group.created_by === authUser?.id &&  (
              <div className="group-actions">
                <button
                  className="delete-group-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteGroupClick(group.id);
                  }}
                  disabled={isDeletingGroup}
                  title="Delete Group"
                >
                  {isDeletingGroup ? (
                    <i className="fas fa-spinner fa-spin"></i>
                  ) : (
                    <FaTrash />
                  )}
                </button>
              </div>
            )}
          </div>
        );
      })
    )}
  </div>
);

export default GroupConversations; 