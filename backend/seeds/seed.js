const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('../config/db');
const Funds = require('../models/Funds');
const Schemes = require('../models/Schemes');
const Projects = require('../models/Projects');
const Notices = require('../models/Notices');
const WorkPhotos = require('../models/WorkPhotos');
const Complaints = require('../models/Complaints');

const seed = async () => {
  try {
    await connectDB();

    // Clear existing
    await Promise.all([
      Funds.deleteMany({}),
      Schemes.deleteMany({}),
      Projects.deleteMany({}),
      Notices.deleteMany({}),
      WorkPhotos.deleteMany({}),
      Complaints.deleteMany({})
    ]);

    const funds = [
      { title: 'State Health Grant Q1', department: 'Health', amountReceived: 5000000, amountSpent: 1500000, date: new Date('2025-04-10'), description: 'Quarterly health grant' },
      { title: 'Education Infrastructure', department: 'Education', amountReceived: 3000000, amountSpent: 1200000, date: new Date('2025-05-02'), description: 'School repairs and supplies' }
    ];

    const schemes = [
      { name: 'Rural Clean Water', department: 'Rural Development', fundAllocated: 2000000, eligibility: 'Panchayats', status: 'active', startDate: new Date('2025-01-01'), endDate: new Date('2026-01-01'), description: 'Drinking water scheme' },
      { name: 'Women Skill Training', department: 'Social Welfare', fundAllocated: 1000000, eligibility: 'Women 18-45', status: 'active', startDate: new Date('2024-09-01'), endDate: new Date('2026-09-01'), description: 'Vocational training' }
    ];

    const projects = [
      { name: 'Village Road Construction - Block A', status: 'in-progress', fundsAllocated: 2000000, fundsSpent: 500000, startDate: new Date('2025-02-15'), endDate: null, description: 'Connecting hamlets' },
      { name: 'Community Health Center Upgrade', status: 'completed', fundsAllocated: 1000000, fundsSpent: 1000000, startDate: new Date('2024-05-10'), endDate: new Date('2025-03-20'), description: 'Upgrade equipment' }
    ];

    const notices = [
      { title: 'Annual Audit Notice', body: 'All departments must submit records by 2025-12-15' },
      { title: 'Vaccine Drive', body: 'COVID and Flu vaccination camps next week' }
    ];

    const workPhotos = [
      { projectName: 'Village Road Construction - Block A', status: 'in-progress', photoUrl: '/uploads/sample-road.jpg' },
      { projectName: 'Community Health Center Upgrade', status: 'completed', photoUrl: '/uploads/clinic-upgrade.jpg' }
    ];

    const complaints = [
      { name: 'Sita Devi', phone: '9876543210', category: 'Road', photos: [], location: 'Ward 5', description: 'Road blocked by debris', status: 'received' }
    ];

    await Funds.insertMany(funds);
    await Schemes.insertMany(schemes);
    await Projects.insertMany(projects);
    await Notices.insertMany(notices);
    await WorkPhotos.insertMany(workPhotos);
    await Complaints.insertMany(complaints);

    console.log('Seeding completed');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error', err);
    process.exit(1);
  }
};

seed();
