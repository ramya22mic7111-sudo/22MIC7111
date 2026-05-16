"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Select, MenuItem } from "@mui/material";

import NotificationCard from "../components/NotificationCard";
import { getNotifications } from "../services/notificationService";

export default function Home() {
  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState("");

  useEffect(() => {
    fetchData();
  }, [type]);

  const fetchData = async () => {
    const res = await getNotifications(1, 20, type);
    setNotifications(res || []);
  };

  return (
    <Container style={{ marginTop: 20 }}>
      <Typography variant="h4">
        Campus Notification System
      </Typography>

      <Select
        value={type}
        onChange={(e) => setType(e.target.value)}
        displayEmpty
        style={{ marginBottom: 20 }}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
      </Select>

      {notifications.map((item, index) => (
        <NotificationCard key={index} item={item} />
      ))}
    </Container>
  );
}