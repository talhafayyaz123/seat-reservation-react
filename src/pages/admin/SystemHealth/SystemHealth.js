// import React, { useEffect, useState } from "react";
// import { Alert, Row, Col } from "react-bootstrap";
// import HealthCard from "../../../component/admin/HealthCard";

// const SystemHealth = () => {
//   const [health, setHealth] = useState(null);
//   const [showAlert, setShowAlert] = useState(false);

//   useEffect(() => {
//     // Simulated data fetch (replace with real API)
//     const fetchHealth = () => {
//       const data = {
//         server: { cpu: 72, memory: 83, uptime: "12d 5h" },
//         database: { latency: 120, connections: 90 },
//         errors: { lastHour: 12, last24Hours: 32 },
//       };

//       setHealth(data);
//       setShowAlert(data.server.cpu > 80 || data.errors.lastHour > 10);
//     };

//     fetchHealth();
//     const interval = setInterval(fetchHealth, 60000); // auto-refresh every 60s
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="dbCon SystemConfig">
//       <div className="dbRight">
//         <div className="system-health">
//           {showAlert && (
//             <Alert variant="danger">
//               ⚠️ System is under stress: high CPU usage or error spike detected!
//             </Alert>
//           )}

//           {health && (
//             <Row className="mt-4">
//               <Col md={4}>
//                 <HealthCard title="Server" data={health.server} />
//               </Col>
//               <Col md={4}>
//                 <HealthCard title="Database" data={health.database} />
//               </Col>
//               <Col md={4}>
//                 <HealthCard title="Errors" data={health.errors} />
//               </Col>
//             </Row>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SystemHealth;
