import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Switch,
  FormControlLabel,
  Paper,
  Tabs,
  Tab,
  Alert,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Videocam as CameraIcon,
  Lock as LockIcon,
  LockOpen as UnlockIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Notifications as NotificationsIcon,
  Home as HomeIcon,
  Work as WorkIcon,
  Bed as BedIcon,
} from '@mui/icons-material';
import SecurityPanel from '../components/SecurityPanel';

function Security() {
  const [activeTab, setActiveTab] = useState(0);
  const [securityMode, setSecurityMode] = useState('home');
  const [doors, setDoors] = useState({
    front: { locked: true, status: 'closed' },
    back: { locked: true, status: 'closed' },
    garage: { locked: false, status: 'open' },
    basement: { locked: true, status: 'closed' },
  });

  const securityModes = [
    { key: 'home', name: 'Home', icon: <HomeIcon />, description: 'Standard home security' },
    { key: 'away', name: 'Away', icon: <WorkIcon />, description: 'Enhanced security when away' },
    { key: 'night', name: 'Night', icon: <BedIcon />, description: 'Night mode with motion sensors' },
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'Motion Detected',
      location: 'Backyard',
      time: '2 min ago',
      severity: 'medium',
    },
    {
      id: 2,
      type: 'Door Opened',
      location: 'Front Door',
      time: '5 min ago',
      severity: 'low',
    },
    {
      id: 3,
      type: 'Glass Break',
      location: 'Living Room Window',
      time: '10 min ago',
      severity: 'high',
    },
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSecurityModeChange = (mode) => {
    setSecurityMode(mode);
  };

  const handleDoorToggle = (door) => {
    setDoors(prev => ({
      ...prev,
      [door]: { ...prev[door], locked: !prev[door].locked }
    }));
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Security System
      </Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Overview" />
          <Tab label="Access Control" />
          <Tab label="Alerts & Events" />
          <Tab label="Automation" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <Grid container spacing={3}>
          {/* Security Mode Selection */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Security Mode
                </Typography>
                <Grid container spacing={2}>
                  {securityModes.map((mode) => (
                    <Grid item xs={12} sm={4} key={mode.key}>
                      <Card
                        variant={securityMode === mode.key ? 'outlined' : 'elevation'}
                        sx={{
                          cursor: 'pointer',
                          borderColor: securityMode === mode.key ? 'primary.main' : 'transparent',
                          bgcolor: securityMode === mode.key ? 'primary.light' : 'transparent',
                        }}
                        onClick={() => handleSecurityModeChange(mode.key)}
                      >
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Box sx={{ color: 'primary.main', mb: 1 }}>
                            {mode.icon}
                          </Box>
                          <Typography variant="h6">{mode.name}</Typography>
                          <Typography variant="body2" color="textSecondary">
                            {mode.description}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Quick Status */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  System Status
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <SecurityIcon color="success" />
                  <Typography variant="h5">Armed</Typography>
                </Box>
                <Chip label="All sensors active" color="success" sx={{ mb: 2 }} />
                <Typography variant="body2" color="textSecondary">
                  Last armed: Today 8:00 AM
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Door Status */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Door Status
                </Typography>
                <List dense>
                  {Object.entries(doors).map(([door, status]) => (
                    <ListItem key={door} sx={{ px: 0 }}>
                      <ListItemIcon>
                        {status.locked ? <LockIcon color="success" /> : <UnlockIcon color="warning" />}
                      </ListItemIcon>
                      <ListItemText
                        primary={`${door.charAt(0).toUpperCase() + door.slice(1)} Door`}
                        secondary={`${status.locked ? 'Locked' : 'Unlocked'} • ${status.status}`}
                      />
                      <Button
                        size="small"
                        onClick={() => handleDoorToggle(door)}
                        variant="outlined"
                      >
                        {status.locked ? 'Unlock' : 'Lock'}
                      </Button>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Main Security Panel */}
          <Grid item xs={12}>
            <SecurityPanel />
          </Grid>
        </Grid>
      )}

      {activeTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Access Codes
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircleIcon color="success" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Master Code"
                      secondary="Last used: 2 hours ago"
                    />
                    <Button size="small">Edit</Button>
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircleIcon color="success" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Guest Code"
                      secondary="Last used: 1 day ago"
                    />
                    <Button size="small">Edit</Button>
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Smart Locks
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Auto-lock after 30 seconds"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Lock when leaving home"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="Unlock when approaching"
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recent Alerts
                </Typography>
                <List>
                  {recentAlerts.map((alert) => (
                    <ListItem key={alert.id}>
                      <ListItemIcon>
                        <WarningIcon color={getSeverityColor(alert.severity)} />
                      </ListItemIcon>
                      <ListItemText
                        primary={alert.type}
                        secondary={`${alert.location} • ${alert.time}`}
                      />
                      <Chip
                        label={alert.severity}
                        color={getSeverityColor(alert.severity)}
                        size="small"
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Alert Settings
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Push notifications"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Email alerts"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="SMS alerts"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Sound alerts"
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Automation Rules
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <ScheduleIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Auto-arm at 10 PM"
                      secondary="Every day"
                    />
                    <Switch defaultChecked />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <ScheduleIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Auto-disarm at 7 AM"
                      secondary="Weekdays only"
                    />
                    <Switch defaultChecked />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <ScheduleIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Lock doors at 11 PM"
                      secondary="Every day"
                    />
                    <Switch />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Geofencing
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Auto-arm when leaving"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Auto-disarm when arriving"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="Send notifications"
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default Security; 