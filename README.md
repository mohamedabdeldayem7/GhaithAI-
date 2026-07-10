<div align="center">

<img src="Frontend/GhaithAI.Frontend/public/assets/logo/logo1.png" alt="GhaithAI Logo" width="120" />

# GhaithAI

**Your Personal & Professional Mental Health Companion**

[![.NET](https://img.shields.io/badge/.NET-9.0-512BD4?style=flat-square&logo=dotnet)](https://dotnet.microsoft.com/)
[![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular)](https://angular.io/)
[![SQL Server](https://img.shields.io/badge/SQL_Server-2022-CC2927?style=flat-square&logo=microsoftsqlserver)](https://www.microsoft.com/sql-server)
[![SignalR](https://img.shields.io/badge/SignalR-Real--time-512BD4?style=flat-square&logo=dotnet)](https://dotnet.microsoft.com/apps/aspnet/signalr)
[![AssemblyAI](https://img.shields.io/badge/AssemblyAI-Speech--to--Text-F5A623?style=flat-square)](https://www.assemblyai.com/)

*Making mental healthcare easier, smarter, and more accessible for everyone.*

</div>

---

## 📖 What is GhaithAI?

GhaithAI is a smart, easy-to-use platform designed to support both doctors and patients in the mental health journey. We believe that technology should make therapy more human, not less. 

The platform is split into two main parts:

### 🌟 For Patients: Your Personal Safe Space
If you are feeling stressed, anxious, or just need someone to talk to, GhaithAI is here for you. 
- **AI Companion:** Chat with our friendly AI anytime. It remembers your mood and journal entries to give you the best advice.
- **Book Real Doctors:** Browse verified therapists, pick a time that suits you, and attend video sessions right from your browser.
- **Track Your Feelings:** Log your daily mood and write in your private journal.
- **Self-Help Library:** Read articles and do simple exercises to improve your mental well-being.

### 🩺 For Doctors: Your Smart Assistant
Therapists spend hours writing notes after sessions. GhaithAI does it for you automatically.
- **Auto-Written Notes:** During the video call, GhaithAI listens and creates a professional clinical report (SOAP format) so you can focus 100% on the patient.
- **Easy Management:** View your upcoming appointments, manage your schedule, and review past patient reports effortlessly.
- **Export to PDF:** Download beautiful, ready-to-print medical reports with one click.

---

## ✨ Features at a Glance

✔️ **Simple Video Calls:** No software to download. Just click and join your session.  
✔️ **Smart AI Chat:** A caring chatbot available 24/7.  
✔️ **Instant Notifications:** Get emails and alerts when a session is booked or a report is ready.  
✔️ **Secure Payments:** Pay easily and safely using Stripe.  
✔️ **100% Private & Secure:** Your data is encrypted and protected.  

---

## ⚙️ Architecture & Infrastructure

GhaithAI is built on a modern, scalable **Clean Architecture** model, ensuring separation of concerns, high performance, and easy maintainability.

- **Frontend (Client Layer):** A responsive Single Page Application built with **Angular 21**, communicating via REST APIs and real-time WebSockets.
- **Backend (API Layer):** Built with **ASP.NET Core 8**, this layer handles requests, authentication, and orchestrates business services.
- **Real-Time Communication:** Powered by **SignalR** to handle instant chat, push notifications, and WebRTC signaling for peer-to-peer video sessions.
- **AI Integration:** Connects seamlessly with **AssemblyAI** for accurate speech-to-text transcription and **Langflow** for intelligent, context-aware responses and clinical report generation.
- **Data Persistence:** Uses **Entity Framework Core 9** and **SQL Server 2022** for robust and secure data storage.

---

## 🛠️ Tech Stack

### Backend
- **ASP.NET Core 8** (REST API)
- **Entity Framework Core 9** (ORM)
- **SQL Server 2022** (Database)
- **SignalR** (Real-Time Communication)
- **ASP.NET Identity + JWT** (Authentication)
- **QuestPDF** (PDF Engine)

### Frontend
- **Angular 21** (Standalone Components)
- **TypeScript 5.9**
- **Angular Material & Bootstrap 5** (UI/UX)
- **RxJS** (Reactive Programming)
- **Browser WebRTC API** (Video/Audio)

### External Integrations
- **AssemblyAI** (Multichannel Speech-to-Text)
- **Langflow / LLMs** (AI Chat & Report Generation)
- **Stripe** (Payment Gateway)
- **MailKit** (SMTP Emails)

---

## 🚀 Getting Started

To run this project locally, please refer to our setup guides:

- [**Backend Setup Guide**](Backend/README.md)
- [**Frontend Setup Guide**](Frontend/README.md)

---

## 📺 Demo

Experience GhaithAI in action! You can view a full demonstration of the project, including both the Doctor and Patient modules, at the link below:

👉 **[Watch the Full Video Demo on Google Drive](https://drive.google.com/drive/folders/1cz0FMeoTaZyqlxPzN6QPdEj6y7rvN8Ka?usp=sharing)**
