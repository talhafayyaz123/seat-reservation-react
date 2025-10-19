import React from "react";
import { Tab, Nav } from "react-bootstrap";
import ErrorLog from "../../../component/admin/ErrorLog";
import SubmitTicket from "../../../component/admin/SubmitTicket";
import ContactSupport from "../../../component/admin/ContactSupport";

const Support = () => {
  return (
    <div className="dbCon SystemConfig">
      <div className="dbRight">
        <Tab.Container id="left-tabs-example" defaultActiveKey="logs">
          <Nav variant="pills" className="tabs mb-3">
            <Nav.Item>
              <Nav.Link eventKey="logs">Error Logs</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="ticket">Submit Issue</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="contact">Contact Support</Nav.Link>
            </Nav.Item>
          </Nav>

          <Tab.Content>
            <Tab.Pane eventKey="logs">
              <ErrorLog />
            </Tab.Pane>
            <Tab.Pane eventKey="ticket">
              <SubmitTicket />
            </Tab.Pane>
            <Tab.Pane eventKey="contact">
              <ContactSupport />
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </div>
    </div>
  );
};

export default Support;
