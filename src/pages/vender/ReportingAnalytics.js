import React, { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { saveAs } from "file-saver";
import { Button } from "react-bootstrap";
import { IoSearchSharp } from "react-icons/io5";
import DatePicker from "react-datepicker";
import { FaCalendarAlt } from "react-icons/fa";

// Dummy analytics data
const dummyData = [
  {
    date: "2025-05-01",
    bookings: 20,
    revenue: 200,
    occupancy: 75,
    totalSeats: 100,
  },
  {
    date: "2025-05-02",
    bookings: 35,
    revenue: 400,
    occupancy: 85,
    totalSeats: 100,
  },
  {
    date: "2025-05-03",
    bookings: 15,
    revenue: 170,
    occupancy: 60,
    totalSeats: 100,
  },
  {
    date: "2025-05-04",
    bookings: 25,
    revenue: 300,
    occupancy: 78,
    totalSeats: 100,
  },
  {
    date: "2025-05-05",
    bookings: 40,
    revenue: 500,
    occupancy: 90,
    totalSeats: 100,
  },
].map((entry) => ({
  ...entry,
  seatsUsed: Math.round((entry.occupancy / 100) * entry.totalSeats),
}));

const ReportingAnalytics = () => {
  const [startDate, setStartDate] = useState(new Date("2025-05-01"));
  const [endDate, setEndDate] = useState(new Date("2025-05-05"));

  const filteredData = dummyData.filter((d) => {
    const current = new Date(d.date);
    return current >= startDate && current <= endDate;
  });

  const exportToCSV = () => {
    const csv = [
      ["Date", "Bookings", "Revenue", "Occupancy (%)", "Seats Used"],
      ...filteredData.map((d) => [
        d.date,
        d.bookings,
        d.revenue,
        d.occupancy,
        d.seatsUsed,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "analytics-report.csv");
  };

  return (
    // <div className="p-6 mx-auto bg-gray-50 min-h-screen">
    <div className="dbCon">
      <div className="dbRight">
        <div>
          <div className="d-flex flex-wrap align-items-center justify-content-between">
            {/* Filters */}
            <div className="mb-2 filterBox">
              <ul className="d-flex flex-wrap align-items-center p-0 vehilcleFilter">
                <li>
                  <div className="position-relative">
                    <DatePicker
                      className="form-control"
                      selected={startDate}
                      onChange={(date) => setStartDate(date)}
                      selectsStart
                      startDate={startDate}
                      endDate={endDate}
                      minDate={new Date("2025-01-01")}
                    />{" "}
                    <FaCalendarAlt className="calederIcon" />
                  </div>
                </li>
                <li>
                  <div className="position-relative">
                    <DatePicker
                      className="form-control"
                      selected={endDate}
                      onChange={(date) => setEndDate(date)}
                      selectsEnd
                      startDate={startDate}
                      endDate={endDate}
                      minDate={startDate}
                    />{" "}
                    <FaCalendarAlt className="calederIcon" />
                  </div>
                </li>
              </ul>
            </div>

            <a
              className="addDriver me-2 d-flex align-items-center justify-content-center"
              onClick={exportToCSV}
            >
              Export
            </a>
          </div>

          {/* Revenue Line Chart */}
          <div className="bg-white shadow-md p-4 rounded mb-6">
            <h3 className="text-lg font-semibold mb-2">Revenue Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={filteredData}>
                <CartesianGrid stroke="#ccc" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Booking Bar Chart */}
          <div className="bg-white shadow-md p-4 rounded mb-6">
            <h3 className="text-lg font-semibold mb-2">Bookings Per Day</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={filteredData}>
                <CartesianGrid stroke="#ccc" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="bookings" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Seat Usage Chart */}
          <div className="bg-white shadow-md p-4 rounded mb-6">
            <h3 className="text-lg font-semibold mb-2">
              Seat Usage (Seats Used)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={filteredData}>
                <CartesianGrid stroke="#ccc" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="seatsUsed" fill="#ffc658" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Occupancy Line Chart */}
          <div className="bg-white shadow-md p-4 rounded">
            <h3 className="text-lg font-semibold mb-2">Occupancy Rate (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={filteredData}>
                <CartesianGrid stroke="#ccc" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="occupancy" stroke="#f56c6c" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportingAnalytics;
