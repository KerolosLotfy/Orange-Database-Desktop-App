import { allTypes, user } from "./Types";


const initialImports: allTypes["ImportRow"][] = [
    {
      id: "sites",
      label: "Site database",
      hint: "Master locations and site details",
      path: "C:\\Orange Database\\imports\\sites_master.csv",
      updated: true,
    },
    {
      id: "alarms",
      label: "Alarm records",
      hint: "Current and historical alarm events",
      path: "No file selected",
      updated: false,
    },
    {
      id: "power",
      label: "Power data",
      hint: "Battery, generator and grid readings",
      path: "No file selected",
      updated: false,
    },
    {
      id: "network",
      label: "Network status",
      hint: "Availability and performance data",
      path: "No file selected",
      updated: false,
    },
    {
      id: "maintenance",
      label: "Maintenance plan",
      hint: "Planned maintenance schedule",
      path: "No file selected",
      updated: false,
    },
  ];
  
  const sections: allTypes["DataSection"][] = [
    "Search",
    "Summary",
    "Power",
    "Down",
    "Door",
    "All Alarms",
    "Execution",
    "Network Summary",
    "Relocation",
    "BDTs",
    "BDT Status",
  ];
  
  const sectionMeta: Record<
  allTypes["DataSection"],
    { description: string; metric: string; value: string; status: string }
  > = {
    Search: {
      description: "Find database records using one or more site details.",
      metric: "Matching sites",
      value: "6",
      status: "Search is ready",
    },
    Summary: {
      description: "A complete view of active sites and operational health.",
      metric: "Active sites",
      value: "1,284",
      status: "98.7% healthy",
    },
    Power: {
      description: "Grid, generator and battery performance across all sites.",
      metric: "On grid power",
      value: "1,102",
      status: "85.8% of sites",
    },
    Down: {
      description: "Sites currently unavailable or reporting critical downtime.",
      metric: "Down sites",
      value: "18",
      status: "6 restored today",
    },
    Door: {
      description: "Door access alarms and open enclosure events.",
      metric: "Open doors",
      value: "7",
      status: "3 need attention",
    },
    "All Alarms": {
      description: "Combined active alarm feed ordered by severity.",
      metric: "Active alarms",
      value: "42",
      status: "9 critical",
    },
    Execution: {
      description: "Progress of active field tasks and work orders.",
      metric: "Completed",
      value: "86%",
      status: "31 of 36 tasks",
    },
    "Network Summary": {
      description: "Network availability, traffic and connection quality.",
      metric: "Availability",
      value: "99.2%",
      status: "+0.4% this week",
    },
    Relocation: {
      description: "Sites and assets scheduled for relocation.",
      metric: "In progress",
      value: "12",
      status: "4 due this week",
    },
    BDTs: {
      description: "Breakdown ticket status and response performance.",
      metric: "Open tickets",
      value: "23",
      status: "Median age 4h",
    },
    "BDT Status": {
      description: "Preventive maintenance completion and upcoming visits.",
      metric: "This month",
      value: "91%",
      status: "118 of 130 sites",
    },
  };
  
  const records = [
    {
      site: "CAI-1042",
      name: "New Cairo Exchange",
      year: "2024",
      region: "Cairo East",
      signal: "Stable",
      alarm: "Normal",
      updated: "2 min ago",
    },
    {
      site: "GIZ-0831",
      name: "Dokki Central",
      year: "2023",
      region: "Giza Central",
      signal: "Stable",
      alarm: "Normal",
      updated: "4 min ago",
    },
    {
      site: "ALX-0318",
      name: "Smouha Station",
      year: "2024",
      region: "Alexandria",
      signal: "Degraded",
      alarm: "Warning",
      updated: "7 min ago",
    },
    {
      site: "DEL-0729",
      name: "Mansoura North",
      year: "2022",
      region: "Delta North",
      signal: "Stable",
      alarm: "Normal",
      updated: "11 min ago",
    },
    {
      site: "SIN-0116",
      name: "Arish Gateway",
      year: "2023",
      region: "Sinai",
      signal: "Offline",
      alarm: "Critical",
      updated: "18 min ago",
    },
    {
      site: "ASW-0204",
      name: "Aswan South",
      year: "2022",
      region: "Upper Egypt",
      signal: "Stable",
      alarm: "Normal",
      updated: "21 min ago",
    },
  ];


  const users : user[] = [
    {
      userID:1,
      username:"Kerolos Lotfy",
      email:"kerolos.tawfik.ext@orange.com",
      password:"123456",
      team:"power",
      rule:"user"

    }
  ]


  export const Database = {records, initialImports,sections,sectionMeta,users}