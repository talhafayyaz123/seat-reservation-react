import React, { useState, useEffect, useRef } from "react";
import "./MessagingModule.scss";
import { FaPaperPlane, FaBars, FaPlusCircle, FaEdit } from "react-icons/fa";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import {
  useGetChatUsersQuery,
  useGetMessagesQuery,
  useSendMessageMutation,
  useDeleteMessagesMutation,
  useCreateGroupMutation,
  useGetGroupsQuery,
  useDeleteGroupMutation,
  useGetGroupMessagesQuery,
  useSendGroupMessageMutation,
  useLeaveGroupMutation,
  useRemoveGroupMemberMutation,
  useUpdateGroupMutation
} from "../../store/api/vendor/MessagesSlice";
import { useSelector } from "react-redux";
import { timeAgo } from "../../utils/dateAndTimeConversion";
import { connectSocketWithUserId, socket } from "../../utils/socket.js";
import {
  useGetAllUsersQuery,
} from "../../store/api/userSlice";
import moment from "moment";
import Tabs from "./Tabs";
import GroupConversations from "./GroupConversations";
import { IoCloseSharp } from "react-icons/io5";
import { BiSolidError } from "react-icons/bi";
import GroupMembersOverlay from "./GroupMembersOverlay";

const MessagingModule = () => {
  const [activeTab, setActiveTab] = useState("direct");
  const [message, setMessage] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [activeConversation, setActiveConversation] = useState(null);
  const messagesEndRef = useRef(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [localConversations, setLocalConversations] = useState([]);
  const [selectedMessages, setSelectedMessages] = useState([]);
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupMembers, setGroupMembers] = useState([]);
  const [groupId, setGroupId] = useState(null);
  const [currentChatType, setCurrentChatType] = useState("direct"); // "direct" or "group"
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [leaveGroupId, setLeaveGroupId] = useState(null);
  const [isLeaveLoading, setIsLeaveLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteGroupId, setDeleteGroupId] = useState(null);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  const [showMembersOverlay, setShowMembersOverlay] = useState(false);
  const [membersGroup, setMembersGroup] = useState(null);
  const [removeError, setRemoveError] = useState("");
  const [isRemoveLoading, setIsRemoveLoading] = useState(null);
  const [showEditGroupModal, setShowEditGroupModal] = useState(false);
  const [editGroupData, setEditGroupData] = useState(null);
  const [editGroupName, setEditGroupName] = useState("");
  const [editGroupMembers, setEditGroupMembers] = useState([]);
  const [editGroupLoading, setEditGroupLoading] = useState(false);
  const [editGroupError, setEditGroupError] = useState("");

  const { user: authUser } = useSelector((state) => state.UserReducer);
  const [users, setusers] = useState([]);
  const [groupRelatedUsers, setGroupUsers] = useState([]);
   let role = '';
   if (authUser.role === 'school') {
      role = 'vendor';
   } else if (authUser.role === 'vendor') {
      role = 'school';
   }
  const [pagination, setPagination] = useState({
      limit: 10,
      page: 1,
      role:role,
      email: "",
    });
      const [pagination2, setPagination2] = useState({
      limit: 10,
      page: 1,
      role:authUser.role,
      email: "",
      exclude:true
    });

  // RTK Query hooks with error handling
  const { 
    data: chatUsersData, 
    isLoading: loadingUsers, 
    error: chatUsersError,
    refetch: refetchChatUsers 
  } = useGetChatUsersQuery();
  
  const { 
    data: messagesData, 
    isLoading: loadingMessages, 
    error: messagesError,
    refetch: refetchMessages
  } = useGetMessagesQuery(
    activeConversation,
    { 
      skip: !activeConversation,
      // Add polling or refetch options if needed
      refetchOnMountOrArgChange: true, // Refetch when conversation changes
    }
  );

   const { 
    data: groupsData, 
    isLoading: loadingGroups, 
    error: groupsError,
    refetch: refetchGroups
  } = useGetGroupsQuery();


   // RTK Query hook to fetch group messages
  const {
    data: groupMessagesData,
    isLoading: loadingGroupMessages,
    error: groupMessagesError,
    refetch: refetchGroupMessages,
  } = useGetGroupMessagesQuery(groupId, {
    skip: !groupId,
  });
  
  const [createGroup, { isLoading: creatingGroup }] = useCreateGroupMutation();
  const [sendMessage, { isLoading: sending }] = useSendMessageMutation();
  const [deleteMessages, { isLoading: deleting }] = useDeleteMessagesMutation();
  const [deleteGroup, { isLoading: deletingGroup }] = useDeleteGroupMutation();
  const [sendGroupMessage, { isLoading: sendingGroupMessage }] = useSendGroupMessageMutation();
  const [leaveGroup, { isLoading: sendingLeaveGroup }] = useLeaveGroupMutation();
  const [removeGroupMember, { isLoading: removingMember }] = useRemoveGroupMemberMutation();
  const [updateGroup] = useUpdateGroupMutation();
  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetAllUsersQuery(pagination);
  // Transform chat users for sidebar display

// Call the query again with the updated pagination (including exclude)

  const conversations = chatUsersData?.data?.map((user) => {
   
    // Try to get user name from various sources
    const userName = user.full_name?.trim() 
      ? user.full_name 
      : user.email?.split("@")[0] 
      ? user.email.split("@")[0]
      : `${user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User'} ${user.id}`;

    // Get avatar: initials from full name, or first char of email, or first char of role, or 'U'
    const userAvatar = user.full_name?.trim()
  ? user.full_name.split(" ").map((n) => n[0]).join("").toUpperCase()
  : user.email?.charAt(0)?.toUpperCase()
    || user.role?.charAt(0)?.toUpperCase()
    || "U";
      
    return {
      id: user.id,
      name: userName,
      avatar: userAvatar,
      unread:  user.unseen_count,
      isDelete:  user.is_delete,
      lastMessage: user.last_message || "No messages yet",
      time: user.last_message_time ? timeAgo(user.last_message_time) : "",
      online: user.status === "active",
      lastMessageFromMe: user.last_message_from_user_id === authUser?.id,
    };
  }) || [];

  // Combine backend conversations with locally added ones
  const allConversations = [...conversations, ...localConversations];
      
 // Get messages based on chat type
 const messages = currentChatType === "direct" 
   ? messagesData?.data?.map((msg) => {
       let messageTime = "";
       try {
         const humanTime = timeAgo(msg.created_at);
         messageTime = humanTime || moment(msg.created_at).format("hh:mm A");
       } catch (error) {
         console.error("Time parsing error:", error);
         messageTime = "Just now";
       }
       return {
         id: msg.id,
         sender: msg.sender_name,
         text: msg.content,
         time: messageTime,
         isMe: msg.from_user_id === authUser?.id,
       };
     }) || []
   : groupMessagesData?.data?.map((msg) => {
       let messageTime = "";
       try {
         const humanTime = timeAgo(msg.created_at);
         messageTime = humanTime || moment(msg.created_at).format("hh:mm A");
       } catch (error) {
         console.error("Time parsing error:", error);
         messageTime = "Just now";
       }
       return {
         id: msg.id,
         sender: msg.sender_name,
         text: msg.content,
         time: messageTime,
         isMe: msg.from_user_id === authUser?.id,
        isGroup: 1,
       };
     }) || []; 

  
  // Auto-select first conversation
  useEffect(() => {
    if (!activeConversation && allConversations.length > 0) {
      setActiveConversation(allConversations[0].id);
    }
  }, [allConversations, activeConversation]);

  // Clean up local conversations when they appear in backend
  useEffect(() => {
    if (chatUsersData?.data) {
      const backendUserIds = chatUsersData.data.map(user => user.id);
      setLocalConversations(prev => 
        prev.filter(conv => !backendUserIds.includes(conv.id))
      );
    }
  }, [chatUsersData]);

  useEffect(() => {
      if (isSuccess && data?.data) {
        setusers(data.data.users);
        setPagination((prev) => ({
          ...prev,
          total: data.data.pagination.total,
          page: data.data.pagination.page,
          limit: data.data.pagination.limit,
          totalPages: data.data.pagination.pages,
        }));
      }
    }, [data, isSuccess]);

     
    
  // Handle screen resize for sidebar
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setShowSidebar(true);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


  const { 
  data: groupUsers, 
  isSuccess: isGroupUserSuccess, 
  isLoading: isGroupUserLoading, 
  isError: isGroupUserError 
} = useGetAllUsersQuery(pagination2);

 useEffect(() => {
      if (isGroupUserSuccess && groupUsers?.data) {
        setGroupUsers(groupUsers.data.users);
        setPagination((prev) => ({
          ...prev,
          total: groupUsers.data.pagination.total,
          page: groupUsers.data.pagination.page,
          limit: groupUsers.data.pagination.limit,
          totalPages: groupUsers.data.pagination.pages,
        }));
      }
    }, [groupUsers, isGroupUserSuccess]);
  // Handle conversation selection
  const handleConversationClick = async (conversationId) => {
    setActiveConversation(conversationId);
    setCurrentChatType("direct");
    setGroupId(null); // Clear group ID when switching to direct chat
    if (isMobile) setShowSidebar(false);
    setTimeout(() => {
       refetchChatUsers();
    }, 3000);
   
    // Refetch messages for the selected conversation
    /* try {
      await refetchMessages();
    } catch (error) {
      console.error("Error refetching messages:", error);
    } */
  };

  // Handle conversation selection
  const handleGroupConversationClick = async (groupId) => {
    setGroupId(groupId);
    setCurrentChatType("group");
    setActiveConversation(groupId);
  };

  // Filter users to only show those not already in conversations
  const conversationUserIds = allConversations.map((c) => String(c.id));
  const availableUsers = users.filter((user) => 
    !conversationUserIds.includes(String(user.id)) && 
    user.id !== authUser?.id // Exclude current user
  );

  // Add this function to handle user selection from modal
  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setActiveConversation(user.id);
    setShowUserModal(false);
    
    // Add the selected user to local conversations list
    const newConversation = {
      id: user.id,
      name: user.full_name?.trim() ? user.full_name 
      : user.email?.split("@")[0] || "",
       avatar: user.full_name?.trim()
      ? user.full_name.split(" ").map((n) => n[0]).join("").toUpperCase()
      : user.email?.charAt(0).toUpperCase() || "?",
      unread: 0,
      lastMessage: "No messages yet",
      time: "",
       online: user.status === 'active',
      lastMessageFromMe: false,
    };
    
    // Check if user is already in conversations (from backend)
    const isAlreadyInBackend = conversations.some(conv => conv.id === user.id);
    
    // Only add to local conversations if not already in backend conversations
    if (!isAlreadyInBackend) {
      setLocalConversations(prev => [...prev, newConversation]);
    }
    
    // Refetch chat users to update the conversations list
    refetchChatUsers();
  };

  // Update handleSend to handle both direct and group messages
  const handleSend = async () => {
    if (message.trim() && activeConversation && authUser?.id) {
      const messageToSend = message;
      setMessage("");
      
      try {
        if (currentChatType === "direct" && selectedUser) {
          // Send direct message
          await sendMessage({
            from_user_id: authUser.id,
            to_user_id: activeConversation,
            content: messageToSend,
            type: "text",
          }).unwrap();
          
          if (socket.connected) {
            socket.emit("message_sent", {
              to_user_id: activeConversation,
              conversation_id: activeConversation,
              from_user_id: authUser.id,
            });
          }
          refetchChatUsers();
          refetchMessages();
        } else if (currentChatType === "group" && groupId) {
          // Send group message
          await sendGroupMessage({
            group_id: groupId,
            content: messageToSend,
          }).unwrap();
          
          if (socket.connected) {
            socket.emit("group_message_sent", {
              group_id: groupId,
              from_user_id: authUser.id,
            });
          }
          refetchGroups();
          refetchGroupMessages();
        }
      } catch (error) {
        console.error("Error sending message:", error);
        setMessage(messageToSend); // Restore message if failed
      }
    }
  };

  // Handle message selection for deletion
  const handleMessageSelect = (messageId) => {
    setSelectedMessages(prev => {
      if (prev.includes(messageId)) {
        return prev.filter(id => id !== messageId);
      } else {
        return [...prev, messageId];
      }
    });
  };

  // Handle select all messages
  const handleSelectAll = () => {
    if (selectedMessages.length === messages.length) {
      // If all messages are selected, deselect all
      setSelectedMessages([]);
    } else {
      // Select all messages
      const allMessageIds = messages.map(msg => msg.id);
      setSelectedMessages(allMessageIds);
    }
  };

  // Check if all messages are selected
  const isAllSelected = messages.length > 0 && selectedMessages.length === messages.length;

  // Handle delete selected messages
  const handleDeleteMessages = async () => {
    if (selectedMessages.length === 0) return;
    
    try {
      await deleteMessages({ message_ids: selectedMessages }).unwrap();
      setSelectedMessages([]);
      setIsDeleteMode(false);
      
      // Refetch messages based on chat type
      if (currentChatType === "direct") {
        refetchMessages();
      } else {
        refetchGroupMessages();
      }
      
      // Show success message
      console.log("Messages deleted successfully");
    } catch (error) {
      console.error("Error deleting messages:", error);
      // Show error message
    }
  };

  // Toggle delete mode
  const toggleDeleteMode = () => {
    setIsDeleteMode(!isDeleteMode);
    if (isDeleteMode) {
      setSelectedMessages([]);
    }
  };

  const handleCreateGroup = async () => {
    try {
      await createGroup({
        name: groupName,
        members: groupMembers,
      }).unwrap();
      setShowCreateGroupModal(false);
      setGroupName("");
      setGroupMembers([]);
      setActiveTab("groups");
      // Optionally: refetch group list or show a success message
    } catch (err) {
      console.error("Failed to create group", err);
    }
  };

  const handleDeleteGroup = async (groupId) => {
    try {
      await deleteGroup({ group_id: groupId }).unwrap();
      // If the deleted group was the active conversation, clear it
      if (activeConversation === groupId) {
        setActiveConversation(null);
        setSelectedUser(null);
      }
      refetchGroups();
      // Optionally: show success message
      console.log("Group deleted successfully");
    } catch (err) {
      // Optionally: show error message (e.g., toast)
      console.error("Failed to delete group", err);
    }
  };

  const handleEditGroup = (group) => {
    setEditGroupData(group);
    setEditGroupName(group.name);
    // Exclude current user from members list
    const memberIds = (group.members || []).filter(m => m.user_id !== authUser?.id  && m.is_delete === 0).map(m => m.user_id.toString());
    setEditGroupMembers(memberIds);
    setShowEditGroupModal(true);
    setEditGroupError("");
  };


    useEffect(() => {
      if (authUser && (authUser.id || authUser._id)) {
        connectSocketWithUserId(authUser.id || authUser._id);
        const onConnect = () => {
          console.log("Socket ID:", socket.id, "Connected:", socket.connected);
        };
    
        socket.on("connect", onConnect);
    
        // If already connected (hot reload), call handler immediately
        if (socket.connected) {
          onConnect();
        }
        // Cleanup: remove connect listener and any others
        return () => {
          socket.off("connect", onConnect);
        };
      }
    }, [socket, authUser]); 


   useEffect(() => {
    const handleNewMessage = ({ from_user_id }) => {
      if (currentChatType === "direct" && from_user_id === activeConversation) {
        refetchMessages(); 
      }
     setTimeout(() => {
       refetchChatUsers();
    }, 3000);
    
    };

    const handleNewGroupMessage = ({ group_id,from_user_id }) => {
      
      if (currentChatType === "group" && group_id === activeConversation) {
        refetchGroupMessages();
      }
      refetchGroups();
    };

     const handleGroupMemnberRemoved = ({ group_id,from_user_id }) => {
      
      if (currentChatType === "group" && group_id === activeConversation) {
        refetchGroups();
      }
     
    };

    socket.on("message_received_notification", handleNewMessage);
    socket.on("group_message_received_notification", handleNewGroupMessage);
    socket.on("group_member_removed_notification", handleGroupMemnberRemoved);

    return () => {
      socket.off("message_received_notification", handleNewMessage);
      socket.off("group_message_received_notification", handleNewGroupMessage);
      socket.off("handleGroupMemnberRemoved", handleGroupMemnberRemoved);
    };
  }, [activeConversation, currentChatType, refetchMessages, refetchGroupMessages, refetchChatUsers, refetchGroups]);

  const removeMemberSocket=(groupId, userId) => {
  
   if (socket.connected) {
    socket.emit("group_member_remove", {
      group_id: groupId,
      from_user_id: authUser.id,
    });
  }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Get current conversation based on chat type
  const currentConversation = currentChatType === "direct" 
    ? allConversations.find((c) => c.id === activeConversation)
    : groupsData?.data?.find((g) => g.id === activeConversation);
    
  // Check if the current user is deleted from the active group
  const isUserDeleted = currentChatType === "group" && currentConversation 
    ? currentConversation.members?.find(
        (member) => member.user_id === authUser?.id
      )?.is_delete === 1
    : false;
      

        // Error states
  if (chatUsersError) {
    return (
      <div className="error-container">
        <h3>Error loading conversations</h3>
        <p>{chatUsersError.message || "Something went wrong"}</p>
        <button onClick={() => refetchChatUsers()}>Retry</button>
      </div>
    );
  }

  if (loadingUsers) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading conversations...</p>
      </div>
    );
  }

  return (
    <div className={`messaging-app ${isMobile ? "mobile" : ""}`}>
      {/* Mobile Header */}
      {isMobile && currentConversation && (
        <div className="mobile-header">
          <button className="menu-button" onClick={() => setShowSidebar(!showSidebar)}>
            <FaBars />
          </button>
          <div className="current-chat-info">
            <div className="avatar">{currentConversation.avatar}</div>
            <div>
              <h3>
                {currentConversation.name}
                {currentChatType === "group" && (
                  <span className="badge bg-primary ms-2" style={{ fontSize: '0.7em' }}>
                    Group
                  </span>
                )}
              </h3>
              
              <small className="text-muted">
                {currentChatType === "direct" 
                  ? (currentConversation.online ? "Online" : "Offline")
                  : `${currentConversation.members?.length || 0} members`
                }
              </small>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${showSidebar ? "visible" : ""}`}>
        <div className="user-profile">
          <div className="avatar">{authUser?.full_name?.charAt(0) || "U"}</div>
          <div className="user-info">
            <h3>{authUser?.full_name || "Unknown"}</h3>
            <span className="status online">Online</span>
          </div>
          {users.length > 0 && (
            <div className="add-user-section d-flex align-items-right">
              <span style={{ marginRight: 8 }}>
                {authUser?.role === "school"
                  ? " Vendors"
                  : authUser?.role === "vendor"
                  ? " Schools"
                  : authUser?.role === "admin"
                  ? " User"
                  : " User"}
              </span>
              <FaPlusCircle
                style={{ cursor: "pointer", fontSize: 22 }}
                onClick={() => setShowUserModal(true)}
                title="Add User"
              />
            </div>
          )}
        </div>

       <Tabs activeTab={activeTab} setActiveTab={setActiveTab} onAddGroup={() => setShowCreateGroupModal(true)} />

      {activeTab === "direct" && (   
        <div className="conversation-list">
            {allConversations.length === 0 ? (
              <div className="empty-state">
                <p>No conversations yet</p>
                <small>Start a conversation to see it here</small>
              </div>
            ) : (
              allConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`conversation ${
                    activeConversation === conversation.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelectedUser({ id: conversation.id, full_name: conversation.name });
                    handleConversationClick(conversation.id);
                  }}
                >
                  <div className="avatar">{conversation.avatar}</div>
                  <div className="conversation-info">
                    <div className="name-status">
                      <h4>{conversation.name}</h4>
                      {conversation.online && <span className="online-dot"></span>}
                    </div>
                    <p className="last-message">
                      {conversation.lastMessageFromMe ? "You: " : ""}
                      {conversation.lastMessage}
                    </p>
                      <div className="message-meta">
                    <span className="time">{conversation.time}</span>
                    {conversation.unread > 0 && (
                      <span className="unread-count">{conversation.unread}</span>
                    )}
                  </div>
                  </div>
                  
                </div>
              ))
            )}
          </div>  
        )}
        {activeTab === "groups" && showMembersOverlay && membersGroup && (
          <GroupMembersOverlay
            group={membersGroup}
            authUser={authUser}
            onClose={() => setShowMembersOverlay(false)}
            onRemove={async (userId) => {
              setIsRemoveLoading(userId);
              setRemoveError("");
              try {
                 await removeGroupMember({ group_id: membersGroup.id, user_id: userId }).unwrap();
                setMembersGroup(prev => ({
                  ...prev,
                  members: prev.members.filter(m => m.user_id !== userId)
                })); 
                removeMemberSocket(membersGroup.id, userId);
              } catch (err) {
                setRemoveError("Failed to remove member. Please try again.");
              }
              setIsRemoveLoading(null);
            }}
            isRemoveLoading={isRemoveLoading}
            removeError={removeError}
          />
        )}
        {activeTab === "groups" && !showMembersOverlay && (
          <GroupConversations
            allGroups={groupsData?.data || []}
            activeConversation={activeConversation}
            setSelectedUser={setSelectedUser}
            handleConversationClick={handleGroupConversationClick}
            onDeleteGroup={handleDeleteGroup}
            isDeletingGroup={deletingGroup}
            authUser={authUser}
            leaveGroup={leaveGroup}
            refetchGroups={refetchGroups}
            onLeaveGroupClick={(groupId) => {
              setLeaveGroupId(groupId);
              setShowLeaveModal(true);
            }}
            onDeleteGroupClick={(groupId) => {
              setDeleteGroupId(groupId);
              setShowDeleteModal(true);
            }}
            onEditGroup={handleEditGroup}
          />
        )}
      </div>

      {/* Main Chat Area */}
      <div className="chat-area">
        {!isMobile && (
          <div className="chat-header d-flex align-items-center justify-content-between">
            <div className="user-info d-flex align-items-center">
              {currentConversation && <div className="avatar">{currentConversation.avatar}</div>}
              {currentConversation && (
                <div>
                  <h3>
                    {currentConversation.name}
                    {currentChatType === "group" && (
                      <><span className="badge bg-primary ms-2" style={{ fontSize: '0.7em' }}>
                        Group
                      </span>
                        {/* {currentConversation.created_by === authUser?.id && (
                          <span
                            className="badge status ms-2"
                            style={{
                              fontSize: '0.7em',
                              textDecoration: 'underline',
                              cursor: 'pointer',
                            }}
                            onClick={() => {
                              setMembersGroup(currentConversation);
                              setShowMembersOverlay(true);
                              setRemoveError("");
                            }}
                          >
                            Settings
                          </span>
                        )} */}
                      </>
                    )}
                  </h3>
                  {currentChatType === "group" ? (
                    <p
                      className="status"
                      style={{
                      cursor:
                        currentConversation.created_by === authUser?.id
                          ? "pointer"
                          : "not-allowed",
                      textDecoration:
                        currentConversation.created_by === authUser?.id
                          ? "underline"
                          : "none",
                      color:
                        currentConversation.created_by === authUser?.id
                          ? undefined
                          : "#aaa"
                    }}
                      onClick={() => {
                        if (currentConversation.created_by === authUser?.id) {
                        setMembersGroup(currentConversation);
                        setShowMembersOverlay(true);
                        setRemoveError("");
                      }
                      }}
                      title={
                      currentConversation.created_by === authUser?.id
                        ? "Show group members"
                        : ""
                    }
                    >
                      {currentConversation.members?.length || 0} members
                    </p>
                  ) : (
                    <p className="status">
                      {currentConversation.online ? "Online" : "Offline"}
                    </p>
                  )}
                </div>
              )}
            </div>
            <div className="chat-actions d-flex align-items-center gap-2">
              {currentConversation && (
                <>
                  {currentChatType === "direct" && (
                    <button
                      className={`btn btn-sm ${isDeleteMode ? 'btn-danger' : 'btn-outline-secondary'}`}
                      onClick={toggleDeleteMode}
                      title={isDeleteMode ? "Cancel Delete" : "Delete Messages"}
                    >
                      <i className={`fas ${isDeleteMode ? 'fa-times' : 'fa-trash'}`}></i>
                    </button>
                  )}
                  {isDeleteMode && (
                    <div className="select-all-container d-flex align-items-center gap-2">
                      <div className="form-check d-flex align-items-center">
                        <input
                          type="checkbox"
                          className="form-check-input me-2"
                          checked={isAllSelected}
                          onChange={handleSelectAll}
                          id="selectAllMessages"
                          style={{ cursor: "pointer" }}
                        />
                        <label 
                          className="form-check-label small" 
                          htmlFor="selectAllMessages"
                          style={{ cursor: "pointer", fontSize: "12px", color: "#6c757d" }}
                        >
                          Select All ({messages.length})
                        </label>
                      </div>
                    </div>
                  )}
                  {isDeleteMode && selectedMessages.length > 0 && (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={handleDeleteMessages}
                      disabled={deleting}
                      title={`Delete ${selectedMessages.length} message(s)`}
                    >
                      {deleting ? (
                        <i className="fas fa-spinner fa-spin"></i>
                      ) : (
                        <i className="fas fa-trash"></i>
                      )}
                      <span className="ms-1">Delete ({selectedMessages.length})</span>
                    </button>
                  )}
                </>
              )}
             
            </div>
          </div>
        )}
        {/* User Selection Modal */}
        <Modal show={showUserModal} onHide={() => setShowUserModal(false)} centered size="md">
          <Modal.Header closeButton className="border-0 pb-0">
            <Modal.Title className="fw-bold">
              {authUser?.role === "school"
                ? "Select Vendor"
                : authUser?.role === "vendor"
                ? "Select School"
                : authUser?.role === "admin"
                ? "Select User"
                : "Select User"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="pt-0">
            {isLoading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2 text-muted">Loading users...</p>
              </div>
            ) : isError ? (
              <div className="text-center py-4">
                <div className="text-danger mb-2">
                  <i className="fas fa-exclamation-triangle"></i>
                </div>
                <p className="text-muted">Error loading users</p>
                <Button variant="outline-primary" size="sm" onClick={() => window.location.reload()}>
                  Retry
                </Button>
              </div>
            ) : (
              <>
                {availableUsers && availableUsers.length > 0 ? (
                  <div className="user-list-container">
                    {availableUsers.map((user) => (
                      <div
                        key={user.id}
                        className="user-item d-flex align-items-center p-3 border-bottom"
                        style={{ 
                          cursor: "pointer",
                          transition: "background-color 0.2s ease"
                        }}
                        onClick={() => handleUserSelect(user)}
                        onMouseEnter={(e) => e.target.closest('.user-item').style.backgroundColor = '#f8f9fa'}
                        onMouseLeave={(e) => e.target.closest('.user-item').style.backgroundColor = 'transparent'}
                      >
                        <div className="user-avatar me-3">
                          <div 
                            className="avatar-circle d-flex align-items-center justify-content-center"
                            style={{
                              width: '48px',
                              height: '48px',
                              borderRadius: '50%',
                              backgroundColor: '#007bff',
                              color: 'white',
                              fontSize: '18px',
                              fontWeight: 'bold'
                            }}
                          >
                            {user.full_name?.trim()
                              ? user.full_name.split(" ").map((n) => n[0]).join("").toUpperCase()
                              : (user.email?.charAt(0) || user.role?.charAt(0) || "U").toUpperCase()}
                          </div>
                        </div>
                        <div className="user-details flex-grow-1">
                          <div className="user-name fw-semibold mb-1">
                            {user.full_name?.trim() 
                              ? user.full_name 
                              : user.email?.split("@")[0] 
                              ? user.email.split("@")[0]
                              : `${user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User'} ${user.id}`}
                          </div>
                          <div className="user-email text-muted small">
                            {user.email || `${user.role || 'User'} ID: ${user.id}`}
                          </div>
                          <div className="user-role mt-1">
                            <span 
                              className="badge rounded-pill"
                              style={{
                                backgroundColor: user.role === 'vendor' ? '#28a745' : 
                                               user.role === 'school' ? '#007bff' : 
                                               user.role === 'admin' ? '#dc3545' : '#6c757d',
                                fontSize: '10px',
                                padding: '4px 8px'
                              }}
                            >
                              {user.role?.charAt(0).toUpperCase() + user.role?.slice(1) || 'User'}
                            </span>
                          </div>
                        </div>
                        <div className="user-action">
                          <i className="fas fa-plus text-muted"></i>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <div className="text-muted mb-3">
                      <i className="fas fa-users" style={{ fontSize: '48px' }}></i>
                    </div>
                    <h6 className="text-muted">No users available</h6>
                    <p className="text-muted small">All users are already in your conversations</p>
                  </div>
                )}
              </>
            )}
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0">
            <Button variant="secondary" onClick={() => setShowUserModal(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
        {/* Create Group Modal */}
        <Modal show={showCreateGroupModal} onHide={() => setShowCreateGroupModal(false)} centered size="md" className="group-modal">
          <Modal.Header closeButton>
            <Modal.Title>Create New Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form>
              <div className="mb-3">
                <label htmlFor="groupName" className="form-label">Group Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="groupName"
                  value={groupName}
                  onChange={e => setGroupName(e.target.value)}
                  placeholder="Enter group name"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="groupMembers" className="form-label">Group Members</label>
                <select
                  multiple
                  className="form-control"
                  id="groupMembers"
                  value={groupMembers}
                  onChange={e => setGroupMembers(Array.from(e.target.selectedOptions, option => option.value))}
                >
                  {groupRelatedUsers && groupRelatedUsers?.map(user => (
                    <option key={user.id} value={user.id}>{user.full_name || user.email} ({user?.role}) </option>
                  ))}
                </select>
                <small className="form-text text-muted">Hold Ctrl (Windows) or Cmd (Mac) to select multiple members.</small>
              </div>
            </form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCreateGroupModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateGroup} disabled={!groupName || groupMembers.length === 0 || creatingGroup}>
              {creatingGroup ? "Creating..." : "Add Group"}
            </Button>
          </Modal.Footer>
        </Modal>
        {/* Leave Group Confirmation Modal */}
        <Modal show={showLeaveModal} onHide={() => setShowLeaveModal(false)}>
          <Button className="closePopup" onClick={() => setShowLeaveModal(false)}>
            <IoCloseSharp />
          </Button>
          <div className="popupBox p-3 p-md-5">
            <div>
              <div className="text-center mb-3 errorIcon">
                <BiSolidError />
              </div>
              <div className="text-center mb-4 deleteHd">
                Are you sure you want to leave this group?
              </div>
              <div className="text-center">
                <Button
                  className="smallBtn cancel me-3"
                  onClick={() => setShowLeaveModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="smallBtn auto"
                  onClick={async () => {
                    setIsLeaveLoading(true);
                    try {
                      await leaveGroup({ group_id: leaveGroupId });
                      refetchGroups();
                      setShowLeaveModal(false);
                    } catch (err) {
                      // Optionally show error
                    }
                    setIsLeaveLoading(false);
                  }}
                  disabled={isLeaveLoading}
                >
                  {isLeaveLoading ? (
                    <div className="spinner-border" role="status">
                      <span className="sr-only p-0"></span>
                    </div>
                  ) : (
                    "Leave"
                  )}
                </Button>
              </div>
            </div>
          </div>
        </Modal>
        {/* Delete Group Confirmation Modal */}
        <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
          <Button className="closePopup" onClick={() => setShowDeleteModal(false)}>
            <IoCloseSharp />
          </Button>
          <div className="popupBox p-3 p-md-5">
            <div>
              <div className="text-center mb-3 errorIcon">
                <BiSolidError />
              </div>
              <div className="text-center mb-4 deleteHd">
                Are you sure you want to delete this group?
              </div>
              <div className="text-center">
                <Button
                  className="smallBtn cancel me-3"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="smallBtn auto"
                  onClick={async () => {
                    setIsDeleteLoading(true);
                    try {
                      await handleDeleteGroup(deleteGroupId);
                      setShowDeleteModal(false);
                    } catch (err) {
                      // Optionally show error
                    }
                    setIsDeleteLoading(false);
                  }}
                  disabled={isDeleteLoading}
                >
                  {isDeleteLoading ? (
                    <div className="spinner-border" role="status">
                      <span className="sr-only p-0"></span>
                    </div>
                  ) : (
                    "Delete"
                  )}
                </Button>
              </div>
            </div>
          </div>
        </Modal>
        {/* Edit Group Modal */}
        <Modal show={showEditGroupModal} onHide={() => setShowEditGroupModal(false)} centered size="md" className="group-modal">
          <Modal.Header closeButton>
            <Modal.Title>Edit Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form>
              <div className="mb-3">
                <label htmlFor="editGroupName" className="form-label">Group Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="editGroupName"
                  value={editGroupName}
                  onChange={e => setEditGroupName(e.target.value)}
                  placeholder="Enter group name"
                />
              </div>
             
              <div className="mb-3">
                <label htmlFor="editGroupMembers" className="form-label">Group Members</label>
                <select
                  multiple
                  className="form-control"
                  id="editGroupMembers"
                  value={editGroupMembers}
                  onChange={e => setEditGroupMembers(Array.from(e.target.selectedOptions, option => option.value))}
                >
                  {groupRelatedUsers && groupRelatedUsers.filter(user => user.id !== authUser?.id).map(user => {
                      const isMember = (editGroupData?.members || []).some(m => m.user_id === user.id && m.is_delete === 0);
                    return (
                      <option
                        key={user.id}
                        value={user.id}
                        selected={isMember}
                      >
                        {user.full_name || user.email} ({user?.role})
                      </option>
                    );
                  })}
                </select>
                <small className="form-text text-muted">Already-in-group members are selected and disabled. You can add more.</small>
              </div>
            </form>
            {editGroupError && <div className="alert alert-danger mt-2">{editGroupError}</div>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditGroupModal(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={async () => {
                setEditGroupLoading(true);
                setEditGroupError("");
                try {
                  await updateGroup({
                    group_id: editGroupData.id,
                    name: editGroupName,
                    members: editGroupMembers.map(id => parseInt(id, 10)),
                  });
                  setShowEditGroupModal(false);
                  refetchGroups();
                   if (socket.connected) {
                  socket.emit("group_member_remove", {
                    group_id: editGroupData.id,
                    from_user_id: authUser.id,
                  });
                }
                } catch (err) {
                  setEditGroupError("Failed to update group. Please try again.");
                }
                setEditGroupLoading(false);
              }}
              disabled={!editGroupName || editGroupMembers.length === 0 || editGroupLoading}
            >
              {editGroupLoading ? "Updating..." : "Save Changes"}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="messages-container">
          {!currentConversation ? (
            <div className="no-conversation">
              <p>Select a conversation to start messaging</p>
            </div>
          ) : (currentChatType === "direct" ? loadingMessages : loadingGroupMessages) ? (
            <div className="loading-messages">
              <div className="loading-spinner"></div>
              <p>Loading messages...</p>
            </div>
          ) : (currentChatType === "direct" ? messagesError : groupMessagesError) ? (
            <div className="error-messages">
              <p>Error loading messages: {(currentChatType === "direct" ? messagesError : groupMessagesError).message}</p>
              <button onClick={() => currentChatType === "direct" ? refetchMessages() : refetchGroupMessages()}>Retry</button>
            </div>
          ) : (
            <>
              {messages.length === 0 ? (
                <div className="empty-messages">
                  <p>No messages yet</p>
                  <small>Start the conversation!</small>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`message ${message.isMe ? "sent" : "received"}`}
                  >
                    {isDeleteMode && (
                      <div className="message-checkbox me-2">
                        <input
                          type="checkbox"
                          checked={selectedMessages.includes(message.id)}
                          onChange={() => handleMessageSelect(message.id)}
                          className="form-check-input"
                          style={{ cursor: "pointer" }}
                        />
                      </div>
                    )}
                    <div className="message-content">
                      {/* Show sender name only for received group messages */}
                      {currentChatType === "group" && message.isGroup === 1 && !message.isMe && (
                        <div className="message-sender" style={{ fontWeight: 500, fontSize: 13, marginBottom: 2 }}>
                          {message.sender}
                        </div>
                      )}
                      <div className="message-text">{message.text}</div>
                      <span className="message-time">{message.time}</span>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
        
          
          {currentChatType === "group" && !isUserDeleted && (
            <div className="message-input-container">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  currentConversation 
                    ? `Type your message${currentChatType === "group" ? " to group" : ""}...` 
                    : "Select a conversation to start messaging"
                }
                disabled={sending || !currentConversation || (currentChatType === "direct" && !selectedUser)}
              />
              <button 
                onClick={handleSend} 
                disabled={message.trim() === "" || sending || !currentConversation || (currentChatType === "direct" && !selectedUser)}
                className={sending ? "sending" : ""}
              >
                <FaPaperPlane />
              </button>
            </div>
          )}
          
          {currentChatType === "group" && isUserDeleted && (
            <div className="message-input-container" style={{ 
              backgroundColor: '#f8f9fa', 
              border: '1px solid #dee2e6',
              padding: '15px',
              textAlign: 'center',
              color: '#6c757d'
            }}>
              <p style={{ margin: 0, fontSize: '14px' }}>
                You have been removed from this group. You can no longer send messages.
              </p>
            </div>
          )}

        {currentChatType === "direct" && (
       <div className="message-input-container">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              currentConversation 
                ? `Type your message${currentChatType === "group" ? " to group" : ""}...` 
                : "Select a conversation to start messaging"
            }
            disabled={sending || !currentConversation || (currentChatType === "direct" && !selectedUser)}
          />
          <button 
            onClick={handleSend} 
            disabled={message.trim() === "" || sending || !currentConversation || (currentChatType === "direct" && !selectedUser)}
            className={sending ? "sending" : ""}
          >
            <FaPaperPlane />
          </button>
        </div>
          )}

      </div>
    </div>
  );
};

export default MessagingModule;