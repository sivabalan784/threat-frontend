import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText,
  AppBar, Toolbar, Typography, IconButton, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, Chip,
  Card, CardContent, Divider, Avatar
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DescriptionIcon from '@mui/icons-material/Description';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import FolderIcon from '@mui/icons-material/Folder';
import LogoutIcon from '@mui/icons-material/Logout';
import BusinessIcon from '@mui/icons-material/Business';

const DRAWER_WIDTH = 240;

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { key: 'documents', label: 'Documents', icon: <DescriptionIcon /> },
  { key: 'employees', label: 'Employee Records', icon: <PeopleIcon /> },
  { key: 'reports', label: 'Reports', icon: <AssessmentIcon /> },
  { key: 'files', label: 'File Storage', icon: <FolderIcon /> },
];

const documents = [
  { id: 'DOC-001', name: 'Q1 2026 Financial Report', type: 'PDF', dept: 'Finance', date: '2026-04-01', status: 'Approved' },
  { id: 'DOC-002', name: 'Employee Handbook v4.2', type: 'DOCX', dept: 'HR', date: '2026-03-15', status: 'Published' },
  { id: 'DOC-003', name: 'IT Security Policy', type: 'PDF', dept: 'IT', date: '2026-02-20', status: 'Under Review' },
  { id: 'DOC-004', name: 'Project Alpha Proposal', type: 'PPTX', dept: 'Engineering', date: '2026-04-10', status: 'Draft' },
  { id: 'DOC-005', name: 'Vendor Contract - CloudServe', type: 'PDF', dept: 'Legal', date: '2026-03-28', status: 'Approved' },
  { id: 'DOC-006', name: 'Annual Compliance Audit', type: 'PDF', dept: 'Compliance', date: '2026-01-15', status: 'Completed' },
];

const employees = [
  { id: 'EMP-1001', name: 'Sarah Mitchell', dept: 'Engineering', title: 'Senior Developer', status: 'Active' },
  { id: 'EMP-1002', name: 'James Chen', dept: 'Finance', title: 'Financial Analyst', status: 'Active' },
  { id: 'EMP-1003', name: 'Maria Garcia', dept: 'HR', title: 'HR Manager', status: 'Active' },
  { id: 'EMP-1004', name: 'Robert Kim', dept: 'IT', title: 'System Administrator', status: 'On Leave' },
  { id: 'EMP-1005', name: 'Emily Johnson', dept: 'Marketing', title: 'Marketing Lead', status: 'Active' },
  { id: 'EMP-1006', name: 'David Brown', dept: 'Engineering', title: 'DevOps Engineer', status: 'Active' },
  { id: 'EMP-1007', name: 'Lisa Wang', dept: 'Legal', title: 'Corporate Counsel', status: 'Active' },
];

const reports = [
  { id: 'RPT-01', name: 'Monthly Sales Summary', period: 'March 2026', generated: '2026-04-02', status: 'Ready' },
  { id: 'RPT-02', name: 'Employee Attendance Report', period: 'Q1 2026', generated: '2026-04-05', status: 'Ready' },
  { id: 'RPT-03', name: 'Server Uptime Report', period: 'March 2026', generated: '2026-04-01', status: 'Ready' },
  { id: 'RPT-04', name: 'Budget Allocation Summary', period: 'FY 2026', generated: '2026-03-30', status: 'Pending' },
  { id: 'RPT-05', name: 'Customer Feedback Analysis', period: 'Q1 2026', generated: '2026-04-08', status: 'Ready' },
];

const files = [
  { name: 'project-specs/', type: 'Folder', size: '—', modified: '2026-04-15' },
  { name: 'meeting-notes/', type: 'Folder', size: '—', modified: '2026-04-12' },
  { name: 'design-assets/', type: 'Folder', size: '—', modified: '2026-04-10' },
  { name: 'onboarding-checklist.pdf', type: 'PDF', size: '2.1 MB', modified: '2026-03-20' },
  { name: 'team-photo-2026.jpg', type: 'Image', size: '4.8 MB', modified: '2026-02-14' },
  { name: 'server-config-backup.zip', type: 'Archive', size: '156 MB', modified: '2026-04-01' },
];

function getStatusColor(status) {
  const map = {
    'Approved': 'success', 'Published': 'success', 'Completed': 'success', 'Ready': 'success', 'Active': 'success',
    'Under Review': 'warning', 'Draft': 'default', 'Pending': 'warning', 'On Leave': 'info',
  };
  return map[status] || 'default';
}

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  let auth = {};
  try { auth = JSON.parse(sessionStorage.getItem('auth') || '{}'); } catch {}

  const handleLogout = () => {
    sessionStorage.removeItem('auth');
    navigate('/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'documents':
        return (
          <Box>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>Documents</Typography>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#fafafa' }}>
                    <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Document Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {documents.map(doc => (
                    <TableRow key={doc.id} hover>
                      <TableCell>{doc.id}</TableCell>
                      <TableCell>{doc.name}</TableCell>
                      <TableCell>{doc.type}</TableCell>
                      <TableCell>{doc.dept}</TableCell>
                      <TableCell>{doc.date}</TableCell>
                      <TableCell><Chip label={doc.status} size="small" color={getStatusColor(doc.status)} variant="outlined" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      case 'employees':
        return (
          <Box>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>Employee Records</Typography>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#fafafa' }}>
                    <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employees.map(emp => (
                    <TableRow key={emp.id} hover>
                      <TableCell>{emp.id}</TableCell>
                      <TableCell>{emp.name}</TableCell>
                      <TableCell>{emp.dept}</TableCell>
                      <TableCell>{emp.title}</TableCell>
                      <TableCell><Chip label={emp.status} size="small" color={getStatusColor(emp.status)} variant="outlined" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      case 'reports':
        return (
          <Box>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>Reports</Typography>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#fafafa' }}>
                    <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Report Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Period</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Generated</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reports.map(rpt => (
                    <TableRow key={rpt.id} hover>
                      <TableCell>{rpt.id}</TableCell>
                      <TableCell>{rpt.name}</TableCell>
                      <TableCell>{rpt.period}</TableCell>
                      <TableCell>{rpt.generated}</TableCell>
                      <TableCell><Chip label={rpt.status} size="small" color={getStatusColor(rpt.status)} variant="outlined" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      case 'files':
        return (
          <Box>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>File Storage</Typography>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#fafafa' }}>
                    <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Size</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Modified</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {files.map((f, i) => (
                    <TableRow key={i} hover>
                      <TableCell sx={{ fontFamily: f.type === 'Folder' ? 'inherit' : 'monospace' }}>
                        {f.type === 'Folder' ? '📁 ' : '📄 '}{f.name}
                      </TableCell>
                      <TableCell>{f.type}</TableCell>
                      <TableCell>{f.size}</TableCell>
                      <TableCell>{f.modified}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      default: // dashboard
        return (
          <Box>
            <Typography variant="h5" fontWeight={600} sx={{ mb: 1 }}>
              Welcome back, {auth.name || auth.email || 'User'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Company Internal Portal — {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 2, mb: 3 }}>
              {[
                { label: 'Documents', value: documents.length, color: '#1976d2' },
                { label: 'Employees', value: employees.length, color: '#2e7d32' },
                { label: 'Reports', value: reports.length, color: '#ed6c02' },
                { label: 'Files', value: files.length, color: '#9c27b0' },
              ].map(card => (
                <Card key={card.label} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">{card.label}</Typography>
                    <Typography variant="h4" fontWeight={700} sx={{ color: card.color }}>{card.value}</Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>Recent Documents</Typography>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#fafafa' }}>
                    <TableCell sx={{ fontWeight: 600 }}>Document</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {documents.slice(0, 4).map(doc => (
                    <TableRow key={doc.id} hover>
                      <TableCell>{doc.name}</TableCell>
                      <TableCell>{doc.dept}</TableCell>
                      <TableCell>{doc.date}</TableCell>
                      <TableCell><Chip label={doc.status} size="small" color={getStatusColor(doc.status)} variant="outlined" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH, boxSizing: 'border-box',
            bgcolor: '#fff', borderRight: '1px solid #e0e0e0'
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <BusinessIcon sx={{ color: '#1976d2' }} />
          <Typography variant="subtitle1" fontWeight={700} noWrap>AcmeCorp Portal</Typography>
        </Box>
        <Divider />
        <List sx={{ px: 1 }}>
          {navItems.map(item => (
            <ListItemButton
              key={item.key}
              selected={activeTab === item.key}
              onClick={() => setActiveTab(item.key)}
              sx={{
                borderRadius: 1, mb: 0.5,
                '&.Mui-selected': { bgcolor: '#e3f2fd', color: '#1976d2' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: activeTab === item.key ? '#1976d2' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14 }} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ flexGrow: 1 }} />
        <Divider />
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: '#1976d2', fontSize: 14 }}>
              {(auth.name || 'U')[0]}
            </Avatar>
            <Box>
              <Typography variant="body2" fontWeight={600} noWrap>{auth.name || auth.email}</Typography>
              <Typography variant="caption" color="text.secondary">{auth.role}</Typography>
            </Box>
          </Box>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: 1, py: 0.5 }}>
            <ListItemIcon sx={{ minWidth: 32 }}><LogoutIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: 13 }} />
          </ListItemButton>
        </Box>
      </Drawer>

      {/* Main */}
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" elevation={0} sx={{ bgcolor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
          <Toolbar variant="dense">
            <Typography variant="subtitle1" fontWeight={600} sx={{ color: '#333' }}>
              {navItems.find(n => n.key === activeTab)?.label || 'Dashboard'}
            </Typography>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: 3 }}>
          {renderContent()}
        </Box>
      </Box>
    </Box>
  );
}
