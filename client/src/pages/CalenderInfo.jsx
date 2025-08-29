import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { 
  CalendarDays, 
  Clock, 
  Zap, 
  Settings, 
  Code, 
  AlertCircle,
  ChevronRight,
  CheckCircle,
  Smartphone,
  Tablet,
  Monitor
} from "lucide-react";

const CalendarInfo = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([
    { title: 'Team Meeting', start: new Date(), color: '#3b82f6' },
    { title: 'Client Call', start: new Date(Date.now() + 86400000), color: '#10b981' },
    { title: 'Product Demo', start: new Date(Date.now() + 172800000), color: '#8b5cf6' }
  ]);

  const handleDateClick = (arg) => {
    const title = prompt('Enter event title:');
    if (title) {
      setEvents([...events, {
        title,
        start: arg.date,
        color: `#${Math.floor(Math.random()*16777215).toString(16)}`
      }]);
    }
  };

  const features = [
    { icon: <CheckCircle className="w-5 h-5 text-blue-500" />, text: "Drag-and-drop event scheduling" },
    { icon: <CheckCircle className="w-5 h-5 text-blue-500" />, text: "Multiple calendar views (day/week/month)" },
    { icon: <CheckCircle className="w-5 h-5 text-blue-500" />, text: "Recurring events and reminders" },
    { icon: <CheckCircle className="w-5 h-5 text-blue-500" />, text: "Google Calendar synchronization" },
    { icon: <CheckCircle className="w-5 h-5 text-blue-500" />, text: "Customizable event colors and categories" },
    { icon: <CheckCircle className="w-5 h-5 text-blue-500" />, text: "Mobile-responsive design" }
  ];

  const steps = [
    {
      icon: <Settings className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Easy Integration",
      description: "Add with a simple component or API call"
    },
    {
      icon: <CalendarDays className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Add Events",
      description: "Create events programmatically or via UI"
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Set Reminders",
      description: "Configure email and push notifications"
    }
  ];

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 mt-16"> {/* Added mt-16 here */}
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-12 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-4">
                <CalendarDays className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">Calendar Component</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Powerful Scheduling <span className="text-blue-600">Made Simple</span>
              </h1>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl">
                Our fully-featured calendar component helps you manage events, appointments, and schedules with beautiful visuals and intuitive controls.
              </p>
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 shadow-lg"
              >
                Back to Features
              </Button>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 w-full max-w-md">
                <FullCalendar
                  plugins={[dayGridPlugin]}
                  initialView="dayGridMonth"
                  headerToolbar={{
                    left: 'prev,next',
                    center: 'title',
                    right: ''
                  }}
                  height="auto"
                  events={events}
                  dateClick={handleDateClick}
                  editable={true}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto py-16 px-6 sm:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Everything You Need for <span className="text-blue-600">Event Management</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our calendar component comes packed with features to handle all your scheduling needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  {feature.icon}
                  <span className="font-medium text-gray-800">{feature.text}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 mx-auto mb-4">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Demo */}
        <div className="bg-gray-50 py-16 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
              Try Our <span className="text-blue-600">Interactive Calendar</span>
            </h2>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
              <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="timeGridWeek"
                headerToolbar={{
                  left: 'prev,next today',
                  center: 'title',
                  right: 'dayGridMonth,timeGridWeek,timeGridDay'
                }}
                events={events}
                editable={true}
                selectable={true}
                dateClick={handleDateClick}
                eventClick={(clickInfo) => {
                  if (window.confirm(`Delete event '${clickInfo.event.title}'?`)) {
                    clickInfo.event.remove();
                  }
                }}
                height={600}
              />
            </div>
          </div>
        </div>

        {/* Code Example */}
        <div className="max-w-6xl mx-auto py-16 px-6 sm:px-12">
          <div className="bg-gray-900 rounded-xl overflow-hidden">
            <div className="bg-gray-800 px-4 py-3 flex items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-gray-400 text-sm ml-4">calendar-setup.js</span>
            </div>
            <pre className="p-6 text-gray-100 overflow-x-auto">
              {`import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

export default function Calendar() {
  const [events, setEvents] = useState([
    { title: 'Meeting', start: new Date() }
  ]);

  const handleDateClick = (arg) => {
    const title = prompt('Enter event title:');
    if (title) {
      setEvents([...events, {
        title,
        start: arg.date,
        color: \`#\${Math.floor(Math.random()*16777215).toString(16)}\`
      }]);
    }
  };

  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      headerToolbar={{
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      }}
      events={events}
      editable={true}
      selectable={true}
      dateClick={handleDateClick}
    />
  );
}`}
            </pre>
          </div>
        </div>
      </div>

      {/* Enhanced Footer with Images */}
      <Footer>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="flex flex-col items-center">
            <img 
              src="/images/calendar-screenshot-1.jpg" 
              alt="Calendar Day View" 
              className="rounded-lg shadow-md w-full h-auto mb-2 border border-gray-200"
            />
            <span className="text-sm text-gray-600">Day View</span>
          </div>
          <div className="flex flex-col items-center">
            <img 
              src="/images/calendar-screenshot-2.jpg" 
              alt="Calendar Week View" 
              className="rounded-lg shadow-md w-full h-auto mb-2 border border-gray-200"
            />
            <span className="text-sm text-gray-600">Week View</span>
          </div>
          <div className="flex flex-col items-center">
            <img 
              src="/images/calendar-screenshot-3.jpg" 
              alt="Calendar Month View" 
              className="rounded-lg shadow-md w-full h-auto mb-2 border border-gray-200"
            />
            <span className="text-sm text-gray-600">Month View</span>
          </div>
          <div className="flex flex-col items-center">
            <img 
              src="/images/calendar-screenshot-4.jpg" 
              alt="Calendar Mobile View" 
              className="rounded-lg shadow-md w-full h-auto mb-2 border border-gray-200"
            />
            <span className="text-sm text-gray-600">Mobile View</span>
          </div>
        </div>
      </Footer>
    </>
  );
};

export default CalendarInfo;