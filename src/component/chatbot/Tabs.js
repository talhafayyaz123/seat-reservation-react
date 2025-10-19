import React from "react";
import { FaPlusCircle } from "react-icons/fa";

const Tabs = ({ activeTab, setActiveTab, onAddGroup }) => (
  <div className="tabs">
    <button
      className={`tab ${activeTab === "direct" ? "active" : ""}`}
      onClick={() => setActiveTab("direct")}
    >
      Chats
    </button>
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <button
        className={`tab ${activeTab === "groups" ? "active" : ""}`}
        onClick={() => setActiveTab("groups")}
        style={{ marginRight: 4 }}
      >
        Groups
      </button>
      <FaPlusCircle
        style={{ cursor: "pointer", fontSize: 18 }}
        onClick={onAddGroup}
        title="Create New Group"
        data-testid="add-group-btn"
      />
    </div>
  </div>
);

export default Tabs; 