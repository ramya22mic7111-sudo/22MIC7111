import { Card, CardContent, Typography } from "@mui/material";

export default function NotificationCard({ item }) {
  return (
    <Card style={{ marginBottom: 10 }}>
      <CardContent>
        <Typography variant="h6">{item.title}</Typography>
        <Typography>{item.message}</Typography>
        <Typography variant="caption">
          {item.notification_type}
        </Typography>
      </CardContent>
    </Card>
  );
}