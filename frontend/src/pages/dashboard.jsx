import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

const Dashboard = () => {

const navigate = useNavigate();

const [loading,setLoading] = useState(true);
const [user,setUser] = useState(null);
const [activeMenu,setActiveMenu] = useState("dashboard");

const [patients,setPatients] = useState([]);
const [appointments,setAppointments] = useState([]);
const [doctors,setDoctors] = useState([]);

const userRole = localStorage.getItem("userRole") || "admin";


// ================= Load Dummy Data =================

useEffect(()=>{

setTimeout(()=>{

setUser({
name:"Dr Ahmed",
email:"doctor@clinic.com"
})

setDoctors([
{_id:"d1",name:"Dr Ahmed"},
{_id:"d2",name:"Dr Sarah"},
{_id:"d3",name:"Dr Imran"}
])

setPatients([
{_id:"p1",name:"Ali",age:30},
{_id:"p2",name:"Sara",age:22},
{_id:"p3",name:"Usman",age:40}
])

setAppointments([
{
_id:"a1",
patient:"Ali",
doctor:"Dr Ahmed",
date:"2026-03-01",
status:"confirmed"
},
{
_id:"a2",
patient:"Sara",
doctor:"Dr Sarah",
date:"2026-03-01",
status:"pending"
}
])

setLoading(false)

},1000)

},[])


// ================= Logout =================

const logout=()=>{

localStorage.removeItem("token")
navigate("/login")

}


// ================= Loading =================

if(loading){

return(

<div className="loading-screen">

<div className="spinner"></div>

<h2>Loading...</h2>

</div>

)

}



// ================= Dashboard =================

return(

<div className="dashboard-container">


{/* Sidebar */}

<div className="sidebar">

<div className="sidebar-header">

<h2>Clinic System</h2>

<p>{userRole} Panel</p>

</div>


<ul className="sidebar-menu">

<li
className={activeMenu==="dashboard"?"active":""}
onClick={()=>setActiveMenu("dashboard")}
>
Dashboard
</li>

<li
className={activeMenu==="patients"?"active":""}
onClick={()=>setActiveMenu("patients")}
>
Patients
</li>

<li
className={activeMenu==="appointments"?"active":""}
onClick={()=>setActiveMenu("appointments")}
>
Appointments
</li>

<li onClick={logout}>
Logout
</li>

</ul>

</div>



{/* Main Content */}

<div className="main-content">


{/* Top Bar */}

<div className="top-bar">

<div className="page-title">

<h1>{activeMenu}</h1>

</div>


<div className="profile-info">

<div className="avatar">

{user?.name.charAt(0)}

</div>

<div>

<b>{user?.name}</b>

<p>{user?.email}</p>

</div>

</div>

</div>



{/* Content */}

<div className="content-area">


{/* Dashboard */}

{activeMenu==="dashboard" &&(

<>

<div className="stats-grid">


<div className="stat-card">

<h3>Total Doctors</h3>

<div className="number">
{doctors.length}
</div>

</div>


<div className="stat-card">

<h3>Total Patients</h3>

<div className="number">
{patients.length}
</div>

</div>


<div className="stat-card">

<h3>Appointments</h3>

<div className="number">
{appointments.length}
</div>

</div>


</div>


<div className="table-container">

<h3>Recent Appointments</h3>

<table>

<thead>

<tr>

<th>Patient</th>
<th>Doctor</th>
<th>Date</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{appointments.map((a)=>(

<tr key={a._id}>

<td>{a.patient}</td>

<td>{a.doctor}</td>

<td>{a.date}</td>

<td>

<span className={`status-badge status-${a.status}`}>

{a.status}

</span>

</td>

</tr>

))}

</tbody>

</table>

</div>

</>

)}



{/* Patients */}

{activeMenu==="patients" &&(

<div className="table-container">

<h2>Patients</h2>

<table>

<thead>

<tr>

<th>Name</th>
<th>Age</th>

</tr>

</thead>

<tbody>

{patients.map(p=>(

<tr key={p._id}>

<td>{p.name}</td>

<td>{p.age}</td>

</tr>

))}

</tbody>

</table>

</div>

)}



{/* Appointments */}

{activeMenu==="appointments" &&(

<div className="table-container">

<h2>Appointments</h2>

<table>

<thead>

<tr>

<th>Patient</th>
<th>Doctor</th>
<th>Date</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{appointments.map(a=>(

<tr key={a._id}>

<td>{a.patient}</td>

<td>{a.doctor}</td>

<td>{a.date}</td>

<td>{a.status}</td>

</tr>

))}

</tbody>

</table>

</div>

)}



</div>


</div>


</div>

)

}


export default Dashboard;